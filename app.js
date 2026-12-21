'use strict';
const places={
 airport:{name:'那霸機場',short:'那霸機場',en:'NAHA AIRPORT',icon:'✈️',coord:[26.2061,127.6513],image:'airport.jpg',desc:'沖繩旅行的起點與終點。航廈內有餐飲、商店與旅客服務，出發前也能把最後一份沖繩伴手禮帶回家。',source:'https://www.naha-airport.co.jp/'},
 hotel:{name:'那霸國際通大和 ROYNET 酒店',short:'大和 ROYNET 酒店',en:'OUR HOME IN NAHA',icon:'🏨',coord:[26.21763,127.69363],image:'hotel.jpg',desc:'面向國際通，與牧志站以通道相連的旅程落腳處。放好行李，便能從附近的街道開始探索那霸。',source:'https://www.daiwaroynet.jp/naha-kokusaidori/'},
 park:{name:'奧武山公園',short:'奧武山公園',en:'OUNOYAMA PARK',icon:'🌳',coord:[26.2024,127.6756],image:'park.jpg',desc:'結合運動設施、步道與休憩空間的城市公園。可以先散步，再順道前往園區內的沖宮神社。',source:'https://www.ounoyama.jp/'},
 shrine:{name:'沖宮神社',short:'沖宮神社',en:'OKINOGU SHRINE',icon:'⛩️',coord:[26.2025,127.6795],image:'shrine.jpg',desc:'坐落在奧武山公園內的神社。走進綠意與參道之間，把第一個下午留給一段安靜的散步與參拜時光。',source:'https://okinogu.or.jp/'},
 iias:{name:'iias 沖繩豐崎',short:'iias 沖繩豐崎',en:'IIAS OKINAWA TOYOSAKI',icon:'🛍️',coord:[26.1564,127.6507],image:'iias-exterior.png',desc:'鄰近豐崎美麗 SUN 海灘的購物中心，集合商店、餐飲與室內娛樂。第一天的 B 方案在這裡用午餐，再慢慢逛街。',source:'https://toyosaki.iias.jp/about/'},
 manga:{name:'漫畫倉庫・那霸店',short:'漫畫倉庫',en:'MANGA SOUKO NAHA',icon:'🎮',coord:[26.19158,127.65981],image:'manga.jpg',desc:'位於那霸市高良的二手商品店，可以尋找玩具、收藏品與各式商品。依筆記中的赤嶺站暫定位為那霸店，實際分店仍待確認。',source:'https://mangasouko-okinawa.com/naha/access/',note:'分店待確認；原筆記只記載到赤嶺站的交通，車站到店家的步行時間尚未提供。'},
 street:{name:'國際通',short:'國際通',en:'KOKUSAI STREET',icon:'🏮',coord:[26.2155,127.6875],image:'street.webp',desc:'那霸熱鬧的逛街與用餐街區，沿途有伴手禮店、餐廳與酒吧。今晚就在街上走走，為一天的旅程挑一頓喜歡的晚餐。',source:'https://visitokinawajapan.com/destinations/okinawa-main-island/southern-okinawa-main-island/naha/',note:'筆記中的交通抵達牧志站；地圖圖示代表國際通街區，站外步行未計入車程。'},
 mall:{name:'永旺夢樂城沖繩來客夢',short:'永旺夢樂城・來客夢',en:'AEON MALL OKINAWA RYCOM',icon:'🛍️',coord:[26.3143,127.7953],image:'mall.jpg',desc:'位於北中城村的購物中心，集結各式商店與餐飲空間。第二天先來這裡逛街、用餐，再接續前往海邊的美國村。',source:'https://okinawarycom.aeonmall.jp/',photoSource:'https://www.kitapo.jp/spot/okinawarycom/'},
 village:{name:'美國村',short:'美國村',en:'MIHAMA AMERICAN VILLAGE',icon:'🌴',coord:[26.3158,127.7575],image:'village.jpg',desc:'北谷美濱的購物與休閒街區，聚集風格各異的商店、咖啡館和餐廳。可以沿街探索，也能走向附近的海濱，感受另一種沖繩步調。',source:'https://www.okinawa-americanvillage.com/',photoSource:'https://www.okinawastory.jp/spot/1010',infoSource:'https://www.okinawastory.jp/spot/1010'},
 naminoue:{name:'波上宮',short:'波上宮',en:'NAMINOUE SHRINE',icon:'⛩️',coord:[26.2208,127.6715],image:'naminoue.jpg',desc:'位於那霸海邊崖上的神社，也是第三天早晨的目的地。參拜後，記得為回飯店或牧志站，以及前往機場的交通保留時間。',source:'https://naminouegu.jp/',infoSource:'https://visitokinawajapan.com/destinations/okinawa-main-island/southern-okinawa-main-island/naha/'}
};
let currentDay=1,currentPlan='A',currentStops=[],map,routeLayer,markers=[],tiles,tileErrors=0,selectedIndex=-1;
let googleMap,googleInfo,googleMarkers=[],googleLines=[],mapProvider="preview",googleLoadPromise,googleRequestedKey;
const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s));
const details=$('#detail-dialog'), info=$('#info-dialog');
const mobileLayout=window.matchMedia('(max-width:767px), (max-width:1000px) and (max-height:500px)');
let sheetState='half',sheetView='list',listScroll=0,layoutTimer;
const isMobile=()=>mobileLayout.matches;
const taxiNote='費用括號「4 人」沿用原筆記，整車或每人計價尚待確認；此處不另行分攤。';
const tripMeta={1:{title:'初見沖繩，走進那霸',summary:'抵達・午後散策・國際通',map:'那霸散步地圖'},2:{title:'購物時光，海邊漫步',summary:'來客夢・美國村・國際通',map:'沖繩中南部地圖'},3:{title:'向海祈願，帶回回憶',summary:'波上宮・返回牧志・那霸機場',map:'那霸返程地圖'}};
function stop(id,transport,time,cost,extra={}){return{id,transport,time,cost,...extra}}
function getStops(){if(currentDay===1){return [stop('airport','去程班機：09:45～12:30。抵達後開始第一天的旅程。','12:30 抵達','',{start:true}),stop('hotel','單軌電車｜那霸機場站 → 牧志站','16 分鐘','320 日圓'),...(currentPlan==='A'?[stop('park','午餐：先在國際通用餐，再前往景點。\n單軌電車｜牧志站 → 奧武山公園站','9 分鐘','290 日圓'),stop('shrine','步行｜奧武山公園內前往沖宮神社','時間未提供','未提供',{extraNote:'公園與神社為原筆記同一段行程；此處拆開標示，方便查看兩個地點。'})]:[stop('iias','計程車｜飯店／牧志站一帶 → iias 沖繩豐崎\n午餐：直接前往 iias 沖繩豐崎用餐。','30 分鐘','預估 4,000 日圓（4 人）',{taxi:true})]),currentPlan==='A'?stop('manga','單軌電車｜奧武山公園站 → 赤嶺站','3 分鐘','250 日圓'):stop('manga','計程車｜iias 沖繩豐崎 → 赤嶺站','15 分鐘','2,200 日圓（4 人）',{taxi:true}),stop('street','單軌電車｜赤嶺站 → 牧志站','12 分鐘','290 日圓')];}
if(currentDay===2)return[stop('hotel','09:00 出門，從飯店／牧志站一帶出發。','09:00 出發','',{start:true}),stop('mall','計程車｜牧志站 → 永旺夢樂城沖繩來客夢','35 分鐘','6,600 日圓（4 人）',{taxi:true}),stop('village','計程車｜永旺夢樂城沖繩來客夢 → 美國村','15 分鐘','2,000 日圓（4 人）',{taxi:true}),stop('street','計程車｜美國村 → 牧志站','40 分鐘','5,500 日圓（4 人）',{taxi:true})];
return[stop('hotel','08:30 出門，從飯店／牧志站一帶出發。','08:30 出發','',{start:true}),stop('naminoue','第一段：單軌電車｜牧志站 → 旭橋站（3 分鐘，250 日圓）。\n第二段：步行｜旭橋站 → 波上宮（20 分鐘）。','電車 3 分鐘＋步行 20 分鐘','250 日圓'),stop('hotel','波上宮 → 牧志站：原筆記未提供交通方式與時間。\n是否返回飯店取行李，也尚待確認。','待補','待補',{pending:true,label:'返回牧志站／飯店',extraNote:'這一段尚未安排，請先補齊交通與停留時間，再確認能否於 11:30 抵達機場。'}),stop('airport','單軌電車｜牧志站 → 那霸機場站\n預計 11:30 抵達機場；回程班機 14:00～14:55。','16 分鐘','320 日圓')];}
function initMap(){if(!window.L){$('#map-error').hidden=false;return;}map=L.map('map',{zoomControl:false,scrollWheelZoom:false,preferCanvas:true,zoomSnap:0.25,minZoom:8,maxZoom:15,maxBounds:[[25.8,127.3],[27.1,128.6]],maxBoundsViscosity:1}).setView([26.207,127.68],13);L.control.zoom({position:'bottomright'}).addTo(map);L.control.scale({position:'bottomright',imperial:false}).addTo(map);tiles=createOfflineBasemap(map);routeLayer=L.layerGroup().addTo(map);}
function latLng(coord){return {lat:coord[0],lng:coord[1]};}
function fitRoute(){
 if(isMobile()&&sheetState==='full')return;
 if(mapProvider==='google'){
  const bounds=new google.maps.LatLngBounds();currentStops.forEach(s=>bounds.extend(latLng(places[s.id].coord)));
  googleMap.fitBounds(bounds,isMobile()?{top:70,right:38,bottom:36,left:38}:90);return;
 }
 if(!map)return;map.invalidateSize({pan:false});map.fitBounds(L.latLngBounds(currentStops.map(s=>places[s.id].coord)),{paddingTopLeft:isMobile()?[40,70]:[55,85],paddingBottomRight:isMobile()?[40,40]:[65,105],maxZoom:14,animate:false});
}
function markerHTML(s,i,selected=false){return `<div class="pin ${s.start?'start':''} ${selected?'selected':''}"><span>${places[s.id].icon}</span><span class="pin-num">${s.start?'起點':i}</span></div>`}
function renderMap(){googleInfo?.close();if(mapProvider==='google'){renderGoogleMap();return;}if(!map)return;routeLayer.clearLayers();markers=[];for(let i=1;i<currentStops.length;i++){const prev=currentStops[i-1],next=currentStops[i];L.polyline([places[prev.id].coord,places[next.id].coord],{color:next.pending?'#7f9699':'#dd785e',weight:3,opacity:.85,dashArray:next.pending?'3 9':'7 8',interactive:false}).addTo(routeLayer);}currentStops.forEach((s,i)=>{if(s.start&&currentStops.some((other,j)=>j>i&&other.id===s.id))return;const p=places[s.id];const marker=L.marker(p.coord,{icon:L.divIcon({className:'travel-marker',html:markerHTML(s,i),iconSize:[43,43],iconAnchor:[21,48]}),title:`${s.start?'起點':i+'｜'}${s.label||p.name}`,keyboard:true,alt:s.label||p.name}).addTo(routeLayer);const left=['park','street','airport'].includes(s.id);marker.bindTooltip(s.label||p.short,{permanent:true,direction:left?'left':'right',offset:left?[-24,-25]:[25,-25],className:'marker-label',opacity:1});marker.on('click',()=>openStop(i));markers.push({marker,s,i});});fitRoute();}
function renderStopList(){
 $('#stop-list').innerHTML=currentStops.map((s,i)=>`<li><button class="stop-button" data-stop="${i}" aria-pressed="false" aria-label="${s.start?'起點':'第'+i+'站'}：${s.label||places[s.id].name}"><span class="stop-number">${s.start?'起':i}</span><span class="stop-text"><b>${s.label||places[s.id].short}${s.pending?'<em>待補</em>':''}</b><small>${s.start?s.time:s.pending?'返回交通待安排':s.time}${s.cost?' · '+s.cost:''}</small></span></button></li>`).join('');
 $$('[data-stop]').forEach(button=>button.onclick=()=>openStop(+button.dataset.stop));
}
function updateGoogleWebLink(place){const coord=place?.coord||places[currentStops[0].id].coord;$('#native-google-map').href=place?'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(place===places.hotel?'ダイワロイネットホテル那覇国際通り':place===places.manga?'マンガ倉庫 那覇店':place.name):`https://www.google.com/maps/@${coord[0]},${coord[1]},12z`;}
function renderDay(){selectedIndex=-1;currentStops=getStops();const m=tripMeta[currentDay];$('#day-label').textContent=`DAY 0${currentDay} · JANUARY 0${currentDay+6}`;$('#day-title').textContent=m.title;$('#day-summary').textContent=m.summary;$('#map-title').textContent=m.map;$('#stop-count').textContent=`${currentStops.length-1} 站旅程`;$('#plan-picker').hidden=currentDay!==1;$('#day-note').textContent=currentDay===1?(currentPlan==='A'?'A 方案｜先在國際通用午餐，再到公園與神社散步。':'B 方案｜直接前往 iias 沖繩豐崎用午餐與購物。'):currentDay===2?'09:00 出門｜今天搭計程車往返中部。':'08:30 出門｜11:30 預計抵達機場；中途返回牧志的交通待補。';$$('[data-day]').forEach(b=>{const active=+b.dataset.day===currentDay;b.classList.toggle('active',active);b.setAttribute('aria-pressed',active)});$$('[data-plan]').forEach(b=>{const active=b.dataset.plan===currentPlan;b.classList.toggle('active',active);b.setAttribute('aria-pressed',active)});renderStopList();updateGoogleWebLink();resetMobileDay();renderMap();}
function placeQuery(p){return p===places.hotel?'ダイワロイネットホテル那覇国際通り':p===places.manga?'マンガ倉庫 那覇店':p.name;}
function placeNotes(s,p){return[s.pending?s.extraNote:null,p.note,s.taxi?taxiNote:null,!s.pending?s.extraNote:null].filter(Boolean);}
function makeStopContent(index){
 const s=currentStops[index],p=places[s.id],content=document.createElement('div');content.className='stop-popup';
 content.innerHTML=`<img class="detail-image" src="assets/${p.image}" alt="${p.name}官方照片"><div class="detail-body"><p class="eyebrow">${s.start?'旅程起點':`DAY 0${currentDay} · STOP 0${index}`} / ${p.en}</p><h2 id="detail-title">${s.label||p.name}</h2><p class="description">${p.desc}</p><div class="transport-box"><h3>${s.start?'旅程筆記':'從上一站怎麼來'}</h3><p>${s.transport}</p><div class="transport-stats"><span>◷ ${s.time}</span>${s.cost?`<span>¥ ${s.cost}</span>`:''}</div></div>${placeNotes(s,p).map(n=>`<p class="notice">${n}</p>`).join('')}<div class="source-links">交通：原始旅行筆記，尚未重新查核。<br><a href="${p.infoSource||p.source}" target="_blank" rel="noopener noreferrer">景點資料來源</a><a href="${p.photoSource||p.source}" target="_blank" rel="noopener noreferrer">照片來源</a></div><a class="map-link" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(placeQuery(p))}" target="_blank" rel="noopener noreferrer">在 Google Maps 開啟</a></div>`;
 content.querySelector('img').onerror=function(){this.outerHTML='<div class="image-fallback">照片暫時無法載入，可由照片來源查看</div>';};return content;
}
function focusSelectedStop(){
 if(selectedIndex<0||!currentStops[selectedIndex]||isMobile()&&sheetState==='full')return;
 const p=places[currentStops[selectedIndex].id];
 if(mapProvider==='google'){googleMap.setZoom(16);googleMap.setCenter(latLng(p.coord));}
 else if(map){map.invalidateSize({pan:false});map.setView(p.coord,15,{animate:false});}
}
function openStop(index){
 if(!currentStops[index])return;
 if(isMobile()&&sheetView==='list')listScroll=$('#sheet-scroll').scrollTop;
 selectedIndex=index;const s=currentStops[index],p=places[s.id];
 $$('[data-stop]').forEach(b=>{const selected=+b.dataset.stop===index;b.classList.toggle('selected',selected);b.setAttribute('aria-pressed',String(selected));});updateGoogleWebLink(p);
 markers.forEach(m=>m.marker.setIcon(L.divIcon({className:'travel-marker',html:markerHTML(m.s,m.i,m.s.id===s.id),iconSize:[43,43],iconAnchor:[21,48]})));
 googleMarkers.forEach(m=>{m.content.classList.toggle('is-selected',m.s.id===s.id);m.marker.zIndex=m.s.id===s.id?100:1;});
 if(isMobile()){
  googleInfo?.close();map?.closePopup();renderMobilePlace(index);sheetView='detail';setSheetState('half');$('#sheet-scroll').scrollTop=0;focusSelectedStop();return;
 }
 const content=makeStopContent(index);
 if(mapProvider==='google'){
  const entry=googleMarkers.find(m=>m.i===index)||googleMarkers.find(m=>m.s.id===s.id);googleMap.setZoom(16);googleMap.panTo(latLng(p.coord));googleInfo.setContent(content);googleInfo.setOptions({ariaLabel:s.label||p.name});googleInfo.open({map:googleMap,anchor:entry?.marker,shouldFocus:true});
 }else{
  const entry=markers.find(m=>m.i===index)||markers.find(m=>m.s.id===s.id);if(entry){map.setView(p.coord,15,{animate:false});entry.marker.bindPopup(content,{maxWidth:340,minWidth:240,maxHeight:Math.min(430,window.innerHeight*.55),autoPanPaddingTopLeft:[25,105],autoPanPaddingBottomRight:[25,85]}).openPopup();}
 }
}
function renderMobilePlace(index){
 const s=currentStops[index],p=places[s.id],card=$('#mobile-place-card');card.hidden=false;
 card.innerHTML=`<p class="mobile-place-kicker">${p.icon} · ${s.start?'旅程起點':'第 '+index+' 站'}</p><h2 id="mobile-place-title">${s.label||p.name}</h2><p class="mobile-place-description">${p.desc}</p><div class="mobile-place-stats"><span>◷ ${s.time}</span>${s.cost?`<span>¥ ${s.cost}</span>`:''}</div><div class="mobile-place-actions"><a class="mobile-navigate" href="https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(placeQuery(p))}" target="_blank" rel="noopener noreferrer">↗ Google 地圖導航</a><button id="mobile-detail-toggle">查看詳細資訊</button></div><details id="mobile-place-more"><summary>照片、交通與旅遊筆記</summary><img class="mobile-place-photo" src="assets/${p.image}" alt="${p.name}官方照片" loading="lazy"><div class="transport-box"><h3>${s.start?'旅程筆記':'從上一站怎麼來'}</h3><p>${s.transport}</p></div>${placeNotes(s,p).map(n=>`<p class="notice">${n}</p>`).join('')}<p class="source-links">交通時間與費用沿用原始筆記，尚未重新查核。<br><a href="${p.infoSource||p.source}" target="_blank" rel="noopener noreferrer">景點資料來源</a> · <a href="${p.photoSource||p.source}" target="_blank" rel="noopener noreferrer">照片來源</a></p></details>`;
 card.querySelector('img').onerror=function(){this.outerHTML='<div class="image-fallback">照片暫時無法載入</div>';};
 $('#mobile-detail-toggle').onclick=()=>{setSheetState('full');$('#mobile-place-more').open=true;};
 $('#mobile-place-more').ontoggle=()=>{if($('#mobile-place-more').open&&sheetState!=='full')setSheetState('full');};
}
function updateSheetUI(){
 document.body.dataset.sheet=sheetState;$('.itinerary').dataset.view=sheetView;
 const s=currentStops[selectedIndex];$('#sheet-title').textContent=sheetView==='detail'&&s?(s.label||places[s.id].short):'今天的行程';
 $('#sheet-summary').textContent=sheetView==='detail'&&s?s.time:`第${currentDay}天 · 共 ${currentStops.length} 個行程地點`;
 $('#sheet-back').hidden=sheetView!=='detail';$('#sheet-toggle').setAttribute('aria-expanded',String(sheetState!=='collapsed'));
 $('#sheet-expand').hidden=sheetState==='full';$('#sheet-collapse').hidden=sheetState==='collapsed';
 $$('[data-sheet]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.sheet===sheetState)));
}
function settleMapLayout(){
 clearTimeout(layoutTimer);layoutTimer=setTimeout(()=>{if(!isMobile()||sheetState!=='full'){map?.invalidateSize({pan:false});if(selectedIndex>=0)focusSelectedStop();else fitRoute();}},240);
}
function setSheetState(state){sheetState=state;updateSheetUI();settleMapLayout();}
function resetMobileDay(){
 sheetView='list';sheetState='half';listScroll=0;$('#mobile-place-card').hidden=true;$('#sheet-scroll').scrollTop=0;updateSheetUI();settleMapLayout();
}
function backToList(){
 sheetView='list';$('#mobile-place-card').hidden=true;setSheetState('half');$('#sheet-scroll').scrollTop=listScroll;
}
function syncResponsiveMap(){
 if(googleMap)googleMap.setOptions({gestureHandling:isMobile()?'greedy':'cooperative',mapTypeControl:!isMobile(),streetViewControl:!isMobile(),fullscreenControl:!isMobile(),cameraControl:!isMobile()});
 if(map){if(isMobile())map.scrollWheelZoom.enable();else map.scrollWheelZoom.disable();}
 if(isMobile()){googleInfo?.close();map?.closePopup();if(selectedIndex>=0){renderMobilePlace(selectedIndex);sheetView='detail';}updateSheetUI();}
 else if(selectedIndex>=0)openStop(selectedIndex);
 settleMapLayout();
}
function setupMobileSheet(){
 updateSheetUI();$('#mobile-info-button').onclick=()=>showInfo('menu');$('#sheet-back').onclick=backToList;
 $('#sheet-toggle').onclick=()=>setSheetState(sheetState==='collapsed'?'half':'collapsed');
 $('#sheet-expand').onclick=()=>setSheetState('full');$('#sheet-collapse').onclick=()=>setSheetState(sheetState==='full'?'half':'collapsed');
 $$('[data-sheet]').forEach(b=>b.onclick=()=>setSheetState(b.dataset.sheet));
 const grip=$('#sheet-grip');let drag=null;
 grip.onpointerdown=e=>{if(!isMobile())return;drag={y:e.clientY,height:$('.itinerary').getBoundingClientRect().height,moved:false};grip.setPointerCapture(e.pointerId);};
 grip.onpointermove=e=>{if(!drag)return;const diff=e.clientY-drag.y;if(Math.abs(diff)>6)drag.moved=true;const height=Math.max(86,Math.min($('.explorer').clientHeight-16,drag.height-diff));document.body.style.setProperty('--drag-sheet-height',height+'px');document.body.classList.add('sheet-dragging');};
 grip.onpointerup=e=>{if(!drag)return;const diff=e.clientY-drag.y;document.body.classList.remove('sheet-dragging');document.body.style.removeProperty('--drag-sheet-height');if(!drag.moved)setSheetState(sheetState==='collapsed'?'half':'collapsed');else if(diff<-35)setSheetState(sheetState==='collapsed'?'half':'full');else if(diff>35)setSheetState(sheetState==='full'?'half':'collapsed');else updateSheetUI();drag=null;};
 grip.onpointercancel=()=>{drag=null;document.body.classList.remove('sheet-dragging');document.body.style.removeProperty('--drag-sheet-height');};
 $('#sheet-grip').closest('aside').addEventListener('keydown',e=>{if(e.key==='Escape'&&isMobile()){if(sheetView==='detail')backToList();else setSheetState('collapsed');}});
 mobileLayout.addEventListener('change',syncResponsiveMap);
}
function showInfo(kind){info.classList.toggle('rail-dialog',kind==='rail');if(kind==='menu'){
 $('#info-content').innerHTML=`<div class="info-body"><p class="eyebrow">TRIP ESSENTIALS</p><h2 id="info-title">旅行資訊</h2><div class="mobile-info-menu"><button data-info-menu="flights">✈ 班機時間 <span>查看去回程</span></button><button data-info-menu="rail">▤ 沖繩電車路線圖 <span>可放大查看</span></button><button data-info-menu="notes">ⓘ 行程備註與來源 <span>交通待確認項目</span></button><button data-info-menu="settings">⌖ 地圖設定 <span>${$('#provider-label').textContent}</span></button><a href="${$('#native-google-map').href}" target="_blank" rel="noopener noreferrer">↗ 開啟 Google 地圖網頁版</a></div></div>`;
 }else if(kind==='flights'){$('#info-content').innerHTML=`<div class="info-body"><p class="eyebrow">LET THE JOURNEY BEGIN</p><h2 id="info-title">這趟旅程的班機</h2><p>時間依旅行筆記整理，出發前再對照電子機票。</p><article class="flight-card"><header><b>✈ 去程</b><span>1 月 7 日</span></header><div class="flight-times">09:45<span>···· ✈ ····</span>12:30</div><div class="flight-places"><span>出發機場待補</span><span>那霸機場 OKA</span></div></article><article class="flight-card"><header><b>✈ 回程</b><span>1 月 9 日</span></header><div class="flight-times">14:00<span>···· ✈ ····</span>14:55</div><div class="flight-places"><span>那霸機場 OKA</span><span>抵達機場待補</span></div></article><p class="flight-reminder">1/9 預計 11:30 抵達那霸機場。</p><p class="notice">年份、航空公司、航班號與時間所用時區尚未提供；此處保留原始時間，不推算飛行時長。</p></div>`;}
else if(kind==='rail'){$('#info-content').innerHTML=`<div class="info-body"><p class="eyebrow">YUI RAIL · ゆいレール</p><h2 id="info-title">沖繩電車路線圖</h2><p>從機場到牧志，把那霸的散步路線串起來。</p><div class="rail-toolbar"><button id="rail-minus" aria-label="縮小路線圖">−</button><span id="rail-scale">100%</span><button id="rail-plus" aria-label="放大路線圖">＋</button><button id="rail-reset">符合視窗</button></div><div class="rail-viewport" tabindex="0" aria-label="可捲動與拖曳的電車路線圖"><img id="rail-image" src="assets/rail-map.png" alt="沖繩單軌電車路線圖：那霸機場、赤嶺、小祿、奧武山公園、壺川、旭橋、縣廳前、美榮橋、牧志、安里、Omoromachi、古島、市立醫院前、儀保、首里、石嶺、經塚、浦添前田、Tedako浦西" draggable="false"></div><p class="rail-help">可用按鈕放大後拖曳或滑動查看。圖片來自你提供的「沖繩電車路線圖.png」，未重新查核版本。</p></div>`;setupRail();}
else{$('#info-content').innerHTML=`<div class="info-body"><p class="eyebrow">A FEW LITTLE NOTES</p><h2 id="info-title">出發前的小筆記</h2><ul class="notes-list"><li><b>旅行日期：</b>1/7–1/9；年份未提供，所以不顯示星期。</li><li><b>班機資訊：</b>保留原筆記時間，航空公司、航班號、另一端機場與時區待補。</li><li><b>交通與費用：</b>沿用「沖繩旅.txt」，尚未重新查核。計程車「4 人」的計價方式尚未確認，不計算每人分攤。</li><li><b>漫畫倉庫：</b>依赤嶺站暫定那霸店；分店與車站至店家的步行時間待確認。</li><li><b>第三天：</b>波上宮回牧志站的交通待補，是否回飯店拿行李待確認；以灰色虛線標示。</li><li><b>地圖：</b>標記為景點概略位置；連線只代表順序，並非實際步行或行車路線。使用 Google Maps 連結查詢實際路線。</li></ul><p>景點簡介參考下列官方與觀光網站，照片僅作旅程參考，權利屬原網站／攝影者。Google 地圖需有效 API 金鑰與網路，採用 weekly 更新版本；未啟用時顯示日本國土地理院離線預覽底圖。景點與交通資訊來自原始筆記，不會隨底圖自動更新。</p><div class="notes-sources">${Object.values(places).map(p=>`<a href="${p.source}" target="_blank" rel="noopener noreferrer">${p.short}</a>`).join('')}</div></div>`;}
if(!info.open)info.showModal();info.scrollTop=0;$$('[data-info-menu]').forEach(b=>b.onclick=()=>{info.close();if(b.dataset.infoMenu==='settings')$('#settings-dialog').showModal();else showInfo(b.dataset.infoMenu);});}
function setupRail(){let zoom=1;const viewport=$('.rail-viewport'),img=$('#rail-image');function update(){img.style.width=zoom*100+'%';$('#rail-scale').textContent=Math.round(zoom*100)+'%';$('#rail-minus').disabled=zoom<=1;$('#rail-plus').disabled=zoom>=3;}$('#rail-plus').onclick=()=>{zoom=Math.min(3,zoom+.5);update()};$('#rail-minus').onclick=()=>{zoom=Math.max(1,zoom-.5);update()};$('#rail-reset').onclick=()=>{zoom=1;update();viewport.scrollTo(0,0)};let start=null;viewport.onpointerdown=e=>{if(e.pointerType!=='mouse')return;start={x:e.clientX,y:e.clientY,left:viewport.scrollLeft,top:viewport.scrollTop};viewport.setPointerCapture(e.pointerId);viewport.classList.add('dragging')};viewport.onpointermove=e=>{if(start){viewport.scrollLeft=start.left-(e.clientX-start.x);viewport.scrollTop=start.top-(e.clientY-start.y)}};const end=()=>{start=null;viewport.classList.remove('dragging')};viewport.onpointerup=end;viewport.onpointercancel=end;update();}
$$('[data-day]').forEach(b=>b.addEventListener('click',()=>{currentDay=+b.dataset.day;renderDay()}));$$('[data-plan]').forEach(b=>b.addEventListener('click',()=>{currentPlan=b.dataset.plan;renderDay()}));$$('[data-modal]').forEach(b=>b.addEventListener('click',()=>showInfo(b.dataset.modal)));$$('.close-dialog').forEach(b=>b.addEventListener('click',()=>b.closest('dialog').close()));$$('dialog').forEach(d=>d.addEventListener('click',e=>{const r=d.getBoundingClientRect();if(e.target===d&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))d.close()}));$('#notes-button').onclick=()=>showInfo('notes');$('#fit-map').onclick=()=>{if(isMobile()&&sheetState==='full')setSheetState('half');fitRoute();};$('#island-map').onclick=()=>{if(mapProvider==='google')googleMap.fitBounds({south:26.03,west:127.57,north:26.9,east:128.35},40);else map?.fitBounds([[26.03,127.57],[26.9,128.35]],{padding:[35,65]});};
function renderGoogleMap(){
 googleMarkers.forEach(m=>{m.marker.map=null});googleLines.forEach(l=>l.setMap(null));googleMarkers=[];googleLines=[];
 for(let i=1;i<currentStops.length;i++){googleLines.push(new google.maps.Polyline({map:googleMap,path:[latLng(places[currentStops[i-1].id].coord),latLng(places[currentStops[i].id].coord)],strokeOpacity:0,icons:[{icon:{path:'M 0,-1 0,1',strokeOpacity:.85,strokeColor:currentStops[i].pending?'#7f9699':'#dd785e',scale:2},offset:'0',repeat:'13px'}],clickable:false}));}
 currentStops.forEach((s,i)=>{if(s.start&&currentStops.some((other,j)=>j>i&&other.id===s.id))return;const p=places[s.id],content=document.createElement('div');content.className='google-travel-marker';content.innerHTML='<span class="google-route-pin" data-number="'+(s.start?'起':i)+'">'+(s.start?'起':i)+'</span><span class="google-marker-label">'+(s.label||p.short)+'</span>';const marker=new google.maps.marker.AdvancedMarkerElement({map:googleMap,position:latLng(p.coord),title:s.label||p.name,content});marker.addListener('click',()=>openStop(i));googleMarkers.push({marker,s,i,content});});fitRoute();
}
function previewMap(message='預覽底圖 · 尚未啟用 Google 地圖'){
 googleInfo?.close();mapProvider='preview';$('#google-map').hidden=true;$('#map').hidden=false;$('#provider-label').textContent=message;$('#map-error').hidden=true;map?.invalidateSize();renderMap();
}
function loadGoogle(key){
 if(googleRequestedKey&&googleRequestedKey!==key)throw Error('已更換金鑰。請重新整理頁面，再填入新金鑰套用。');if(window.google?.maps?.marker)return Promise.resolve();if(googleLoadPromise)return googleLoadPromise;googleRequestedKey=key;
 googleLoadPromise=new Promise((resolve,reject)=>{const script=document.createElement('script');const timeout=setTimeout(()=>reject(Error('Google 地圖連線逾時，請檢查網路後重新整理。')),20000);window.initGoogleTravel=()=>{clearTimeout(timeout);resolve();};window.gm_authFailure=()=>{clearTimeout(timeout);previewMap('Google 地圖驗證失敗 · 請檢查金鑰設定');$('#map-error').textContent='Google 地圖金鑰無效或網站限制不符，請至「設定 Google 地圖」更新。';$('#map-error').hidden=false;reject(Error('Google 地圖驗證失敗，請檢查金鑰、計費及網站限制。'));};script.onerror=()=>{clearTimeout(timeout);reject(Error('無法連線至 Google 地圖，請檢查網路後重新整理。'));};script.src='https://maps.googleapis.com/maps/api/js?'+new URLSearchParams({key,v:'weekly',libraries:'marker',loading:'async',language:'zh-TW',region:'JP',callback:'initGoogleTravel'});script.async=true;document.head.append(script);});return googleLoadPromise;
}
async function activateGoogle(key){
 $('#provider-label').textContent='正在載入 Google 地圖…';await loadGoogle(key);
 $('#map').hidden=true;$('#google-map').hidden=false;
 if(!googleMap){googleMap=new google.maps.Map($('#google-map'),{center:latLng(places.hotel.coord),zoom:13,mapId:'DEMO_MAP_ID',mapTypeId:'roadmap',colorScheme:'LIGHT',tilt:0,mapTypeControl:true,mapTypeControlOptions:{position:google.maps.ControlPosition.BOTTOM_LEFT},streetViewControl:true,fullscreenControl:true,zoomControl:true,scaleControl:true,gestureHandling:isMobile()?'greedy':'cooperative',clickableIcons:true});googleInfo=new google.maps.InfoWindow({maxWidth:350});}
 mapProvider='google';syncResponsiveMap();$('#map-error').hidden=true;$('#provider-label').textContent='Google 標準道路地圖 · weekly';renderMap();
}
$('#map-settings').onclick=()=>{ $('#settings-dialog').showModal(); };
$('#google-settings').onsubmit=async e=>{e.preventDefault();const key=$('#google-key').value.trim();if(!key)return;$('#activate-google').disabled=true;$('#settings-status').textContent='正在載入…';try{await activateGoogle(key);try{if($('#remember-key').checked)localStorage.setItem('okinawa-google-maps-key',key);else localStorage.removeItem('okinawa-google-maps-key');}catch{}$('#settings-status').textContent='';$('#settings-dialog').close();}catch(error){previewMap();$('#settings-status').textContent=error.message;}finally{$('#activate-google').disabled=false;}};
$('#use-preview').onclick=()=>{try{localStorage.removeItem('okinawa-google-maps-key');}catch{}previewMap();$('#settings-dialog').close();};
// Browser Maps key restricted to the published website and local preview origin.
const configuredMapsKey='AIzaSyCIovoIpTVkXmjN1glnKG4DIuW5nCRFgpE';
setupMobileSheet();initMap();renderDay();syncResponsiveMap();
let rememberedMapsKey='';
try{rememberedMapsKey=localStorage.getItem('okinawa-google-maps-key')||'';}catch{}
const autoMapsKey=rememberedMapsKey||configuredMapsKey;
if(autoMapsKey){
 $('#google-key').value=autoMapsKey;
 $('#remember-key').checked=Boolean(rememberedMapsKey);
 activateGoogle(autoMapsKey).catch(error=>{previewMap();$('#map-error').textContent=error.message;$('#map-error').hidden=false;});
}
window.addEventListener('resize',settleMapLayout);
