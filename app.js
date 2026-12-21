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
const placeGuides={
  "airport": {
    "intro": "沖繩旅行的起點，也是回程補買伴手禮的最後一站。航廈集結餐飲、商店與旅客服務，連接那霸市區的單軌電車，適合先確認航廈與動線，再開始旅程。",
    "highlights": [
      "抵達大廳：確認接送、交通與旅客服務。",
      "餐飲與商店：出發前吃飯、補買沖繩伴手禮。",
      "單軌電車：往返市區，記得預留步行與候車時間。"
    ],
    "tip": "抵達先處理行李與交通；回程把報到、安檢時間放在購物前面。",
    "recent": {
      "date": "2026/12/15",
      "title": "空港市集公告｜活動已結束",
      "text": "官方公告的「地域をつなぐ空港フェア」於 2026/12/18～12/20 舉行，查核時已結束。未來造訪可再查看機場最新活動，別將這次市集當成常設店家。",
      "source": "https://www.naha-airport.co.jp/news/23324/"
    },
    "checked": "2026/12/21"
  },
  "hotel": {
    "intro": "位於國際通一帶，經連通步道可往返單軌電車牧志站，適合以那霸為據點旅行。放下行李後，就能步行探索附近的餐廳、商店與夜晚街景。",
    "highlights": [
      "交通方便：與牧志站以連通步道相接。",
      "行李服務：官方介紹設有自助行李寄放空間。",
      "大廳水槽：入住時也能欣賞沖繩海洋氣氛。"
    ],
    "tip": "先辦理入住或確認寄放行李方式，再輕裝走國際通；早餐依訂房方案確認。",
    "sceneImage": "guide-hotel-room.jpg",
    "sceneLabel": "飯店官方客房情境參考圖，非指定房型保證",
    "recent": {
      "date": "2026/12/17",
      "title": "跨年沖繩麵｜僅限指定日期住客",
      "text": "飯店公告 2026/12/31 14:00～18:00，在 1 樓美ら葡萄提供住客跨年沖繩麵，限前 300 名，需出示房卡。這是當日限定活動，1 月住宿不適用此公告。",
      "source": "https://www.daiwaroynet.jp/naha-kokusaidori/topics/10821/",
      "newsImage": "guide-hotel-news.jpg",
      "imageLabel": "官方沖繩麵活動配圖"
    },
    "checked": "2026/12/21"
  },
  "park": {
    "intro": "奧武山公園是結合綠地、散步空間與運動設施的城市公園。旅行途中想稍微放慢腳步，可以沿園區步道走走，再接著前往同在園區內的沖宮。",
    "highlights": [
      "草地與樹蔭：適合把行程切換成悠閒步調。",
      "散步路線：官方介紹設有約 1,066 公尺慢跑路線。",
      "順遊沖宮：公園與神社可安排在同一段行程。"
    ],
    "tip": "以散步為主時不用把運動場館排滿；場館、停車場與戶外步道的開放情形需分開確認。",
    "sceneImage": "guide-park-lawn.jpg",
    "sceneLabel": "奧武山公園官方園區參考圖",
    "recent": {
      "date": "2026/12/01",
      "title": "年末年始設施安排",
      "text": "公園管理單位已公布年末年始安排。公告列示部分設施 12/28～1/5 休館，1/6 起恢復平常開館；停車場另有年末年始開放方式。這不是整座公園一律封閉，使用特定場館前請查看公告。",
      "source": "https://www.ounoyama.jp/infomation/%E5%B9%B4%E6%9C%AB%E5%B9%B4%E5%A7%8B%E3%81%AE%E3%81%8A%E7%9F%A5%E3%82%89%E3%81%9B/",
      "newsImage": "guide-park-news.png",
      "imageLabel": "官方年末年始公告圖"
    },
    "checked": "2026/12/21"
  },
  "shrine": {
    "intro": "沖宮坐落在奧武山公園內，參道與神社建物被綠意包圍。與公園散步搭配很順路，適合安靜參拜、欣賞境內景色，感受那霸市區不同於購物街的一面。",
    "highlights": [
      "園區內參拜：可接續奧武山公園的散步路線。",
      "綠意參道：慢慢走，觀察境內的小景與建物。",
      "授與與御朱印：有興趣可到現場確認服務。"
    ],
    "tip": "先完成參拜，再確認御朱印與授與品；拍攝時留意現場告示與其他參拜者。",
    "sceneImage": "guide-shrine.jpg",
    "sceneLabel": "沖宮官方境內參考圖",
    "recent": {
      "date": "2026/12/01",
      "title": "年末參拜與季節公告",
      "text": "官網 12/1 列有「幸先詣」公告，12 月也持續發布祭典與御朱印消息。季節授與品和辦理方式可能變動，請以官網連結的最新公告或現場說明為準。",
      "source": "https://okinogu.or.jp/"
    },
    "checked": "2026/12/21"
  },
  "iias": {
    "intro": "iias 沖繩豐崎集合購物、餐飲與室內娛樂，鄰近豐崎美麗 SUN 海灘。想找一個能吃飯、逛街又方便休息的地方，第一天 B 方案可以從這裡開始。",
    "highlights": [
      "購物與餐飲：可在同一棟安排午餐和逛街。",
      "室內娛樂：水族館等設施需另查票券與營業時間。",
      "鄰近海灘：天氣合適時可另安排周邊散步。"
    ],
    "tip": "先挑午餐與想逛的店；如果要進付費設施，另外預留參觀時間。",
    "recent": {
      "date": "2026/12/14",
      "title": "Happy Dream Circus｜期間限定",
      "text": "官方公告馬戲團於 2026/12/18～2027/3/7 在特設會場演出。是否有場次、票價與休演日需另查，不等同購物中心免費附設活動。",
      "source": "https://toyosaki.iias.jp/event/detail/159?hold_calendar=26-12-18~27-03-07&publish_begin=26-12-14&publish_end=27-03-07",
      "newsImage": "guide-iias-news.jpg",
      "imageLabel": "官方馬戲團活動海報"
    },
    "checked": "2026/12/21"
  },
  "manga": {
    "intro": "漫畫倉庫那霸店是尋找二手商品與收藏品的挖寶據點，品項涵蓋漫畫、遊戲、玩具、卡牌與服飾。店內商品經常流動，適合帶著好奇心慢慢找。",
    "highlights": [
      "動漫與遊戲：可尋找漫畫、遊戲軟體和周邊。",
      "收藏品與服飾：依興趣挑選區域，避免走馬看花。",
      "新品與二手並存：購買前確認商品狀況及標價。"
    ],
    "tip": "先設定購物預算；本行程依赤嶺站交通暫以那霸店標示，出發前仍需確認分店。",
    "recent": {
      "date": "2026/12/17",
      "title": "遊戲區新品上架公告",
      "text": "那霸店官方發布遊戲區新景品到貨資訊，配圖可先了解店內商品風格。公告展示的是當次新品，不能保證到訪時仍有庫存或相同機台配置。",
      "source": "https://mangasouko-okinawa.com/naha/arrival-info/%e3%82%a2%e3%83%9f%e3%83%a5%e3%83%bc%e3%82%ba%e3%83%a1%e3%83%b3%e3%83%88%e3%82%b3%e3%83%bc%e3%83%8a%e3%83%bc%e3%82%88%e3%82%8a%e6%96%b0%e6%99%af%e5%93%81%e5%85%a5%e8%8d%b7%e6%83%85%e5%a0%b1%ef%bc%81-4/",
      "newsImage": "guide-manga-news.jpg",
      "imageLabel": "官方遊戲區新品公告配圖"
    },
    "checked": "2026/12/21"
  },
  "street": {
    "intro": "國際通是那霸熱鬧的購物與用餐街區，沿途可逛伴手禮店、尋找沖繩料理，也能走進周邊小街探索。適合在一天行程結束後，邊散步邊決定晚餐。",
    "highlights": [
      "伴手禮店：先比較品項與價格，再集中採買。",
      "餐廳與咖啡館：可依當天胃口挑選休息點。",
      "周邊街道：多留一點時間，走進主街以外的小巷。"
    ],
    "tip": "熱門時段人車較多；若打算逛行人徒步區，先確認當週交通公告。",
    "source": "https://naha-kokusaidori.okinawa/en/",
    "recent": {
      "date": "2026/12/18",
      "title": "徒步區活動有臨時變更",
      "text": "商店街官方公告取消 2026/12/20 的 Transit Mile 徒步區活動。這是特定日期的取消消息，提醒行人活動不一定每週照常舉行，出發前請再查當週公告。",
      "source": "https://naha-kokusaidori.okinawa/en/eventinfo/%e2%98%85%e4%bb%a4%e5%92%8c8%e5%b9%b412%e6%9c%8820%e6%97%a5-%e3%83%88%e3%83%a9%e3%83%b3%e3%82%b8%e3%83%83%e3%83%88%e3%83%9e%e3%82%a4%e3%83%ab%e4%b8%ad%e6%ad%a2%e3%81%ae%e3%81%8a%e7%9f%a5%e3%82%89"
    },
    "checked": "2026/12/21"
  },
  "mall": {
    "intro": "永旺夢樂城沖繩來客夢位於北中城村，集合購物、餐飲和休憩空間。第二天可先在室內逛街、吃飯，再前往北谷美國村，把購物與海邊散步排在同一天。",
    "highlights": [
      "分區購物：先看樓層導覽，挑想逛的品牌。",
      "用餐選擇：美食街與餐廳區可依同行者喜好安排。",
      "室內休息：適合在前往海邊前補充體力。"
    ],
    "tip": "商店與餐廳的營業時間不完全一致；先約好集合點，避免在大商場內找人。",
    "recent": {
      "date": "2026/12/04",
      "title": "年末魔術表演｜指定週末",
      "text": "官方公告 2026/12/26～12/27 在 3、4 樓美食街有魔術表演，預定 13:00、15:00、17:00。活動僅限公告日期，1 月行程請另查當期活動。",
      "source": "https://okinawarycom.aeonmall.jp/event/3e04f91f-377c-4ab0-b6ff-4b72b2358614",
      "newsImage": "guide-mall-news.jpg",
      "imageLabel": "官方魔術表演活動配圖"
    },
    "checked": "2026/12/21"
  },
  "village": {
    "intro": "美國村位於北谷美濱，是集合特色商店、咖啡館與餐廳的海邊休閒街區。白天可以逛街、沿海散步，入夜後則有另一種燈光與街景氣氛。",
    "highlights": [
      "特色街景：彩色建物與店面，適合慢慢逛。",
      "海濱散步：與咖啡、晚餐搭配成悠閒行程。",
      "冬季燈飾：季節限定，留意活動期間與點燈時間。"
    ],
    "tip": "若想看海邊與夜景，可把逛街安排到傍晚，再依天氣決定戶外停留時間。",
    "sceneImage": "guide-village-lights.webp",
    "sceneLabel": "沖繩官方觀光網站燈飾參考圖",
    "recent": {
      "date": "2026/11/30",
      "title": "冬季燈飾｜2026～2027 季",
      "text": "沖繩官方觀光網站更新：美國村燈飾期間為 2026/11/20～2027/3/15，點燈時間 17:00～24:00，觀賞免費。此為公告季節，若旅行年份不同需再確認。",
      "source": "https://visitokinawajapan.com/discover/events/mihama-american-village-illumination/"
    },
    "checked": "2026/12/21",
    "sceneSource": "https://visitokinawajapan.com/discover/events/mihama-american-village-illumination/"
  },
  "naminoue": {
    "intro": "波上宮位於那霸海邊的崖上，是與航海祈願有關的神社。第三天早晨可在這裡參拜、欣賞周邊海景，再預留返回牧志與前往機場的交通時間。",
    "highlights": [
      "崖上神社：神社、海岸與城市在此相遇。",
      "參拜與祈願：可安靜參拜，感受當地信仰文化。",
      "周邊海景：看天氣與腳力決定是否延伸散步。"
    ],
    "tip": "回程日以趕上班機為優先；返回飯店取行李的交通仍待補齊，別安排過滿。",
    "sceneImage": "guide-naminoue.jpg",
    "sceneLabel": "波上宮官方空拍參考圖",
    "recent": {
      "date": "公告未標日期",
      "title": "2027 年新年服務時段",
      "text": "查核時官網列示：1/4 起授與所 9:00～17:00；1/5 起祈禱受理 10:00～16:00，婚禮與祭典期間可能調整。此新年公告未標發布日，不能認定為近半年發布；官網另有 2026/8/24 的有日期消息。",
      "source": "https://naminouegu.jp/"
    },
    "checked": "2026/12/21"
  }
};
Object.entries(placeGuides).forEach(([id,g])=>{places[id].desc=g.intro;if(g.sceneImage)places[id].image=g.sceneImage;});
let currentDay=1,currentPlan='A',currentStops=[],map,routeLayer,markers=[],tiles,tileErrors=0,selectedIndex=-1;
let googleMap,googleInfo,googleMarkers=[],googleLines=[],mapProvider="preview",googleLoadPromise,googleRequestedKey;
let googlePopupRequest=0;
let previewLines=[],routePulseFrame=0,routePulseLast=0;
const routeMotion=window.matchMedia('(prefers-reduced-motion: reduce)');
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
function initMap(){if(!window.L){$('#map-error').hidden=false;return;}map=L.map('map',{zoomControl:false,scrollWheelZoom:false,preferCanvas:true,zoomSnap:0.25,minZoom:8,maxZoom:15,maxBounds:[[25.8,127.3],[27.1,128.6]],maxBoundsViscosity:1}).setView([26.207,127.68],13);L.control.zoom({position:'bottomright'}).addTo(map);L.control.scale({position:'bottomright',imperial:false}).addTo(map);tiles=createOfflineBasemap(map);routeLayer=L.layerGroup().addTo(map);map.on('dragstart',closePlaceOnMapDrag);}
function latLng(coord){return {lat:coord[0],lng:coord[1]};}
function closePlaceOnMapDrag(){
 ++googlePopupRequest;clearTimeout(layoutTimer);googleInfo?.close();map?.closePopup();
}
function setRouteOpacity(opacity){
 if(mapProvider==='google')googleLines.forEach(line=>line.setOptions({strokeOpacity:opacity}));
 else previewLines.forEach(line=>line.setStyle({opacity}));
}
function refreshRoutePulse(){
 cancelAnimationFrame(routePulseFrame);routePulseFrame=0;routePulseLast=0;
 setRouteOpacity(.78);
 if(document.hidden||routeMotion.matches)return;
 const tick=time=>{
  if(time-routePulseLast>=80){setRouteOpacity(.74+.14*Math.sin(time*2*Math.PI/3200));routePulseLast=time;}
  routePulseFrame=requestAnimationFrame(tick);
 };
 routePulseFrame=requestAnimationFrame(tick);
}
document.addEventListener('visibilitychange',refreshRoutePulse);
routeMotion.addEventListener('change',refreshRoutePulse);
function fitRoute(){
 if(isMobile()&&sheetState==='full')return;
 if(mapProvider==='google'){
  const bounds=new google.maps.LatLngBounds();currentStops.forEach(s=>bounds.extend(latLng(places[s.id].coord)));
  googleMap.fitBounds(bounds,isMobile()?{top:70,right:38,bottom:36,left:38}:90);return;
 }
 if(!map)return;map.invalidateSize({pan:false});map.fitBounds(L.latLngBounds(currentStops.map(s=>places[s.id].coord)),{paddingTopLeft:isMobile()?[40,70]:[55,85],paddingBottomRight:isMobile()?[40,40]:[65,105],maxZoom:14,animate:false});
}
function markerHTML(s,i,selected=false){return `<div class="pin ${s.start?'start':''} ${selected?'selected':''}"><span>${places[s.id].icon}</span><span class="pin-num">${s.start?'起點':i}</span></div>`}
function renderMap(){googleInfo?.close();if(mapProvider==='google'){renderGoogleMap();return;}if(!map)return;routeLayer.clearLayers();markers=[];previewLines=[];for(let i=1;i<currentStops.length;i++){const prev=currentStops[i-1],next=currentStops[i];previewLines.push(L.polyline([places[prev.id].coord,places[next.id].coord],{color:next.pending?'#7f9699':'#d95f4b',weight:3,opacity:.78,interactive:false}).addTo(routeLayer));}currentStops.forEach((s,i)=>{if(s.start&&currentStops.some((other,j)=>j>i&&other.id===s.id))return;const p=places[s.id];const marker=L.marker(p.coord,{icon:L.divIcon({className:'travel-marker',html:markerHTML(s,i),iconSize:[43,43],iconAnchor:[21,48]}),title:`${s.start?'起點':i+'｜'}${s.label||p.name}`,keyboard:true,alt:s.label||p.name}).addTo(routeLayer);const left=['park','street','airport'].includes(s.id);marker.bindTooltip(s.label||p.short,{permanent:true,direction:left?'left':'right',offset:left?[-24,-25]:[25,-25],className:'marker-label',opacity:1});marker.on('click',()=>openStop(i));markers.push({marker,s,i});});refreshRoutePulse();fitRoute();}
function renderStopList(){
 $('#stop-list').innerHTML=currentStops.map((s,i)=>`<li><button class="stop-button" data-stop="${i}" aria-pressed="false" aria-label="${s.start?'起點':'第'+i+'站'}：${s.label||places[s.id].name}"><span class="stop-number">${s.start?'起':i}</span><span class="stop-text"><b>${s.label||places[s.id].short}${s.pending?'<em>待補</em>':''}</b><small>${s.start?s.time:s.pending?'返回交通待安排':s.time}${s.cost?' · '+s.cost:''}</small></span></button></li>`).join('');
 $$('[data-stop]').forEach(button=>button.onclick=()=>openStop(+button.dataset.stop));
}
function updateGoogleWebLink(place){const coord=place?.coord||places[currentStops[0].id].coord;$('#native-google-map').href=place?'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(place===places.hotel?'ダイワロイネットホテル那覇国際通り':place===places.manga?'マンガ倉庫 那覇店':place.name):`https://www.google.com/maps/@${coord[0]},${coord[1]},12z`;}
function renderDay(){selectedIndex=-1;currentStops=getStops();const m=tripMeta[currentDay];$('#day-label').textContent=`DAY 0${currentDay} · JANUARY 0${currentDay+6}`;$('#day-title').textContent=m.title;$('#day-summary').textContent=m.summary;$('#map-title').textContent=m.map;$('#stop-count').textContent=`${currentStops.length-1} 站旅程`;$('#plan-picker').hidden=currentDay!==1;$('#day-note').textContent=currentDay===1?(currentPlan==='A'?'A 方案｜先在國際通用午餐，再到公園與神社散步。':'B 方案｜直接前往 iias 沖繩豐崎用午餐與購物。'):currentDay===2?'09:00 出門｜今天搭計程車往返中部。':'08:30 出門｜11:30 預計抵達機場；中途返回牧志的交通待補。';$$('[data-day]').forEach(b=>{const active=+b.dataset.day===currentDay;b.classList.toggle('active',active);b.setAttribute('aria-pressed',active)});$$('[data-plan]').forEach(b=>{const active=b.dataset.plan===currentPlan;b.classList.toggle('active',active);b.setAttribute('aria-pressed',active)});renderStopList();updateGoogleWebLink();resetMobileDay();renderMap();}
function placeQuery(p){return p===places.hotel?'ダイワロイネットホテル那覇国際通り':p===places.manga?'マンガ倉庫 那覇店':p.name;}
function placeNotes(s,p){return[s.pending?s.extraNote:null,p.note,s.taxi?taxiNote:null,!s.pending?s.extraNote:null].filter(Boolean);}
function guideImage(name){return 'assets/'+name;}
function guidePhotoCaption(id){const g=placeGuides[id],p=places[id];return '<p class="guide-photo-caption"><a href="'+(g.sceneSource||g.source||p.photoSource||p.source)+'" target="_blank" rel="noopener noreferrer">'+(g.sceneLabel||'景點來源網站參考圖')+'</a> · 拍攝日期未公布</p>';}
function renderPlaceGuide(id){const g=placeGuides[id],p=places[id],r=g.recent;return `<section class="place-guide" aria-label="景點介紹"><h3>景點介紹</h3><ul class="guide-highlights">${g.highlights.map(t=>'<li>'+t+'</li>').join('')}</ul><p class="guide-tip"><b>逛法建議</b>${g.tip}</p><details class="guide-recent"><summary><span>近期資訊與提醒</span><small>${r.date}</small></summary><h4>${r.title}</h4><p>${r.text}</p>${r.newsImage?'<figure class="guide-news-photo"><img src="'+guideImage(r.newsImage)+'" alt="'+r.imageLabel+'" loading="lazy"><figcaption>'+r.imageLabel+' · 公告 '+r.date+'<br>拍攝日期未公布；海報與公告圖為當期發布素材。</figcaption></figure>':''}<a href="${r.source}" target="_blank" rel="noopener noreferrer">閱讀官方公告 ↗</a></details><details class="guide-evidence"><summary>資料來源與更新日期</summary><p>查核：2026/12/21<br>近期搜尋範圍：2026/6/21～12/21。景點背景也參考官方常設介紹；未標日期的公告另行說明。</p><a href="${g.source||p.source}" target="_blank" rel="noopener noreferrer">景點官方介紹 ↗</a><p>逛法建議為行程編輯建議；營業、活動及票券以來源最新公告為準。</p></details></section>`;}
function makeStopContent(index){
 const s=currentStops[index],p=places[s.id],content=document.createElement('div');content.className='stop-popup';
 content.innerHTML=`<img class="detail-image" src="assets/${p.image}" alt="${p.name}景點參考圖"><div class="detail-body">${guidePhotoCaption(s.id)}<p class="eyebrow">${s.start?'旅程起點':`DAY 0${currentDay} · STOP 0${index}`} / ${p.en}</p><h2 id="detail-title">${s.label||p.name}</h2><p class="description">${p.desc}</p>${renderPlaceGuide(s.id)}<div class="transport-box"><h3>${s.start?'旅程筆記':'從上一站怎麼來'}</h3><p>${s.transport}</p><div class="transport-stats"><span>◷ ${s.time}</span>${s.cost?`<span>¥ ${s.cost}</span>`:''}</div></div>${placeNotes(s,p).map(n=>`<p class="notice">${n}</p>`).join('')}<div class="source-links">交通：原始旅行筆記，尚未重新查核。<br><a href="${p.infoSource||p.source}" target="_blank" rel="noopener noreferrer">景點資料來源</a><a href="${p.photoSource||p.source}" target="_blank" rel="noopener noreferrer">照片來源</a></div><a class="map-link" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(placeQuery(p))}" target="_blank" rel="noopener noreferrer">在 Google Maps 開啟</a></div>`;
 content.querySelector('img').onerror=function(){this.outerHTML='<div class="image-fallback">照片暫時無法載入，可由照片來源查看</div>';};return content;
}
function focusSelectedStop(){
 if(selectedIndex<0||!currentStops[selectedIndex]||isMobile()&&sheetState==='full')return;
 const p=places[currentStops[selectedIndex].id];
 if(mapProvider==='google'){googleMap.setZoom(16);googleMap.setCenter(latLng(p.coord));}
 else if(map){map.invalidateSize({pan:false});map.setView(p.coord,15,{animate:false});}
}
function sizeGooglePopup(content){
 const rect=$('#google-map').getBoundingClientRect();
 const visibleHeight=Math.max(0,Math.min(rect.bottom,innerHeight)-Math.max(rect.top,0));
 content.style.maxHeight=Math.max(80,Math.min(420,visibleHeight-200))+'px';
 content.style.overflowY='auto';content.style.overscrollBehavior='contain';
}
function keepGooglePopupVisible(){
 if(isMobile()||mapProvider!=='google')return;
 const content=$('#google-map .stop-popup');if(!content)return;
 sizeGooglePopup(content);const request=googlePopupRequest;
 requestAnimationFrame(()=>{
  if(request!==googlePopupRequest||!content.isConnected)return;
  const bubble=content.closest('.gm-style-iw-c');if(!bubble)return;
  const frame=$('#google-map').getBoundingClientRect(),rect=bubble.getBoundingClientRect();
  const left=Math.max(frame.left+14,14),right=Math.min(frame.right-14,innerWidth-14);
  const top=Math.max(frame.top+68,14),bottom=Math.min(frame.bottom-55,innerHeight-14);
  const dx=rect.left<left?rect.left-left:rect.right>right?rect.right-right:0;
  const dy=rect.top<top?rect.top-top:rect.bottom>bottom?rect.bottom-bottom:0;
  if(Math.abs(dx)>1||Math.abs(dy)>1)googleMap.panBy(dx,dy);
 });
}
function openStop(index){
 if(!currentStops[index])return;
 clearTimeout(layoutTimer);
 const request=++googlePopupRequest,day=currentDay,plan=currentPlan;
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
  const entry=googleMarkers.find(m=>m.i===index)||googleMarkers.find(m=>m.s.id===s.id);googleInfo.close();
  google.maps.event.addListenerOnce(googleMap,'idle',()=>{if(request!==googlePopupRequest||day!==currentDay||plan!==currentPlan||selectedIndex!==index||isMobile()||mapProvider!=='google')return;sizeGooglePopup(content);googleInfo.setContent(content);googleInfo.setOptions({ariaLabel:s.label||p.name});googleInfo.open({map:googleMap,anchor:entry?.marker,shouldFocus:false});});
  googleMap.setZoom(16);googleMap.setCenter(latLng(p.coord));
 }else{
  const entry=markers.find(m=>m.i===index)||markers.find(m=>m.s.id===s.id);if(entry){map.setView(p.coord,15,{animate:false});entry.marker.bindPopup(content,{maxWidth:340,minWidth:240,maxHeight:Math.min(430,window.innerHeight*.55),autoPanPaddingTopLeft:[25,105],autoPanPaddingBottomRight:[25,85]}).openPopup();}
 }
}
function renderMobilePlace(index){
 const s=currentStops[index],p=places[s.id],card=$('#mobile-place-card');card.hidden=false;
 card.innerHTML=`<p class="mobile-place-kicker">${p.icon} · ${s.start?'旅程起點':'第 '+index+' 站'}</p><h2 id="mobile-place-title">${s.label||p.name}</h2><p class="mobile-place-description">${p.desc}</p>${renderPlaceGuide(s.id)}<div class="mobile-place-stats"><span>◷ ${s.time}</span>${s.cost?`<span>¥ ${s.cost}</span>`:''}</div><div class="mobile-place-actions"><a class="mobile-navigate" href="https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(placeQuery(p))}" target="_blank" rel="noopener noreferrer">↗ Google 地圖導航</a><button id="mobile-detail-toggle">查看詳細資訊</button></div><details id="mobile-place-more"><summary>照片、交通與旅遊筆記</summary><img class="mobile-place-photo" src="assets/${p.image}" alt="${p.name}景點參考圖" loading="lazy">${guidePhotoCaption(s.id)}<div class="transport-box"><h3>${s.start?'旅程筆記':'從上一站怎麼來'}</h3><p>${s.transport}</p></div>${placeNotes(s,p).map(n=>`<p class="notice">${n}</p>`).join('')}<p class="source-links">交通時間與費用沿用原始筆記，尚未重新查核。<br><a href="${p.infoSource||p.source}" target="_blank" rel="noopener noreferrer">景點資料來源</a> · <a href="${p.photoSource||p.source}" target="_blank" rel="noopener noreferrer">照片來源</a></p></details>`;
 card.querySelector('.mobile-place-photo').onerror=function(){this.outerHTML='<div class="image-fallback">照片暫時無法載入</div>';};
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
 clearTimeout(layoutTimer);layoutTimer=setTimeout(()=>{if(!isMobile()){map?.invalidateSize({pan:false});if(selectedIndex>=0){if(mapProvider==='google')keepGooglePopupVisible();}else fitRoute();return;}if(sheetState!=='full'){map?.invalidateSize({pan:false});if(selectedIndex>=0)focusSelectedStop();else fitRoute();}},240);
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
else{$('#info-content').innerHTML=`<div class="info-body"><p class="eyebrow">A FEW LITTLE NOTES</p><h2 id="info-title">出發前的小筆記</h2><ul class="notes-list"><li><b>旅行日期：</b>1/7–1/9；年份未提供，所以不顯示星期。</li><li><b>班機資訊：</b>保留原筆記時間，航空公司、航班號、另一端機場與時區待補。</li><li><b>交通與費用：</b>沿用「沖繩旅.txt」，尚未重新查核。計程車「4 人」的計價方式尚未確認，不計算每人分攤。</li><li><b>漫畫倉庫：</b>依赤嶺站暫定那霸店；分店與車站至店家的步行時間待確認。</li><li><b>第三天：</b>波上宮回牧志站的交通待補，是否回飯店拿行李待確認；以灰色實線標示。</li><li><b>地圖：</b>標記為景點概略位置；連線只代表順序，並非實際步行或行車路線。使用 Google Maps 連結查詢實際路線。</li></ul><p>景點簡介參考下列官方與觀光網站，照片僅作旅程參考，權利屬原網站／攝影者。Google 地圖需有效 API 金鑰與網路，採用 weekly 更新版本；未啟用時顯示日本國土地理院離線預覽底圖。景點與交通資訊來自原始筆記，不會隨底圖自動更新。</p><div class="notes-sources">${Object.values(places).map(p=>`<a href="${p.source}" target="_blank" rel="noopener noreferrer">${p.short}</a>`).join('')}</div></div>`;}
if(!info.open)info.showModal();info.scrollTop=0;$$('[data-info-menu]').forEach(b=>b.onclick=()=>{info.close();if(b.dataset.infoMenu==='settings')$('#settings-dialog').showModal();else showInfo(b.dataset.infoMenu);});}
function setupRail(){let zoom=1;const viewport=$('.rail-viewport'),img=$('#rail-image');function update(){img.style.width=zoom*100+'%';$('#rail-scale').textContent=Math.round(zoom*100)+'%';$('#rail-minus').disabled=zoom<=1;$('#rail-plus').disabled=zoom>=3;}$('#rail-plus').onclick=()=>{zoom=Math.min(3,zoom+.5);update()};$('#rail-minus').onclick=()=>{zoom=Math.max(1,zoom-.5);update()};$('#rail-reset').onclick=()=>{zoom=1;update();viewport.scrollTo(0,0)};let start=null;viewport.onpointerdown=e=>{if(e.pointerType!=='mouse')return;start={x:e.clientX,y:e.clientY,left:viewport.scrollLeft,top:viewport.scrollTop};viewport.setPointerCapture(e.pointerId);viewport.classList.add('dragging')};viewport.onpointermove=e=>{if(start){viewport.scrollLeft=start.left-(e.clientX-start.x);viewport.scrollTop=start.top-(e.clientY-start.y)}};const end=()=>{start=null;viewport.classList.remove('dragging')};viewport.onpointerup=end;viewport.onpointercancel=end;update();}
$$('[data-day]').forEach(b=>b.addEventListener('click',()=>{currentDay=+b.dataset.day;renderDay()}));$$('[data-plan]').forEach(b=>b.addEventListener('click',()=>{currentPlan=b.dataset.plan;renderDay()}));$$('[data-modal]').forEach(b=>b.addEventListener('click',()=>showInfo(b.dataset.modal)));$$('.close-dialog').forEach(b=>b.addEventListener('click',()=>b.closest('dialog').close()));$$('dialog').forEach(d=>d.addEventListener('click',e=>{const r=d.getBoundingClientRect();if(e.target===d&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))d.close()}));$('#notes-button').onclick=()=>showInfo('notes');$('#fit-map').onclick=()=>{if(isMobile()&&sheetState==='full')setSheetState('half');fitRoute();};$('#island-map').onclick=()=>{if(mapProvider==='google')googleMap.fitBounds({south:26.03,west:127.57,north:26.9,east:128.35},40);else map?.fitBounds([[26.03,127.57],[26.9,128.35]],{padding:[35,65]});};
function renderGoogleMap(){
 googleMarkers.forEach(m=>{m.marker.map=null});googleLines.forEach(l=>l.setMap(null));googleMarkers=[];googleLines=[];
 for(let i=1;i<currentStops.length;i++){googleLines.push(new google.maps.Polyline({map:googleMap,path:[latLng(places[currentStops[i-1].id].coord),latLng(places[currentStops[i].id].coord)],strokeColor:currentStops[i].pending?'#7f9699':'#d95f4b',strokeOpacity:.78,strokeWeight:3,clickable:false}));}
 currentStops.forEach((s,i)=>{if(s.start&&currentStops.some((other,j)=>j>i&&other.id===s.id))return;const p=places[s.id],content=document.createElement('div');content.className='google-travel-marker';content.innerHTML='<span class="google-route-pin" data-number="'+(s.start?'起':i)+'">'+(s.start?'起':i)+'</span><span class="google-marker-label">'+(s.label||p.short)+'</span>';const marker=new google.maps.marker.AdvancedMarkerElement({map:googleMap,position:latLng(p.coord),title:s.label||p.name,content});marker.addListener('click',()=>openStop(i));googleMarkers.push({marker,s,i,content});});refreshRoutePulse();fitRoute();
}
function previewMap(message='預覽底圖 · 尚未啟用 Google 地圖'){
 googleInfo?.close();mapProvider='preview';$('#google-map').hidden=true;$('#map').hidden=false;$('#provider-label').textContent=message;$('#map-error').hidden=true;map?.invalidateSize();renderMap();
}
function loadGoogle(key){
 if(location.protocol==='file:')throw Error('目前以檔案方式開啟。請雙擊同資料夾的「開啟沖繩旅行地圖.cmd」，以本機網址使用 Google 地圖。');
 if(googleRequestedKey&&googleRequestedKey!==key)throw Error('已更換金鑰。請重新整理頁面，再填入新金鑰套用。');if(window.google?.maps?.marker)return Promise.resolve();if(googleLoadPromise)return googleLoadPromise;googleRequestedKey=key;
 googleLoadPromise=new Promise((resolve,reject)=>{const script=document.createElement('script');const timeout=setTimeout(()=>reject(Error('Google 地圖連線逾時，請檢查網路後重新整理。')),20000);window.initGoogleTravel=()=>{clearTimeout(timeout);resolve();};window.gm_authFailure=()=>{clearTimeout(timeout);previewMap('Google 地圖驗證失敗 · 請檢查金鑰設定');$('#map-error').textContent='Google 地圖金鑰無效或網站限制不符，請至「設定 Google 地圖」更新。';$('#map-error').hidden=false;reject(Error('Google 地圖驗證失敗，請檢查金鑰、計費及網站限制。'));};script.onerror=()=>{clearTimeout(timeout);reject(Error('無法連線至 Google 地圖，請檢查網路後重新整理。'));};script.src='https://maps.googleapis.com/maps/api/js?'+new URLSearchParams({key,v:'weekly',libraries:'marker',loading:'async',language:'zh-TW',region:'JP',callback:'initGoogleTravel'});script.async=true;document.head.append(script);});return googleLoadPromise;
}
async function activateGoogle(key){
 $('#provider-label').textContent='正在載入 Google 地圖…';await loadGoogle(key);
 $('#map').hidden=true;$('#google-map').hidden=false;
 if(!googleMap){googleMap=new google.maps.Map($('#google-map'),{center:latLng(places.hotel.coord),zoom:13,mapId:'DEMO_MAP_ID',mapTypeId:'roadmap',colorScheme:'LIGHT',tilt:0,mapTypeControl:true,mapTypeControlOptions:{position:google.maps.ControlPosition.BOTTOM_LEFT},streetViewControl:true,fullscreenControl:true,zoomControl:true,scaleControl:true,gestureHandling:isMobile()?'greedy':'cooperative',clickableIcons:true});googleInfo=new google.maps.InfoWindow({maxWidth:350,disableAutoPan:true});googleInfo.addListener('domready',keepGooglePopupVisible);googleMap.addListener('dragstart',closePlaceOnMapDrag);}
 mapProvider='google';syncResponsiveMap();$('#map-error').hidden=true;$('#provider-label').textContent='Google 標準道路地圖 · weekly';renderMap();
}
$('#map-settings').onclick=()=>{ $('#settings-dialog').showModal(); };
$('#google-settings').onsubmit=async e=>{e.preventDefault();const key=$('#google-key').value.trim();if(!key)return;$('#activate-google').disabled=true;$('#settings-status').textContent='正在載入…';try{await activateGoogle(key);try{if($('#remember-key').checked)localStorage.setItem('okinawa-google-maps-key',key);else localStorage.removeItem('okinawa-google-maps-key');}catch{}$('#settings-status').textContent='';$('#settings-dialog').close();}catch(error){previewMap();$('#settings-status').textContent=error.message;}finally{$('#activate-google').disabled=false;}};
$('#use-preview').onclick=()=>{try{localStorage.removeItem('okinawa-google-maps-key');}catch{}previewMap();$('#settings-dialog').close();};
// Browser Maps key supplied by the owner for automatic loading of this local itinerary.
const configuredMapsKey='AIzaSyCIovoIpTVkXmjN1glnKG4DIuW5nCRFgpE';
setupMobileSheet();initMap();renderDay();syncResponsiveMap();
let rememberedMapsKey='';
try{rememberedMapsKey=localStorage.getItem('okinawa-google-maps-key')||'';}catch{}
const autoMapsKey=rememberedMapsKey||configuredMapsKey;
if(location.protocol==='file:'){
 $('#provider-label').textContent='檔案預覽模式 · Google 地圖請由啟動入口開啟';
 const help=document.createElement('dialog');help.id='file-open-help';help.setAttribute('aria-labelledby','file-open-title');
 help.innerHTML='<div class="info-body"><p class="eyebrow">開啟旅行地圖</p><h2 id="file-open-title">Google 地圖需要用網址開啟</h2><p>你目前直接開啟 HTML 檔案，Google 無法驗證這個檔案的網站來源。</p><p><b>請回到資料夾，雙擊「開啟沖繩旅行地圖.cmd」。</b><br>它會啟動本機服務，並開啟包含最新景點介紹的 Google 地圖。</p><p>若本機服務已啟動，也可以直接點下面的按鈕。</p><a class="map-link" href="http://127.0.0.1:4173/">開啟本機 Google 地圖 ↗</a><button type="button" class="file-preview-button">留在檔案預覽</button><p class="settings-help">檔案預覽仍可查看三天行程與景點內容，底圖為離線參考地圖。</p></div>';
 document.body.append(help);help.querySelector('button').onclick=()=>help.close();help.showModal();
}else if(autoMapsKey){
 $('#google-key').value=autoMapsKey;
 $('#remember-key').checked=Boolean(rememberedMapsKey);
 activateGoogle(autoMapsKey).catch(error=>{previewMap();$('#map-error').textContent=error.message;$('#map-error').hidden=false;});
}
window.addEventListener('resize',settleMapLayout);
