// A bounded, embedded map for this itinerary. No network requests or referrer-dependent tile service.
function createOfflineBasemap(map) {
  const OfflineTiles = L.GridLayer.extend({
    createTile(coords, done) {
      const canvas = document.createElement('canvas');
      canvas.width = canvas.height = 256;
      canvas.setAttribute('role', 'presentation');
      const ctx = canvas.getContext('2d');
      let source, sourceZoom = coords.z;
      for (; sourceZoom >= 10; sourceZoom--) {
        const factor = 2 ** (coords.z - sourceZoom);
        source = offlineMapData.tiles[`${sourceZoom}/${Math.floor(coords.x / factor)}/${Math.floor(coords.y / factor)}`];
        if (source) break;
      }
      if (!source) {
        ctx.fillStyle = '#edf1f1'; ctx.fillRect(0, 0, 256, 256);
        ctx.fillStyle = '#819297'; ctx.font = '13px sans-serif';
        ctx.textAlign = 'center'; ctx.fillText('離線底圖範圍外', 128, 128);
        queueMicrotask(() => done(null, canvas));
        return canvas;
      }
      const image = new Image();
      image.onload = () => {
        const factor = 2 ** (coords.z - sourceZoom);
        const size = 256 / factor;
        ctx.drawImage(image, (coords.x % factor) * size, (coords.y % factor) * size, size, size, 0, 0, 256, 256);
        done(null, canvas);
      };
      image.onerror = () => done(new Error('Embedded map image could not be decoded'), canvas);
      image.src = source;
      return canvas;
    }
  });
  return new OfflineTiles({
    minNativeZoom: 10, maxNativeZoom: 14, minZoom: 8, maxZoom: 15,
    noWrap: true, keepBuffer: 2,
    attribution: '底圖：<a href="https://maps.gsi.go.jp/development/ichiran.html" target="_blank" rel="noopener noreferrer">日本國土地理院</a>・離線內嵌／加註行程'
  }).addTo(map);
}
