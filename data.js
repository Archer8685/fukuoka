// 由 build_data.py 從 data/*.json 產生 — 請勿手改，改 data/*.json 後重跑
const PLACES = [
 {
  "name": "武雄市圖書館",
  "name_ja": "武雄市図書館",
  "category": "景點",
  "city": "佐賀",
  "area": "武雄市",
  "activities": [
   "書店與咖啡結合的公共圖書館",
   "挑高書牆"
  ],
  "reason": "日本最有名的公共圖書館改造案例，與蔦屋書店、星巴克結合，年中無休。",
  "notes": "武雄溫泉站步行約 15 分或搭巴士；館內部分區域禁止攝影。",
  "price": "免費",
  "hours": "09:00–21:00",
  "duration": "1 小時",
  "coord_status": "nominatim",
  "lat": 33.189131,
  "lng": 130.023662
 },
 {
  "name": "倉敷美觀地區",
  "name_ja": "倉敷美観地区",
  "category": "景點",
  "city": "其他",
  "area": "岡山縣倉敷市",
  "duration": "2–3 小時",
  "reason": "白牆黑瓦的江戶商家街與柳川運河，是「跨出九州」路線裡最有畫面的一站。",
  "notes": "⚠️ 博多約 1 小時 45 分–2 小時（山陽新幹線），<b>不在 JR 九州 Pass 範圍</b>，往返車資另計。本次沒排。",
  "lat": 34.595739,
  "lng": 133.771765,
  "coord_status": "google"
 },
 {
  "name": "嚴島神社（宮島）",
  "name_ja": "厳島神社",
  "category": "景點",
  "city": "其他",
  "area": "廿日市市",
  "activities": [
   "海上大鳥居（世界遺產）",
   "迴廊",
   "表參道商店街"
  ],
  "reason": "世界遺產，海上大鳥居是日本最具代表性的風景之一；社殿與參道全為平地。",
  "notes": "廣島站→宮島口約 30 分＋渡輪 10 分；另收宮島訪問稅。彌山登山不排（需 1.5 小時以上）。",
  "ticket": "約 ¥300",
  "hours": "06:30–18:00",
  "duration": "3–4 小時",
  "coord_status": "nominatim",
  "lat": 34.296534,
  "lng": 132.319005
 },
 {
  "name": "和布刈神社",
  "name_ja": "和布刈神社",
  "city": "北九州",
  "category": "景點",
  "area": "門司區",
  "activities": [
   "關門海峽沿岸參拜"
  ],
  "reason": "從關門人行隧道門司側出口步行可達。",
  "address": "福岡県北九州市門司区門司3492番地",
  "hours": "授與所 09:30–17:00，境內參拜時段查不到，出發前自行確認。",
  "lat": 33.960644,
  "lng": 130.962311,
  "coord_status": "manual",
  "verification": {
   "url": "https://www.mekarijinja.com/gifts",
   "checked": "2026-12-19",
   "schedule_scope": "參拜",
   "visits": [
    {
     "date": "2/5",
     "time": "13:00",
     "announced": "",
     "usual": "授與所 09:30–17:00",
     "pending": "境內參拜與臨時管制"
    }
   ]
  },
  "notes": "13:15 叫車或步行約 25 分到門司港站。",
  "sources": [
   {
    "url": "https://www.mekarijinja.com/gifts",
    "checked": "2026-12-19"
   },
   {
    "url": "https://www.mekarijinja.com/faq",
    "checked": "2026-12-19"
   }
  ]
 },
 {
  "name": "小倉城",
  "name_ja": "小倉城",
  "category": "景點",
  "city": "北九州",
  "area": "北九州市・小倉",
  "activities": [
   "天守閣（唐造り，日本唯一的南蠻造）",
   "宮本武藏與佐佐木小次郎的展示",
   "小倉城庭園相鄰"
  ],
  "reason": "細川忠興 1602 年築城，天守最上層比下層外突的「唐造」在日本只有這一座。小倉站步行 15 分、全平路。",
  "notes": "參觀天守閣和庭園可買兩館券。活動期間留意開放時間異動。",
  "price": "成人 ¥500，兩館 ¥700，三館 ¥900",
  "duration": "60 分",
  "coord_status": "overpass",
  "lat": 33.884495,
  "lng": 130.874167,
  "hours": "天守11–3月09:00–19:00末入18:30年中無休。",
  "sources": [
   {
    "url": "https://kokura-castle.jp/schedule/",
    "checked": "2026-12-16"
   },
   {
    "url": "https://kokura-castle.jp/information/?lang=ja",
    "checked": "2026-12-16"
   }
  ],
  "review": [
   {
    "id": "R16",
    "visit": "2027-02-04四 11:05",
    "grade": "通",
    "checked": "2026-12-19",
    "evidence": "天守11–3月09:00–19:00末入18:30年中無休",
    "caution": "11:05可規劃，特別日另核",
    "urls": [
     "https://kokura-castle.jp/schedule/"
    ]
   }
  ]
 },
 {
  "name": "小倉城庭園",
  "name_ja": "小倉城庭園",
  "category": "景點",
  "city": "北九州",
  "area": "北九州市・小倉",
  "activities": [
   "復原的小笠原流書院造庭園",
   "抹茶體驗",
   "禮法展示"
  ],
  "reason": "小倉藩主小笠原家別邸的復原，池泉回遊式庭園可以坐在書院裡看。就在小倉城旁邊，走 2 分鐘。",
  "notes": "庭園當日開放時間查不到，出發前自行確認。",
  "price": "成人 ¥500，與小倉城共通券 ¥700",
  "duration": "40 分",
  "coord_status": "nominatim",
  "lat": 33.884581,
  "lng": 130.875051,
  "sources": [
   {
    "url": "https://kokura-castle.jp/information/?lang=ja",
    "checked": "2026-12-16"
   }
  ],
  "review": [
   {
    "id": "R17",
    "visit": "2027-02-04四 12:15",
    "grade": "通",
    "checked": "2026-12-19",
    "evidence": "庭園規約冬季09:00–19:00末入18:30原則無休",
    "caution": "12:15查庭園當日表，維修可臨休",
    "urls": [
     "https://kokura-castle.jp/schedule/",
     "https://kokura-castle.jp/wp-content/uploads/2025/03/%E5%B0%8F%E5%80%89%E5%9F%8E%E5%BA%AD%E5%9C%92-%E8%B2%B8%E9%96%93%E5%88%A9%E7%94%A8%E8%A6%8F%E7%B4%84.pdf#page=1"
    ]
   }
  ],
  "hours": "庭園規約冬季09:00–19:00末入18:30原則無休。"
 },
 {
  "name": "海響館（下關市立水族館）",
  "name_ja": "海響館",
  "category": "景點",
  "city": "北九州",
  "area": "下關市",
  "activities": [
   "世界最多河豚展示",
   "藍鯨骨骼標本",
   "企鵝村"
  ],
  "reason": "以河豚展示種類世界第一著稱，就在唐戶市場旁；雨天與冬天的室內備案。",
  "ticket": "約 ¥2,090",
  "hours": "09:30–17:30",
  "duration": "1.5–2 小時",
  "coord_status": "google",
  "lat": 33.954619,
  "lng": 130.942361
 },
 {
  "name": "皿倉山展望台",
  "name_ja": "皿倉山展望台",
  "category": "景點",
  "city": "北九州",
  "area": "北九州市・八幡東區",
  "activities": [
   "新日本三大夜景",
   "纜車＋斜行電梯直達山頂",
   "洞海灣與關門海峽全景"
  ],
  "reason": "標高 622 m，「新日本三大夜景」之一。纜車 6 分＋斜行電梯 3 分直達展望台，完全不用爬山。",
  "notes": "先查風勢與檢修。16:45 接駁，到山麓後購票僅 5 分。錯過 17:00 纜車就取消上山，優先晚餐。17:45 候車，17:53 斜行車接 18:00 纜車，18:06 到山麓，18:15 接駁至 18:25 八幡。僅在 17:40 前確認 18:26 山麓計程車往八幡，才可看夕陽後搭 18:13 斜行車接 18:20 纜車。18:55 接駁趕不上晚餐。",
  "price": "纜車與斜行車成人來回套票 ¥1,230",
  "duration": "90 分（含上下山）",
  "coord_status": "overpass",
  "lat": 33.846457,
  "lng": 130.79646,
  "hours": "11–3月 10:00–20:00（上山末班 19:20）／4–10月 10:00–22:00（上山末班 21:20）；週二定休",
  "sources": [
   {
    "url": "https://www.sarakurayama-cablecar.co.jp/timetable/",
    "checked": "2026-12-19"
   },
   {
    "url": "https://www.sarakurayama-cablecar.co.jp/shuttlebus/",
    "checked": "2026-12-19"
   },
   {
    "url": "https://www.sarakurayama-cablecar.co.jp/fare/",
    "checked": "2026-12-16"
   },
   {
    "url": "https://www.jrkyushu-timetable.jp/cgi-bin/sp/sp-tt_dep.cgi/2835100/",
    "checked": "2026-12-19"
   },
   {
    "url": "https://www.jrkyushu-timetable.jp/cgi-bin/sp/sp-tt_dep.cgi/2815502/",
    "checked": "2026-12-19"
   }
  ],
  "review": [
   {
    "id": "R22",
    "visit": "2027-02-04四 17:15",
    "grade": "通",
    "checked": "2026-12-19",
    "evidence": "11–3月10:00–20:00上行末班19:20，非假日週二休，日文公告2027/2/15–26檢修",
    "caution": "2/4週四未落檢修，17:45候車。冬圖17:53斜行→18:00纜車→18:15接駁約10分僅28人，18:13→18:20下山下一接駁18:55，無確定計程車就放棄日落。強風停駛或客滿可失接，檢修年跨語不一採日文主頁",
    "urls": [
     "https://www.sarakurayama-cablecar.co.jp/timetable/",
     "https://www.sarakurayama-cablecar.co.jp/",
     "https://www.sarakurayama-cablecar.co.jp/shuttlebus/"
    ]
   }
  ]
 },
 {
  "name": "舊門司三井俱樂部",
  "name_ja": "旧門司三井倶楽部",
  "category": "景點",
  "city": "北九州",
  "area": "北九州市",
  "activities": [
   "1921 年洋館（重要文化財）",
   "愛因斯坦住過的房間",
   "林芙美子紀念室"
  ],
  "reason": "愛因斯坦夫婦 1922 年訪日時住過的洋館，內部保存完好。",
  "ticket": "約 ¥150（2F）",
  "hours": "舊門司三井俱樂部09:00–17:00無休，餐廳不定休。",
  "duration": "30 分",
  "coord_status": "nominatim",
  "lat": 33.945723,
  "lng": 130.962575,
  "review": [
   {
    "id": "R30",
    "visit": "2027-02-05五 15:05",
    "grade": "通",
    "checked": "2026-12-19",
    "evidence": "舊門司三井俱樂部09:00–17:00無休，餐廳不定休",
    "caution": "15:05先看展，末入待核",
    "urls": [
     "https://mojiko-retoro9.jp/spot/former_moji_mitsui_club/"
    ]
   }
  ]
 },
 {
  "name": "角島大橋",
  "name_ja": "角島大橋",
  "category": "景點",
  "city": "北九州",
  "area": "下關市",
  "activities": [
   "1780 公尺跨海大橋",
   "翡翠色海水",
   "日本百景"
  ],
  "reason": "山口縣最出名的風景，橋身跨過翡翠色淺海，是日本汽車廣告的常用場景。",
  "notes": "⚠️ 從下關站需搭巴士約 1 小時或自駕，JR 為主的行程不容易排；列為備選。",
  "price": "免費",
  "duration": "半天（含交通）",
  "coord_status": "google",
  "lat": 34.351237,
  "lng": 130.889214
 },
 {
  "name": "赤間神宮",
  "name_ja": "赤間神宮",
  "category": "景點",
  "city": "北九州",
  "area": "下關市",
  "activities": [
   "水天門（朱紅龍宮造）",
   "安德天皇陵",
   "耳無芳一堂"
  ],
  "reason": "祭祀壇之浦之戰中投海的安德天皇，朱紅色水天門面對關門海峽非常好拍。",
  "notes": "唐戶市場步行約 8 分；平地。",
  "price": "免費",
  "duration": "30 分",
  "coord_status": "overpass",
  "lat": 33.959716,
  "lng": 130.948777,
  "review": [
   {
    "id": "R25",
    "visit": "2027-02-05五 11:35",
    "grade": "通",
    "checked": "2026-12-19",
    "evidence": "下關旅遊指南列參拜自由。授與 09:00–17:00、寶物殿 09:00–16:30 各自適用，年祭表未列 2/5",
    "caution": "1/29 查臨時祭典。11:35 參拜，遇管制只看水天門，不等入館，接 12:20 人道。",
    "urls": [
     "https://shimonoseki-kgb.jp/spot/%E8%B5%A4%E9%96%93%E7%A5%9E%E5%AE%AE/",
     "https://akama-jingu.com/%E5%B9%B4%E9%96%93%E8%A1%8C%E4%BA%8B/",
     "https://yamaguchi-tourism.jp/spot/detail_10467.html",
     "https://akama-jingu.com/shrine-ritual/",
     "https://akama-jingu.com/2026/10/21/%E3%81%94%E6%A1%88%E5%86%85%E3%80%8C%E3%80%8E%E5%B9%B3%E5%AE%B6%E7%89%A9%E8%AA%9E%E3%80%8F%E3%82%92%E8%AA%AD%E3%82%80%E4%BC%9A%E3%80%8D%E4%BB%A4%E5%92%8C%EF%BC%99%E5%B9%B4%EF%BC%91%E6%9C%88%E4%BB%A5/",
     "https://akama-jingu.com/precinct-information/"
    ],
    "scope": "通常資訊"
   }
  ],
  "hours": "境內參拜自由，授與 09:00–17:00，寶物殿 09:00–16:30 無休。依現場管制。"
 },
 {
  "name": "門司港復古區",
  "name_ja": "門司港レトロ",
  "category": "景點",
  "city": "北九州",
  "area": "北九州市",
  "activities": [
   "大正時代洋館群",
   "跳ね橋（藍翼門司橋）",
   "關門海峽展望"
  ],
  "reason": "大正時代作為國際貿易港留下的洋館群，整區維持復古街景，可以看關門海峽對岸的下關。",
  "notes": "2/5 先逛洋館和商店，晚餐後 18:00 看港邊點燈。",
  "price": "免費（各館另計）",
  "duration": "2–3 小時",
  "coord_status": "google",
  "lat": 33.946204,
  "lng": 130.96301,
  "sources": [
   {
    "url": "https://www.mojiko.info/event/info/illuminationromansai/",
    "checked": "2026-12-16"
   }
  ],
  "review": [
   {
    "id": "R29",
    "visit": "2027-02-05五 14:05",
    "grade": "通",
    "checked": "2026-12-19",
    "evidence": "藍翼門司橋通常 14:00–14:20、15:00–15:20 升橋，天候可能取消。海峡プラザ的 Bana1 與門司港レトロ菓子館各列 10:00–20:00",
    "caution": "1/29 及當日查橋況與館休。14:05 先逛站側，14:20 聽指示再過橋，14:50 前回站側。延誤沿岸繞行，保留 15:05 三井俱樂部。",
    "urls": [
     "https://www.kitakyushu-futo.jp/business/nishikaigan",
     "https://www.kaikyo-plaza.com/floor-guide/bana1/",
     "https://www.kaikyo-plaza.com/floor-guide/mojikoretrokashikan/",
     "https://www.kaikyo-plaza.com/info/%E5%B9%B4%E6%9C%AB%E5%B9%B4%E5%A7%8B%E3%81%AE%E5%96%B6%E6%A5%AD%E6%99%82%E9%96%93%E3%81%AE%E3%81%94%E6%A1%88%E5%86%85/",
     "https://www.mojiko.info/news/info0003.html",
     "https://www.mojiko.info/",
     "https://www.kaikyo-plaza.com/facility/"
    ],
    "scope": "通常資訊"
   },
   {
    "id": "R32",
    "visit": "2027-02-05五 18:00",
    "grade": "公",
    "checked": "2026-12-19",
    "evidence": "浪漫灯彩2026/11/14–2027/5/23，2月18:00–原則24:00",
    "caution": "18:00看燈，18:20返站，非商店時段",
    "urls": [
     "https://www.mojiko.info/illumination/"
    ]
   }
  ],
  "hours": "街區各店不同，海峡プラザ零售通常 10:00–20:00，依各店公告。浪漫灯彩 2026/11/14–2027/5/23，2 月 18:00–原則 24:00。"
 },
 {
  "name": "門司港站",
  "name_ja": "門司港駅",
  "category": "景點",
  "city": "北九州",
  "area": "北九州市",
  "activities": [
   "1914 年新文藝復興樣式站舍（重要文化財）",
   "復原的大正時代候車室"
  ],
  "reason": "列為重要文化財的歷史車站，站前就是門司港復古區。",
  "notes": "下午看站房外觀與大鐘，晚間乘車再看月台。站前即復古區。",
  "price": "免費",
  "duration": "30 分",
  "coord_status": "overpass",
  "lat": 33.945132,
  "lng": 130.961474,
  "sources": [
   {
    "url": "https://www.jrkyushu.co.jp/company/mojiko_sta/hantai/aisatu/index.html",
    "checked": "2026-12-16"
   },
   {
    "url": "https://kunishitei.bunka.go.jp/heritage/detail/102/3789",
    "checked": "2026-12-16"
   },
   {
    "url": "https://www.jrkyushu.co.jp/railway/station/1191912_1601.html",
    "checked": "2026-12-19"
   }
  ],
  "verification": {
   "url": "https://www.jrkyushu.co.jp/railway/station/1191912_1601.html",
   "checked": "2026-12-19",
   "schedule_scope": "車站",
   "visits": [
    {
     "date": "2/5",
     "time": "13:45",
     "announced": "",
     "usual": "綠色窗口 07:30–19:00",
     "pending": "站前管制與晚間乘車月台"
    }
   ]
  },
  "hours": "綠色窗口 07:30–19:00，站房外觀無售票時段。"
 },
 {
  "name": "關門海峽人行海底隧道",
  "name_ja": "関門トンネル人道",
  "category": "景點",
  "city": "北九州",
  "area": "北九州市・門司",
  "activities": [
   "走路穿越海底到本州",
   "福岡縣／山口縣縣界標記",
   "兩端各有紀念章"
  ],
  "reason": "海面下 58 m 的人行隧道，全長 780 m、走完約 15 分——用走的從九州跨到本州，是門司港最特別也最便宜的體驗。全程平路（兩端有電梯）。",
  "notes": "⚠️ 一般 06:00–22:00，行人免費（自行車 ¥20）。冬季開放時段與電梯檢修請出發前自查。門司港側入口在和布刈公園附近，離門司港復古區約 2 km，要搭巴士或計程車。",
  "price": "免費",
  "duration": "40 分（單程走完再折返）",
  "coord_status": "nominatim",
  "lat": 33.963604,
  "lng": 130.958998,
  "review": [
   {
    "id": "R26",
    "visit": "2027-02-05五 12:20",
    "grade": "通",
    "checked": "2026-12-19",
    "evidence": "北九州官旅人道06:00–22:00無休",
    "caution": "12:20查工程及電梯，非車道時間",
    "urls": [
     "https://kitakyushucity.guide/spots/detail/b3c7c147-b002-4a98-90c7-a39b0eafa2e8"
    ]
   }
  ],
  "hours": "北九州官旅人道06:00–22:00無休。"
 },
 {
  "name": "關門海峽博物館",
  "name_ja": "関門海峡ミュージアム",
  "category": "景點",
  "city": "北九州",
  "area": "北九州市",
  "activities": [
   "海峽歷史立體劇場",
   "復原的大正街道「海峽復古通」",
   "展望台"
  ],
  "reason": "用大型展示講關門海峽的歷史，館內的復原街道是雨天最好的備案。",
  "ticket": "約 ¥500",
  "hours": "09:00–17:00",
  "duration": "1–1.5 小時",
  "coord_status": "nominatim",
  "lat": 33.943797,
  "lng": 130.956786
 },
 {
  "name": "COMICO ART MUSEUM YUFUIN",
  "name_ja": "COMICO ART MUSEUM YUFUIN",
  "category": "景點",
  "city": "大分",
  "area": "由布市",
  "activities": [
   "隈研吾設計",
   "村上隆・杉本博司作品",
   "完全預約制"
  ],
  "reason": "隈研吾設計的美術館，收藏村上隆、奈良美智等當代作品，建築本身就值得看。",
  "notes": "⚠️ 完全預約制（官網預約，線上訂便宜 ¥200），約 ¥2,000 起。休館日為「隔週水曜」且會臨時休館請出發前對官網預約日曆確認。由布院駅步行約 15 分。",
  "ticket": "約 ¥2,000 起",
  "duration": "1–1.5 小時",
  "coord_status": "approx",
  "lat": 33.266,
  "lng": 131.361,
  "hours": "09:30–17:00（最終入館 16:00）"
 },
 {
  "name": "九重「夢」大吊橋",
  "name_ja": "九重“夢”大吊橋",
  "category": "景點",
  "city": "大分",
  "area": "玖珠郡九重町",
  "ticket": "¥500",
  "duration": "1 小時",
  "reason": "日本最高的步行專用吊橋（高 173m、長 390m），走完約 30 分且全程平路、不用爬山。",
  "notes": "⚠️ 由布院搭巴士約 1 小時且班次極少、JR 不可達，實務上要包車或計程車。冬天橋面可能結冰封閉，出發前查官網。",
  "lat": 33.172776,
  "lng": 131.225559,
  "coord_status": "google"
 },
 {
  "name": "佛山寺",
  "name_ja": "仏山寺",
  "category": "景點",
  "city": "大分",
  "area": "由布市",
  "activities": [
   "茅草屋頂山門",
   "由布院最古寺院",
   "庭園"
  ],
  "reason": "由布院最古老的寺院，茅草屋頂的山門很有味道，就在金鱗湖往宇奈岐日女神社的路上。",
  "notes": "免費；境內為平地與短緩坡。",
  "price": "免費",
  "duration": "20 分",
  "coord_status": "google",
  "lat": 33.263572,
  "lng": 131.369711,
  "review": [
   {
    "id": "R4",
    "visit": "2027-02-02二 10:00",
    "grade": "通",
    "checked": "2026-12-19",
    "evidence": "川上1879，地方官旅08:00–17:00無休",
    "caution": "10:00境內參拜，堂內開放未核",
    "urls": [
     "https://yufuin.gr.jp/spot/spot-1273/"
    ]
   }
  ],
  "hours": "川上1879，地方官旅08:00–17:00無休。"
 },
 {
  "name": "別府マスジド",
  "name_zh": "別府清真寺（Masjid）",
  "name_ja": "別府マスジド",
  "category": "景點",
  "city": "大分",
  "area": "別府市",
  "halal": "礼拝所",
  "reason": "⚠️ 這是離湯布院最近的清真寺（由布院搭 JR 約 1 小時）。立命館亞洲太平洋大學（APU）在別府，所以別府的穆斯林設施反而比大分其他地方齊全。",
  "notes": "⚠️ 本趟不排別府，列在這裡是因為——湯布院本身沒有清真餐廳，最近的清真選項都在別府。",
  "area_center": "別府",
  "lat": 33.291617,
  "lng": 131.503035,
  "coord_status": "google"
 },
 {
  "name": "城島高原（塚原高原一帶）",
  "name_ja": "城島高原パーク",
  "category": "景點",
  "city": "大分",
  "area": "別府市・城島",
  "duration": "2–3 小時",
  "reason": "由布院北側的高原地帶，冬天看得到由布岳雪景；塚原高原就在同一片高原上。",
  "notes": "⚠️ 需要車（JR 到不了）。座標是城島高原パーク，塚原高原在其西側一帶。",
  "lat": 33.264487,
  "lng": 131.426856,
  "coord_status": "nominatim"
 },
 {
  "name": "宇奈岐日女神社",
  "name_ja": "宇奈岐日女神社",
  "category": "景點",
  "city": "大分",
  "area": "由布市",
  "activities": [
   "由布院的總鎮守",
   "杉木參道",
   "颱風倒木遺跡"
  ],
  "reason": "由布院盆地的總鎮守，杉木參道很安靜，是湯之坪人潮之外的另一個面向。",
  "notes": "由布院駅步行約 20 分（平路）；免費。",
  "price": "免費",
  "duration": "30 分",
  "lat": 33.256858,
  "lng": 131.365493,
  "coord_status": "nominatim",
  "review": [
   {
    "id": "R5",
    "visit": "2027-02-02二 10:35",
    "grade": "通",
    "checked": "2026-12-19",
    "evidence": "川上2220，官旅列無定休，境內參拜自由。社務與御朱印受理時間未證",
    "caution": "1/26 查神事。10:35 只參拜，御朱印不等，11:05 離開赴駅前午餐。",
    "urls": [
     "https://yufuin.gr.jp/spot/spot-1274/",
     "https://www.toretabi.jp/zipangclub/page/plan_1day2604_yufuin.html",
     "https://www.walkerplus.com/spot/ar1044s30711/data.html",
     "https://yufuin.gr.jp/feature/feature-6303/"
    ],
    "scope": "通常資訊"
   }
  ],
  "hours": "境內參拜自由，社務時段查不到，出發前自行確認。"
 },
 {
  "name": "日田 豆田町",
  "name_ja": "日田 豆田町",
  "category": "景點",
  "city": "大分",
  "area": "日田市",
  "activities": [
   "重要傳統建造物群保存地區",
   "江戶時代天領商家街",
   "日田天領水・清酒老鋪"
  ],
  "reason": "江戶幕府直轄「天領」的商人町，整區保留江戶到明治的町家建築，是九州保存最完整的老街之一。由布院搭 JR 久大本線約 1 小時，JR Pass 範圍內。",
  "notes": "JR 日田站步行約 12 分；全區平地。多數店 09:00–17:00，週三部分休。可順嚐日田燒麵（日田焼きそば）。",
  "price": "免費（各館另計）",
  "duration": "2.5–3 小時",
  "coord_status": "google",
  "lat": 33.327262,
  "lng": 130.936598
 },
 {
  "name": "由布岳展望（由布院盆地）",
  "name_ja": "由布岳 展望",
  "category": "景點",
  "city": "大分",
  "area": "由布市",
  "winter": true,
  "activities": [
   "由布岳雙峰",
   "冬季雪冠",
   "由布見通り正對山景"
  ],
  "reason": "由布院的背景山，海拔 1,583 公尺，冬天山頂會積雪。⚠️ 本趟不登山——只從由布見通り與盆地平地看與拍。",
  "notes": "登山口在正面登山口方向，來回 4 小時以上，完全不排。",
  "price": "免費",
  "duration": "20 分（純觀景）",
  "lat": 33.28589,
  "lng": 131.429406,
  "coord_status": "google"
 },
 {
  "name": "空想之森 アルテジオ",
  "name_zh": "空想之森 Artegio 美術館",
  "name_ja": "空想の森 アルテジオ",
  "category": "景點",
  "city": "大分",
  "area": "由布市",
  "activities": [
   "音樂主題美術館",
   "巧克力店 Theomurata",
   "山莊無量塔經營"
  ],
  "reason": "山莊無量塔經營的小美術館，主題是「音樂與美術」，同一區有巧克力專門店與咖啡。氣氛極安靜。",
  "notes": "官網列 10:00–16:30、週三休；由布院駅開車約 10 分（旅館多可安排接送），走路較遠。",
  "ticket": "約 ¥1,000",
  "hours": "美術館10:00–16:30週三休。",
  "duration": "1–1.5 小時",
  "coord_status": "google",
  "lat": 33.27573,
  "lng": 131.36847,
  "review": [
   {
    "id": "R8",
    "visit": "2027-02-02二 14:55",
    "grade": "通",
    "checked": "2026-12-19",
    "evidence": "美術館10:00–16:30週三休",
    "caution": "週二14:55入館，末入未知，勿套咖啡時間",
    "urls": [
     "https://sansou-murata.com/facilities/artegio/"
    ]
   }
  ]
 },
 {
  "name": "金鱗湖",
  "name_ja": "金鱗湖",
  "category": "景點",
  "city": "大分",
  "area": "由布市",
  "coord_status": "google",
  "winter": true,
  "activities": [
   "冬季晨霧",
   "湖畔散步",
   "下ん湯（湖畔共同浴場）"
  ],
  "reason": "由布院的象徵。湖底有溫泉湧出，冬天清晨水氣蒸騰起霧是最有名的畫面，也是住在當地才看得到的東西。",
  "notes": "由布院駅步行約 25 分（全程平路，沿湯之坪街道）。晨霧看天候。湖畔的「下ん湯」是 ¥300 的共同浴場（混浴，要有心理準備）。",
  "price": "免費",
  "duration": "40 分",
  "lat": 33.266664,
  "lng": 131.369027,
  "review": [
   {
    "id": "R2",
    "visit": "2027-02-01一 17:20",
    "grade": "通",
    "checked": "2026-12-19",
    "evidence": "川上1561-1，官旅列無定休，沿湖可自由散策。天文台平地估日落 17:46，山稜可能提早遮光",
    "caution": "1/31 及當晚看告示。17:20 只走開放湖岸，建議 17:35 折返，結冰、昏暗、風大或濃霧即撤，順便勘查明早步道。",
    "urls": [
     "https://yufuin.gr.jp/spot/spot-1268/",
     "https://www.toretabi.jp/zipangclub/page/plan_1day2604_yufuin.html",
     "https://eco.mtk.nao.ac.jp/cgi-bin/koyomi/koyomix.cgi",
     "https://www.city.yufu.oita.jp/kankou/kankou-2/kankou_cate1_1/kinrinko"
    ],
    "scope": "通常資訊"
   },
   {
    "id": "R3",
    "visit": "2027-02-02二 07:10",
    "grade": "通",
    "checked": "2026-12-19",
    "evidence": "官旅推薦冬晨散步，平地估日出 07:10，山稜影響採光，照明與晨霧不保證",
    "caution": "2/1 勘路，晨起再看能見度。規劃 07:10–07:40，只走乾燥步道，不上結冰棧橋。天暗就延後或放棄，保留 08:30 早餐。",
    "urls": [
     "https://yufuin.gr.jp/feature/feature-1981/",
     "https://yufuin.gr.jp/spot/spot-1268/",
     "https://www.toretabi.jp/zipangclub/page/plan_1day2604_yufuin.html",
     "https://eco.mtk.nao.ac.jp/cgi-bin/koyomi/koyomix.cgi",
     "https://www.city.yufu.oita.jp/kankou/kankou-2/kankou_cate1_1/kinrinko"
    ],
    "scope": "通常資訊"
   }
  ],
  "hours": "戶外自由散步，無公告開閉時刻，依現場管制。"
 },
 {
  "name": "天安河原",
  "verification": {
   "url": "https://takachiho-kanko.info/news/248/",
   "checked": "2026-12-19",
   "schedule_scope": "步道參拜",
   "visits": [
    {
     "date": "2/6",
     "time": "隨團",
     "announced": "步道臨時修復",
     "usual": "天明步行，單程約 10 分",
     "pending": "當日封閉與路況"
    }
   ]
  },
  "name_ja": "天安河原",
  "category": "景點",
  "city": "宮崎",
  "area": "高千穗町・岩戶",
  "activities": [
   "天岩戶神社西本宮旁河原",
   "洞窟與石堆景觀"
  ],
  "reason": "Klook 119927 團內天安河原停留約 1 小時。",
  "notes": "西本宮步行單程約 10 分，限天明。步道臨時修復，濕滑或封閉就不下切。依最終憑證及導遊安排。",
  "duration": "依團體行程",
  "coord_status": "nominatim",
  "lat": 32.7378698,
  "lng": 131.3532338,
  "hours": "天明且步道開放時參拜，依現場管制。",
  "sources": [
   {
    "url": "https://takachiho-kanko.info/news/248/",
    "checked": "2026-12-19"
   },
   {
    "url": "https://takachiho-kanko.info/sightseeing/27/",
    "checked": "2026-12-19"
   },
   {
    "url": "https://www.klook.com/zh-TW/activity/119927-kyushu-one-day-tour-with-chinese-english-speaking-guide/",
    "checked": "2026-12-19"
   }
  ]
 },
 {
  "name": "高千穗小火車",
  "name_ja": "高千穂あまてらす鉄道",
  "city": "宮崎",
  "category": "景點",
  "area": "高千穗町",
  "activities": [
   "グランド・スーパーカート"
  ],
  "reason": "由舊高千穗站出發的觀光小火車。",
  "address": "宮崎県西臼杵郡高千穂町三田井1425-1",
  "hours": "2026/12/14–2027/2/28 冬季一般日 09:30 開園，首班 10:20、末班 15:40。每月第三個週四保養。2/6 週六不逢例休，當天運行及餘票出發前自行確認。",
  "lat": 32.714675,
  "lng": 131.306904,
  "coord_status": "manual",
  "verification": {
   "url": "https://amaterasu-railway.jp/",
   "checked": "2026-12-19",
   "schedule_scope": "冬季班表",
   "visits": [
    {
     "date": "2/6",
     "time": "隨團",
     "announced": "2026/12/14–2027/2/28 冬季班表",
     "usual": "冬季 09:30 開園起售當天各班票，首班 10:20、末班 15:40。週六無團體保位。",
     "pending": "天候、導遊安排與餘票"
    }
   ]
  },
  "sources": [
   {
    "url": "https://amaterasu-railway.jp/",
    "checked": "2026-12-19"
   },
   {
    "url": "https://amaterasu-railway.jp/attraction",
    "checked": "2026-12-19"
   },
   {
    "url": "https://www.klook.com/zh-TW/activity/119927-kyushu-one-day-tour-with-chinese-english-speaking-guide/",
    "checked": "2026-12-19"
   }
  ],
  "notes": "成人乘車 ¥2,300。Klook 119927 獨享方案不含小火車，另付。冬季 09:30 開園起售當天各班票，首班 10:20、末班 15:40。週六無團體保位。"
 },
 {
  "name": "高千穗峽",
  "verification": {
   "url": "https://takachiho-kanko.info/boat/detail.php",
   "checked": "2026-12-19",
   "schedule_scope": "戶外與船班",
   "visits": [
    {
     "date": "2/6",
     "time": "隨團",
     "announced": "",
     "usual": "遊船通常 08:30–17:00，最終受理 16:30，可能提前截止。",
     "pending": "週六出團、保船、水位、步道冰封"
    }
   ]
  },
  "name_ja": "高千穂峡",
  "category": "景點",
  "city": "宮崎",
  "area": "高千穗町",
  "activities": [
   "真名井瀑布",
   "峽谷景觀"
  ],
  "reason": "Klook 119927 的獨享遊船方案可從水面看高千穗峽。",
  "notes": "獨享方案未證實保船，查看水位、停航與退費規則。",
  "duration": "依團體行程",
  "coord_status": "nominatim",
  "lat": 32.7017851,
  "lng": 131.300939,
  "hours": "遊船通常 08:30–17:00，最終受理 16:30，可能提前截止。步道另看結冰管制。",
  "sources": [
   {
    "url": "https://takachiho-kanko.info/boat/detail.php",
    "checked": "2026-12-19"
   },
   {
    "url": "https://www.klook.com/zh-TW/activity/119927-kyushu-one-day-tour-with-chinese-english-speaking-guide/",
    "checked": "2026-12-19"
   }
  ]
 },
 {
  "name": "くまモンスクエア（熊本熊部長辦公室）",
  "name_zh": "熊本熊廣場（熊本熊部長辦公室）",
  "name_ja": "くまモンスクエア",
  "category": "景點",
  "city": "熊本",
  "area": "熊本市・上通",
  "activities": [
   "熊本熊登場表演",
   "限定周邊",
   "拍照"
  ],
  "reason": "熊本熊的「部長辦公室」，一天數場登場表演，是上下通商店街逛街時零繞路的一站。鶴屋百貨東館 1F。",
  "notes": "⚠️ 表演時刻表每月不同、且熊本熊常出差不在——出發前一定要上 kumamon-sq.jp 查當日場次。週六場次通常較多。免費入場。",
  "price": "免費",
  "duration": "40 分",
  "coord_status": "nominatim",
  "lat": 32.801851,
  "lng": 130.71244
 },
 {
  "name": "熊本城",
  "name_ja": "熊本城",
  "category": "景點",
  "city": "熊本",
  "area": "熊本市",
  "activities": [
   "天守閣（已復原，有電梯）",
   "特別見學通路",
   "宇土櫓"
  ],
  "reason": "日本三名城之一，2016 年地震後天守閣已完成復原並重新開放，內部有電梯不用爬樓梯。",
  "notes": "部分區域仍在修復中，以特別見學通路（空中步道）參觀；約 ¥800。",
  "ticket": "約 ¥800",
  "hours": "09:00–17:00",
  "duration": "2 小時",
  "coord_status": "google",
  "lat": 32.806186,
  "lng": 130.705833
 },
 {
  "name": "草千里ヶ浜（阿蘇）",
  "name_zh": "草千里之濱（阿蘇）",
  "name_ja": "草千里ヶ浜",
  "category": "景點",
  "city": "熊本",
  "area": "阿蘇郡南阿蘇村",
  "duration": "1 小時",
  "reason": "阿蘇火山口下的高原草原，是阿蘇最具代表性的風景。",
  "notes": "⚠️ 本次未排：2 月可能積雪、需要爬升，且火口常因火山氣體管制封閉。要去得包車或參加巴士團。",
  "lat": 32.881466,
  "lng": 131.053547,
  "coord_status": "nominatim"
 },
 {
  "name": "阿蘇山火口",
  "name_ja": "阿蘇山",
  "category": "景點",
  "city": "熊本",
  "area": "阿蘇郡南阿蘇村",
  "reason": "世界最大級的火山口地形，可近距離看中岳火口。",
  "notes": "⚠️ 火山氣體濃度與警戒等級隨時管制入場，冬天又常積雪——本次沒排就是因為這個不確定性。",
  "lat": 32.882702,
  "lng": 131.09474,
  "coord_status": "nominatim"
 },
 {
  "name": "ACROS 福岡 禮拜室",
  "name_ja": "福岡県国際交流センター 礼拝スペース 3F アクロス福岡",
  "category": "景點",
  "city": "福岡",
  "area": "中央區・天神",
  "halal": "礼拝所",
  "reason": "天神中央公園旁的 ACROS 福岡 3 樓，福岡縣國際交流中心設有開放給所有訪客的禮拜空間——天神逛街時最方便的一處。",
  "notes": "⚠️ 開放時間依中心營業時間。",
  "area_center": "天神",
  "lat": 33.591488,
  "lng": 130.402445,
  "coord_status": "nominatim"
 },
 {
  "name": "teamLab Forest 福岡",
  "name_ja": "チームラボフォレスト 福岡",
  "category": "景點",
  "city": "福岡",
  "area": "中央區・地行濱",
  "activities": [
   "互動數位藝術",
   "捕捉與收集森林",
   "運動森林"
  ],
  "reason": "位於 BOSS E・ZO FUKUOKA 5F，從 7F 三麗鷗移動時預留報到時間。",
  "notes": "5F 一般票待購。從 7F 預留 15 分鐘下樓報到，依票面入場。",
  "duration": "45 分",
  "coord_status": "nominatim",
  "lat": 33.595037,
  "lng": 130.363773,
  "hours": "2/10 官票 12:00–13:00 入場窗，12:30 目標，依票面入場。",
  "sources": [
   {
    "url": "https://e-zofukuoka.com/schedule/",
    "checked": "2026-12-18"
   },
   {
    "url": "https://e-zofukuoka.com/teamlabforest/",
    "checked": "2026-12-18"
   }
  ],
  "review": [
   {
    "id": "R52",
    "visit": "2027-02-10三 12:30",
    "grade": "票",
    "checked": "2026-12-19",
    "evidence": "BOSS E・ZO 5F，官票一般票選 2/10 列 11 時起逐小時入場，尾窗 18:00–18:30。營業表僅至 1/31，場內可等候，購後原則不改退",
    "caution": "2/1 及當天核票。選 12:00–13:00 入場窗，待購，12:30 是目標，非獨立場次，13:00 不清場。缺票先縮短 7F 改選 11:00–12:00，僅剩 13:00–14:00 就縮短參觀或調整 14:15 午餐。",
    "urls": [
     "https://ticket.e-zofukuoka.com/#/",
     "https://e-zofukuoka.com/teamlabforest/",
     "https://e-zofukuoka.com/schedule/"
    ],
    "scope": "官票區間"
   }
  ]
 },
 {
  "name": "マリンワールド海の中道",
  "name_zh": "海洋世界 海之中道水族館",
  "name_ja": "マリンワールド海の中道",
  "category": "景點",
  "city": "福岡",
  "area": "東區・海之中道",
  "activities": [
   "九州近海主題水族館",
   "海豚與海獅表演",
   "全景大水槽"
  ],
  "reason": "以九州海域為主題的水族館，風浪大時以室內展為主。",
  "notes": "2027/1/18–21 休館。1/12–4/9 海豚與海獅秀停演。",
  "price": "約 ¥2,500",
  "duration": "2.5 小時",
  "coord_status": "nominatim",
  "lat": 33.661407,
  "lng": 130.36335,
  "hours": "12–2 月 10:00–17:00，16:00 停止入館",
  "sources": [
   {
    "url": "https://marine-world.jp/news/post-8915/",
    "checked": "2026-12-18"
   },
   {
    "url": "https://marine-world.jp/general-guide/hours/",
    "checked": "2026-12-16"
   }
  ]
 },
 {
  "name": "ヤシの木ブランコ",
  "name_zh": "椰子樹鞦韆",
  "name_ja": "ヤシの木ブランコ",
  "category": "景點",
  "city": "福岡",
  "area": "西區・小田",
  "activities": [
   "椰子樹鞦韆",
   "天空鈴鐺之梯",
   "沙灘打卡"
  ],
  "reason": "ざうお本店前沙灘上的椰子樹鞦韆與天空之梯，糸島最紅的打卡點之一。",
  "notes": "座標是沙灘上的「ざうお BBQ ガーデン」——鞦韆就在這片海灘上。行政區屬福岡市西區小田（糸島海線的起點），不是糸島市。假日排隊拍照；冬天海風很大，注意保暖。",
  "duration": "20–30 分",
  "coord_status": "google",
  "lat": 33.629023,
  "lng": 130.226851,
  "source": "PTT Street_Style 板推薦整理",
  "address": "福岡県福岡市西区小田79-6",
  "hours": "週一–週日 11:00–21:00"
 },
 {
  "name": "丸田池公園",
  "name_ja": "丸田池公園",
  "category": "景點",
  "city": "福岡",
  "area": "糸島市・前原西",
  "activities": [
   "親水綠地",
   "筑前前原站旁"
  ],
  "reason": "筑前前原站旁的親水公園，逛完前原商店街散步用。",
  "duration": "20–30 分",
  "coord_status": "google",
  "lat": 33.559056,
  "lng": 130.195612,
  "source": "PTT Street_Style 板推薦整理",
  "address": "福岡県糸島市前原西1-4-4",
  "hours": "週一–週日 24 小時"
 },
 {
  "name": "久保田クリニック",
  "name_zh": "久保田診所（電影場景）",
  "name_ja": "久保田クリニック",
  "category": "景點",
  "city": "福岡",
  "area": "西區・小田",
  "activities": [
   "葉祥榮設計",
   "現代建築巡禮"
  ],
  "reason": "建築家葉祥榮設計的診所，建築迷的巡禮點。",
  "notes": "⚠️ 是營業中的診所，不是觀光設施——只在外面看，不要進去也不要影響病患。",
  "duration": "15 分",
  "coord_status": "google",
  "lat": 33.63122,
  "lng": 130.224309,
  "source": "PTT Street_Style 板推薦整理",
  "address": "福岡県福岡市西区小田51-1 久保田クリニック"
 },
 {
  "name": "九州國立博物館",
  "name_ja": "九州国立博物館",
  "category": "景點",
  "city": "福岡",
  "area": "太宰府市",
  "activities": [
   "亞洲交流史常設展",
   "文化交流展示室"
  ],
  "reason": "日本第四座國立博物館，主題是日本與亞洲的交流史。與天滿宮之間有電扶梯隧道連通，不用爬坡。",
  "notes": "週一休館（遇假日順延）；常設展約 ¥700。",
  "hours": "週日09:30–17:00末入16:30，週一休遇假順延，年末另休。",
  "ticket": "常設展 ¥700",
  "duration": "1.5–2 小時",
  "coord_status": "nominatim",
  "lat": 33.518219,
  "lng": 130.538463,
  "review": [
   {
    "id": "R39",
    "visit": "2027-02-07日 12:45",
    "grade": "通",
    "checked": "2026-12-19",
    "evidence": "週日09:30–17:00末入16:30，週一休遇假順延，年末另休",
    "caution": "12:45可排，不套週六夜開，展期與臨休另核",
    "urls": [
     "https://www.kyuhaku.jp/visit/visit_top.html"
    ]
   }
  ]
 },
 {
  "name": "住吉神社",
  "name_ja": "住吉神社 福岡",
  "category": "景點",
  "city": "福岡",
  "area": "博多區",
  "activities": [
   "日本三大住吉之一",
   "現存最古的住吉造本殿（重要文化財）",
   "古代力士像"
  ],
  "reason": "全國 2,000 多座住吉神社的最初起源，本殿是現存最古的住吉造。就在博多站步行圈內，是一個很安靜的空檔選項。",
  "notes": "博多站步行約 12 分；免費。",
  "price": "免費",
  "duration": "30 分",
  "lat": 33.585754,
  "lng": 130.413435,
  "coord_status": "nominatim"
 },
 {
  "name": "北原白秋生家・記念館",
  "name_zh": "北原白秋故居・紀念館",
  "name_ja": "北原白秋生家・記念館",
  "category": "景點",
  "city": "福岡",
  "area": "柳川市・沖端町",
  "reason": "詩人北原白秋的出生地，沖端老街上的史跡，保留了明治期釀造商家的建築。",
  "notes": "沖端老街步行範圍內，距御花約 370 m。",
  "hours": "09:00–17:00",
  "duration": "30–40 分",
  "lat": 33.158998,
  "lng": 130.394237,
  "coord_status": "google"
 },
 {
  "name": "南藏院（釋迦涅槃像）",
  "name_ja": "南蔵院",
  "category": "景點",
  "city": "福岡",
  "area": "糟屋郡篠栗町",
  "activities": [
   "全長 41m 青銅臥佛（世界最大級）",
   "七福神トンネル",
   "不動明王"
  ],
  "reason": "世界最大級的青銅釋迦涅槃像，全長 41 公尺、比自由女神還長。JR 城戶南藏院前站下車就到。",
  "notes": "博多搭 JR 篠栗線約 25 分，車站步行 3 分——JR Pass 範圍內，是很容易加進來的半日行程。免費，境內有緩坡但無登山。",
  "price": "免費",
  "hours": "07:00–16:30",
  "duration": "1–1.5 小時",
  "lat": 33.619838,
  "lng": 130.572978,
  "coord_status": "google"
 },
 {
  "name": "大濠公園",
  "name_ja": "大濠公園",
  "category": "景點",
  "city": "福岡",
  "area": "中央區",
  "activities": [
   "環湖步道 2km 平路",
   "日本庭園",
   "湖畔星巴克"
  ],
  "reason": "福岡城外濠改成的市民公園，與福岡城跡相連，平地散步看水鳥。",
  "notes": "14:10 到大濠公園站，3 號出口沿郵局西側往南走約 7 分。圖釘與導航是湖畔東北側步行估點，非車站出口、官方門址、園區中心、車道或日本庭園。5 號出口直往舞鶴公園。",
  "price": "免費（日本庭園 ¥250）",
  "duration": "1 小時",
  "coord_status": "estimated",
  "lat": 33.5892,
  "lng": 130.37742,
  "sources": [
   {
    "url": "https://ohoriteien.jp/",
    "checked": "2026-12-16"
   },
   {
    "url": "https://subway.city.fukuoka.lg.jp/eki/stations/oohori_sisetu.php",
    "checked": "2026-12-19"
   },
   {
    "url": "https://maps.gsi.go.jp/#18/33.58920/130.37742/",
    "checked": "2026-12-19"
   },
   {
    "url": "https://www.ohorikouen.jp/map/",
    "checked": "2026-12-19"
   },
   {
    "url": "https://www.ohorikouen.jp/access/",
    "checked": "2026-12-19"
   }
  ],
  "google_maps_uri": "https://www.google.com/maps/dir/?api=1&destination=33.58920,130.37742&travelmode=walking",
  "walking_target": {
   "role": "湖畔東北側步行估點",
   "checked": "2026-12-19",
   "url": "https://maps.gsi.go.jp/#18/33.58920/130.37742/",
   "park_reference": [
    33.589824,
    130.375132
   ]
  },
  "review": [
   {
    "id": "R71",
    "visit": "2027-02-12五 14:10",
    "grade": "通",
    "checked": "2026-12-19",
    "evidence": "管理圖列環池約 2 公里，池側 3 米步道與慢跑、自行車道分開。旅行社列常時開放，管理方未證全園全天或當日施工",
    "caution": "2/5 查公告，現場看圍欄。14:10 到站，只走東岸池側磚道短段，不繞整圈。14:40–14:50 往三之丸，施工就走外圍。",
    "urls": [
     "https://www.ohorikouen.jp/map/",
     "https://www.ohorikouen.jp/news/",
     "https://www.ohorikouen.jp/about/",
     "https://tobutoptours.jp/column/kyushu/fukuoka007/",
     "https://www.pref.fukuoka.lg.jp/somu/kenkouhou/17-8gatsu/2419_1.pdf#page=29",
     "https://www.ohorikouen.jp/",
     "https://www.crossroadfukuoka.jp/spot/12492"
    ],
    "scope": "通常資訊"
   }
  ],
  "hours": "戶外步道通常開放，依現場管制。冬燈 18:00–22:00 僅為點燈時間。"
 },
 {
  "name": "太宰府天滿宮",
  "name_ja": "太宰府天満宮",
  "category": "景點",
  "city": "福岡",
  "area": "太宰府市",
  "winter": true,
  "activities": [
   "約 200 種 6000 株梅花",
   "御神木 飛梅",
   "樓門與本殿"
  ],
  "reason": "學問之神菅原道真的總本宮，也是九州最有名的賞梅地；境內梅花 1 月下旬開、2 月中旬見頃。",
  "notes": "2/7 參拜本殿，梅花依當週花況。參道甜點擇一，保留九博時間。",
  "hours": "冬季06:30–18:30，2026/9/19本殿正面恢復參拜。",
  "price": "免費",
  "duration": "1.5 小時",
  "coord_status": "google",
  "lat": 33.52137,
  "lng": 130.534824,
  "sources": [
   {
    "url": "https://www.dazaifutenmangu.or.jp/access",
    "checked": "2026-12-16"
   },
   {
    "url": "https://www.dazaifutenmangu.or.jp/archives/1980",
    "checked": "2026-12-16"
   }
  ],
  "review": [
   {
    "id": "R36",
    "visit": "2027-02-07日 09:40",
    "grade": "通",
    "checked": "2026-12-19",
    "evidence": "冬季06:30–18:30，2026/9/19本殿正面恢復參拜",
    "caution": "09:40可排，祭典管制、花況當週核",
    "urls": [
     "https://www.dazaifutenmangu.or.jp/",
     "https://www.dazaifutenmangu.or.jp/archives/1980"
    ]
   }
  ]
 },
 {
  "name": "寶滿宮 竈門神社",
  "name_ja": "宝満宮竈門神社",
  "category": "景點",
  "city": "福岡",
  "area": "太宰府市",
  "activities": [
   "結緣神社",
   "設計事務所改建的現代授所",
   "四季景觀"
  ],
  "reason": "太宰府近郊的結緣神社，因名字聯想而爆紅；下宮在平地即可參拜。",
  "notes": "上宮在寶滿山頂需登山 2 小時——本趟只到下宮，不上山。天滿宮搭巴士約 10 分。",
  "price": "免費",
  "duration": "40 分",
  "coord_status": "google",
  "lat": 33.528838,
  "lng": 130.552531
 },
 {
  "name": "御花（立花氏庭園）",
  "name_ja": "柳川藩主立花邸 御花",
  "category": "景點",
  "city": "福岡",
  "area": "柳川市",
  "activities": [
   "松濤園（國家名勝）",
   "西洋館",
   "鰻魚料理與住宿"
  ],
  "reason": "柳川藩主立花家的宅邸，松濤園是國家指定名勝，館內可吃鰻魚蒸籠飯。",
  "hours": "御花庭園見學10–16，按月休，史料館可換展，大廣間可能包場。",
  "ticket": "約 ¥1,000",
  "duration": "1–1.5 小時",
  "coord_status": "google",
  "lat": 33.158256,
  "lng": 130.398272,
  "tabelog": "3.42",
  "tabelog_area": "柳川・大川周辺",
  "tabelog_rank": 8,
  "review": [
   {
    "id": "R61",
    "visit": "2027-02-11四祝 14:10",
    "grade": "通",
    "checked": "2026-12-19",
    "evidence": "御花庭園見學10–16，按月休，史料館可換展，大廣間可能包場",
    "caution": "2/11館別末入待核，14:10抵達時間短，14:45候車優先",
    "urls": [
     "https://ohana.co.jp/about/visit/"
    ]
   }
  ]
 },
 {
  "name": "東長寺",
  "name_ja": "東長寺",
  "category": "景點",
  "city": "福岡",
  "area": "博多區",
  "activities": [
   "福岡大佛（日本最大木造坐佛）",
   "五重塔",
   "地獄極樂巡禮"
  ],
  "reason": "空海在日本開創的第一座密教寺院，木造大佛高 10.8 公尺，在櫛田神社步行圈內。",
  "notes": "16:00 撒豆僅觀禮，依現場管制。大佛殿內禁止攝影。",
  "hours": "令和9年2/3大祭第7回16:00。通常09:00–17:00大佛殿至16:45。",
  "price": "免費（大佛拜觀 ¥50）",
  "duration": "30–40 分",
  "coord_status": "overpass",
  "lat": 33.595169,
  "lng": 130.413907,
  "sources": [
   {
    "url": "https://www.tochoji.net/",
    "checked": "2026-12-18"
   }
  ],
  "review": [
   {
    "id": "R11",
    "visit": "2027-02-03三 15:40",
    "grade": "公",
    "checked": "2026-12-19",
    "evidence": "令和9年2/3大祭第7回16:00。通常09:00–17:00大佛殿至16:45",
    "caution": "15:40觀禮視管制，台上名額非觀禮保證",
    "urls": [
     "https://www.tochoji.net/",
     "https://www.crossroadfukuoka.jp/spot/12556"
    ]
   }
  ]
 },
 {
  "name": "柳川川下り 松月乘船場",
  "name_zh": "柳川遊船 松月乘船場",
  "name_ja": "柳川川下り 松月乗船場",
  "category": "景點",
  "city": "福岡",
  "area": "柳川市",
  "winter": true,
  "activities": [
   "こたつ舟（冬季限定暖桌遊船）",
   "船夫民謠",
   "水鄉城下町水路"
  ],
  "reason": "「水鄉柳川」的招牌行程。11 月下旬至 2 月下旬的こたつ舟在船上放暖桌，蓋著棉被遊河是只有冬天才有的體驗。",
  "notes": "與水郷柳川観光的乘船場不同，請依預約憑證前往。",
  "price": "約 ¥1,900",
  "hours": "08:00–10:30／15:30–19:30",
  "duration": "70 分",
  "coord_status": "google",
  "lat": 33.167152,
  "lng": 130.415402,
  "sources": [
   {
    "url": "https://kawakudari.com/couese",
    "checked": "2026-12-16"
   }
  ]
 },
 {
  "name": "櫻井二見浦",
  "name_ja": "桜井二見ヶ浦",
  "category": "景點",
  "city": "福岡",
  "area": "糸島市",
  "activities": [
   "海中白鳥居與夫婦岩",
   "日本の夕陽百選"
  ],
  "reason": "糸島海岸線的地標，白色鳥居立在海中，是糸島最出名的拍照點。",
  "notes": "無鐵路直達，需自駕或計程車；冬天海風極強。",
  "price": "免費",
  "duration": "30 分",
  "coord_status": "google",
  "lat": 33.640495,
  "lng": 130.19648
 },
 {
  "name": "櫻井神社（糸島）",
  "name_ja": "櫻井神社",
  "category": "景點",
  "city": "福岡",
  "area": "糸島市・志摩櫻井",
  "activities": [
   "古木參天",
   "與二見浦同線"
  ],
  "reason": "歷史悠久、古木參天的神社；桜井二見ヶ浦 夫婦岩是它的社外攝社，兩者本來是一組。",
  "notes": "與已在清單裡的「櫻井二見浦」一起排最順。",
  "duration": "30 分",
  "coord_status": "google",
  "lat": 33.628159,
  "lng": 130.191942,
  "source": "PTT Street_Style 板推薦整理",
  "address": "福岡県糸島市志摩桜井4227",
  "hours": "週一–週日 24 小時"
 },
 {
  "name": "水郷柳川観光",
  "name_ja": "水郷柳川観光",
  "category": "景點",
  "city": "福岡",
  "area": "柳川市",
  "winter": true,
  "activities": [
   "こたつ舟（冬季限定暖桌遊船）",
   "船夫民謠",
   "水鄉城下町水路"
  ],
  "reason": "暖桌船備有棉被和暖桌，沿柳川水道往御花方向欣賞水鄉街景。",
  "notes": "2/11 單程船待訂，目標 10:30 在下百町報到，確認航向御花。受理後 30 分內發船，航程約 60 分。回程接駁 11:30–15:00，先確認候車處。2027 水郷柳川観光的水落日期官方未定。",
  "price": "成人單程 ¥2,000",
  "hours": "水郷柳川観光下百町往御花受理09:10–15:30全年，30分內發約60分，12–2月暖桌雨天另核，回程接駁11:30–15:00約20–30分一班。",
  "duration": "90 分鐘（含候船）",
  "coord_status": "google",
  "lat": 33.166724,
  "lng": 130.416811,
  "sources": [
   {
    "url": "https://www.city.yanagawa.fukuoka.jp/kanko/meisho/2144.html",
    "checked": "2026-12-18"
   },
   {
    "url": "https://kawakudari.com/reserve?aid=24612&ymd=1802304000",
    "checked": "2026-12-16"
   },
   {
    "url": "https://kawakudari.com/couese",
    "checked": "2026-12-16"
   },
   {
    "url": "https://kawakudari.com/couese",
    "checked": "2026-12-16"
   }
  ],
  "review": [
   {
    "id": "R57",
    "visit": "2027-02-11四祝 10:30",
    "grade": "通",
    "checked": "2026-12-19",
    "evidence": "水郷柳川観光下百町往御花受理09:10–15:30全年，30分內發約60分，12–2月暖桌雨天另核，回程接駁11:30–15:00約20–30分一班",
    "caution": "2/11祝10:30報到或至12時才下船，先取號。另業者公告2/17 至 2/26水落，本社頁仍2026，先核航線回車，非保班",
    "urls": [
     "https://kawakudari.com/couese",
     "https://kawakudari.com/wp/wp-content/uploads/2023/09/0ef152d0ee50c03a68cd631ff8138c07.pdf#page=1",
     "https://www.yanagawakk.co.jp/topics/topics.php?is_top=&tid=39"
    ]
   }
  ]
 },
 {
  "name": "沖端老街",
  "name_ja": "沖端町",
  "category": "景點",
  "city": "福岡",
  "area": "柳川市・沖端町",
  "activities": [
   "白牆倉庫與水路町並み",
   "鰻魚老舖與土產店",
   "北原白秋生家"
  ],
  "reason": "柳川川下り的下船處一帶，江戶以來的水鄉聚落，白牆倉庫與水路夾道，御花與若松屋都在這條街上。",
  "notes": "2/11 雛祭首日，沿水岸走 20 分，擁擠就直去御花。水上遊行 3/22。",
  "duration": "30–45 分",
  "lat": 33.158134,
  "lng": 130.396542,
  "coord_status": "google",
  "verification": {
   "url": "https://www.yanagawa-net.com/news_event_list/6706/",
   "checked": "2026-12-19",
   "schedule_scope": "街區",
   "visits": [
    {
     "date": "2/11",
     "time": "13:45",
     "announced": "雛祭首日，水上遊行 3/22",
     "usual": "街區無統一營業時間",
     "pending": "人潮、個店與通行"
    }
   ]
  },
  "hours": "街區無統一時段，個店另查。",
  "sources": [
   {
    "url": "https://www.yanagawa-net.com/news_event_list/6706/",
    "checked": "2026-12-19"
   },
   {
    "url": "https://www.yanagawa-net.com/spots/2164/",
    "checked": "2026-12-19"
   }
  ]
 },
 {
  "name": "海之中道海濱公園",
  "name_ja": "海の中道海浜公園",
  "category": "景點",
  "city": "福岡",
  "area": "東區",
  "winter": true,
  "activities": [
   "2 月水仙",
   "梅園",
   "動物之森"
  ],
  "reason": "2 月開水仙與梅花的大型海濱公園，JR 香椎線可達，適合當備選的戶外行程。",
  "notes": "1 月第四個週二至 3 月第三個週二期間逢週二休園，遇假日順延至下一平日。強風時略過。",
  "ticket": "約 ¥450",
  "hours": "11–2 月 09:30–17:00，16:00 停止入園",
  "duration": "2–3 小時",
  "coord_status": "google",
  "lat": 33.664279,
  "lng": 130.3616,
  "sources": [
   {
    "url": "https://uminaka-park.jp/guide/open-hour/",
    "checked": "2026-12-16"
   }
  ]
 },
 {
  "name": "相島",
  "verification": {
   "url": "https://www.town.shingu.fukuoka.jp/kurashi/doro_kotsuu/2/2/3257.html",
   "checked": "2026-12-19",
   "schedule_scope": "離島",
   "visits": [
    {
     "date": "2/8",
     "time": "09:37",
     "announced": "",
     "usual": "冬季 09:20 新宮港 → 09:37 相島，13:50 相島 → 14:07 新宮港，末班 17:00。",
     "pending": "往返運航、海況及各店營業"
    }
   ]
  },
  "name_ja": "相島",
  "category": "景點",
  "city": "福岡",
  "area": "新宮町",
  "winter": true,
  "activities": [
   "港區貓咪",
   "若宮神社",
   "海岸步行",
   "積石塚群"
  ],
  "reason": "福岡近郊貓之島；採 09:20 去、13:50 回的保守冬季方案，保留下午博多行程。",
  "notes": "週一餐飲可能臨時休店，需自備無豬肉午餐與飲水；冬季風浪可能停航，不等 17:00 末班。新宮町即時頁若受限，向船方確認。往返未明就不上島，改去海之中道。",
  "duration": "4 小時",
  "coord_status": "nominatim",
  "lat": 33.7610167,
  "lng": 130.3682003,
  "price": "渡輪成人單程 ¥480",
  "sources": [
   {
    "url": "https://www.town.shingu.fukuoka.jp/kurashi/doro_kotsuu/2/2/3257.html",
    "checked": "2026-12-19"
   },
   {
    "url": "https://www.town.shingu.fukuoka.jp/soshiki/sangyo_shinko/8/1/2/2_1/5961.html",
    "checked": "2026-12-16"
   },
   {
    "url": "https://www.town.shingu.fukuoka.jp/kurashi/doro_kotsuu/2/2/3163.html",
    "checked": "2026-12-16"
   },
   {
    "url": "https://www.town.shingu.fukuoka.jp/kurashi/doro_kotsuu/2/2/9135.html",
    "checked": "2026-12-19"
   }
  ],
  "hours": "島上無統一店休。冬季 09:20 新宮港 → 09:37 相島，13:50 相島 → 14:07 新宮港，末班 17:00。"
 },
 {
  "name": "福岡マスジド（福岡清真寺）",
  "name_zh": "福岡清真寺（Masjid）",
  "name_ja": "福岡マスジド",
  "category": "景點",
  "city": "福岡",
  "area": "東區・箱崎",
  "halal": "礼拝所",
  "reason": "福岡的清真寺，九州最主要的禮拜設施之一，附近有清真食材店。",
  "notes": "⚠️ 參觀請遵守服裝規定與禮拜時間；非穆斯林入內前先詢問。",
  "area_center": "博多",
  "lat": 33.619986,
  "lng": 130.4271,
  "coord_status": "google"
 },
 {
  "name": "福岡城跡・舞鶴公園",
  "name_zh": "福岡城跡・舞鶴公園",
  "name_ja": "福岡城跡",
  "category": "景點",
  "city": "福岡",
  "area": "中央區",
  "winter": true,
  "activities": [
   "三之丸連通路",
   "開放石垣",
   "梅園看花況"
  ],
  "reason": "黑田長政的城跡，沿三之丸散步，梅園花期看天候。",
  "notes": "只走開放園路，廣場活動管制不代表全園封閉。",
  "price": "免費",
  "duration": "1–1.5 小時",
  "coord_status": "manual",
  "lat": 33.584599,
  "lng": 130.382678,
  "review": [
   {
    "id": "R72",
    "visit": "2027-02-12五 15:00",
    "grade": "公",
    "checked": "2026-12-19",
    "evidence": "休館公告涵蓋 2/12，鴻臚館跡展示館自 2026/10/1 至 2027/3 下旬預定休館。廣場活動限制另計。天守台發掘封至 12 月底預定，復開未證",
    "caution": "1 月中及 2/5 查施工。15:00 只走戶外三之丸連通路、開放梅園與石垣，不上天守台，不排館內或梅祭。遇阻折返，16:00 前離開。",
    "urls": [
     "https://www.midorimachi.jp/maiduru/news/detail/1091",
     "https://fukuokajyo.com/facility/kourokan-ato-tenjikan/",
     "https://www.midorimachi.jp/maiduru/news/detail/868",
     "https://www.midorimachi.jp/maiduru/news/detail/1062",
     "https://www.midorimachi.jp/maiduru/news/",
     "https://www.midorimachi.jp/maiduru/abouts/feature/",
     "https://fukuokajyo.com/"
    ],
    "scope": "休館公告"
   }
  ],
  "hours": "2/12 鴻臚館跡展示館公告休館，戶外依園路管制，梅祭日期未定。"
 },
 {
  "name": "福岡塔",
  "name_ja": "福岡タワー",
  "category": "景點",
  "city": "福岡",
  "area": "中央區・百道濱",
  "winter": true,
  "activities": [
   "234m 海濱塔（日本最高）",
   "123m 展望室",
   "冬季燈飾"
  ],
  "reason": "日本最高的海濱塔，展望室看博多灣與福岡市區夜景；冬季外牆有大型燈飾點燈。",
  "notes": "約 ¥800；地鐵西新站步行約 20 分或搭巴士。與 MARK IS ももち、福岡市博物館同一區可排一個下午。",
  "ticket": "約 ¥800",
  "hours": "09:30–22:00",
  "duration": "1–1.5 小時",
  "lat": 33.593274,
  "lng": 130.351486,
  "coord_status": "nominatim"
 },
 {
  "name": "福岡市博物館",
  "name_ja": "福岡市博物館",
  "category": "景點",
  "city": "福岡",
  "area": "中央區・百道濱",
  "activities": [
   "國寶「漢委奴國王」金印",
   "黑田家資料",
   "日本號長槍"
  ],
  "reason": "館藏國寶金印（漢委奴國王）是日本史課本上的那一顆，就展示在這裡。",
  "notes": "約 ¥200；週一休。與福岡塔步行約 10 分。",
  "ticket": "約 ¥200",
  "hours": "09:30–17:30（週一休）",
  "duration": "1–1.5 小時",
  "lat": 33.589734,
  "lng": 130.353073,
  "coord_status": "nominatim"
 },
 {
  "name": "糸島のトトロの森（芥屋大門公園）",
  "name_zh": "糸島龍貓森林（芥屋大門公園）",
  "name_ja": "糸島のトトロの森",
  "category": "景點",
  "city": "福岡",
  "area": "糸島市・志摩芥屋",
  "activities": [
   "龍貓之森步道",
   "海景展望",
   "芥屋大門"
  ],
  "reason": "芥屋大門公園內的步道，穿過像龍貓隧道的樹洞後可眺望壯闊玄界灘。",
  "notes": "⚠️ 步道是泥土路，雨後濕滑，請穿好走的鞋；冬天日落早，下午 4 點後光線就不夠了。",
  "duration": "40–60 分",
  "coord_status": "google",
  "lat": 33.595023,
  "lng": 130.10949,
  "source": "PTT Street_Style 板推薦整理",
  "address": "福岡県糸島市志摩芥屋",
  "hours": "週一–週日 24 小時"
 },
 {
  "name": "雷山千如寺大悲王院",
  "name_ja": "雷山千如寺大悲王院",
  "category": "景點",
  "city": "福岡",
  "area": "糸島市・雷山",
  "activities": [
   "樹齡 400 年大楓樹",
   "紅葉／雪景名所",
   "十一面千手觀音"
  ],
  "reason": "紅葉與冬季雪景名所，巨型大楓樹極具意境。",
  "notes": "⚠️ 2 月是無葉的枯枝期，看的是雪景與寺體本身，不是紅葉；在雷山山腰，冬天路面可能結冰。",
  "duration": "40–60 分",
  "coord_status": "google",
  "lat": 33.494446,
  "lng": 130.228718,
  "source": "PTT Street_Style 板推薦整理",
  "address": "福岡県糸島市雷山626",
  "hours": "週一–週日 9:00–16:30"
 },
 {
  "name": "香月バス停",
  "name_zh": "香月公車站",
  "name_ja": "香月バス停",
  "category": "景點",
  "city": "福岡",
  "area": "糸島市・志摩久家",
  "activities": [
   "電影《線》取景地",
   "孤獨公車站"
  ],
  "reason": "電影《線：愛在相逢時》的取景公車站牌，畫面很有味道。",
  "notes": "就是一個公車站，順路經過再停；Google 上可能找不到精確點位。",
  "duration": "10 分",
  "coord_status": "google",
  "lat": 33.560987,
  "lng": 130.134536,
  "source": "PTT Street_Style 板推薦整理",
  "address": "福岡県糸島市志摩久家"
 },
 {
  "name": "出島",
  "name_ja": "出島",
  "category": "景點",
  "city": "長崎",
  "area": "長崎市",
  "activities": [
   "復原的荷蘭商館建築群",
   "表門橋",
   "蘭學展示"
  ],
  "reason": "江戶時代日本唯一對外窗口，近年陸續復原了 16 棟建築，是理解長崎為什麼與眾不同的起點。",
  "hours": "08:00–21:00",
  "ticket": "約 ¥520",
  "duration": "1–1.5 小時",
  "coord_status": "google",
  "lat": 32.743286,
  "lng": 129.871412
 },
 {
  "name": "哥拉巴園",
  "name_ja": "グラバー園",
  "category": "景點",
  "city": "長崎",
  "area": "長崎市",
  "activities": [
   "舊哥拉巴住宅（世界遺產）",
   "港灣展望",
   "斜行電梯"
  ],
  "reason": "幕末英商哥拉巴的宅邸群，日本最古的木造西洋建築，可俯瞰長崎港。",
  "notes": "園內有斜行電梯與電動步道，不必爬坡；與大浦天主堂相鄰可一起看。",
  "hours": "08:00–18:00",
  "ticket": "約 ¥620",
  "duration": "1–1.5 小時",
  "coord_status": "google",
  "lat": 32.734331,
  "lng": 129.869189
 },
 {
  "name": "多姆托倫展望塔",
  "name_ja": "ドムトールン",
  "category": "景點",
  "city": "長崎",
  "area": "佐世保市",
  "lat": 33.084672,
  "lng": 129.786059,
  "coord_status": "google",
  "winter": true,
  "activities": [
   "80m 展望室",
   "俯瞰全園燈海"
  ],
  "reason": "園內 80 公尺高的象徵塔，展望室可以俯瞰整個園區——看燈海全景的最佳位置，夜間另查末收。",
  "notes": "含在 1DAY 護照內；有電梯不用爬。",
  "duration": "30 分",
  "review": [
   {
    "id": "R48",
    "visit": "2027-02-09二 15:00",
    "grade": "未",
    "checked": "2026-12-19",
    "evidence": "ドムトールン 80m 展望室未列 2/9 日表，可能中休或提前停收，園區時間不適用",
    "caution": "1/15、2/2 及當天查分館、末收與停運。15:00 僅目標，先看電梯，15:30 仍未排上改走地面運河，保留 16:50 候餐。",
    "urls": [
     "https://www.huistenbosch.co.jp/enjoy/145",
     "https://www.huistenbosch.co.jp/opentime/facility/",
     "https://www.huistenbosch.co.jp/enjoy/waitingtime/"
    ],
    "scope": "當日未證"
   }
  ],
  "hours": "2/9 展望室時段及末收查不到，出發前自行確認。"
 },
 {
  "name": "大浦天主堂",
  "name_ja": "大浦天主堂",
  "category": "景點",
  "city": "長崎",
  "area": "長崎市",
  "activities": [
   "日本現存最古教堂（國寶）",
   "世界遺產「長崎與天草的潛伏基督徒相關遺產」"
  ],
  "reason": "1864 年建成、日本現存最古的教堂，也是「信徒發現」事件的現場，國寶兼世界遺產。",
  "notes": "堂內禁止攝影；就在哥拉巴園入口旁。",
  "hours": "08:30–18:00",
  "ticket": "約 ¥1,000",
  "duration": "40 分",
  "coord_status": "manual",
  "lat": 32.7343,
  "lng": 129.8703
 },
 {
  "name": "孔子廟・中國歷代博物館",
  "name_zh": "孔子廟・中國歷代博物館",
  "name_ja": "孔子廟 中国歴代博物館",
  "category": "景點",
  "city": "長崎",
  "area": "長崎市・大浦",
  "winter": true,
  "activities": [
   "全日本唯一由中國人興建的孔子廟",
   "72 賢人石像",
   "燈會期間點燈"
  ],
  "reason": "1893 年由清朝政府與華僑共同興建，是全日本唯一由中國人自建的孔子廟；燈會期間也會點燈。",
  "notes": "約 ¥660；就在大浦天主堂與哥拉巴園附近，軍艦島取消時的首選替代。",
  "ticket": "約 ¥660",
  "hours": "09:30–18:00",
  "duration": "1 小時",
  "lat": 32.735458,
  "lng": 129.872615,
  "coord_status": "nominatim"
 },
 {
  "name": "崇福寺",
  "name_ja": "崇福寺 長崎",
  "category": "景點",
  "city": "長崎",
  "area": "長崎市",
  "activities": [
   "國寶第一峰門",
   "國寶大雄寶殿",
   "中國明朝樣式建築"
  ],
  "reason": "長崎四福寺之一，擁有兩座國寶建築，中國南方樣式保存得最完整。",
  "hours": "08:00–17:00",
  "ticket": "約 ¥300",
  "duration": "40 分",
  "coord_status": "google",
  "lat": 32.742447,
  "lng": 129.883451
 },
 {
  "name": "平和公園",
  "name_ja": "平和公園",
  "category": "景點",
  "city": "長崎",
  "area": "長崎市",
  "activities": [
   "平和祈念像",
   "和平之泉",
   "原爆落下中心地"
  ],
  "reason": "原爆落下中心地北側的紀念公園，平和祈念像是長崎的象徵。",
  "notes": "與原爆資料館步行約 8 分；全區平地。",
  "price": "免費",
  "duration": "40 分",
  "coord_status": "google",
  "lat": 32.776397,
  "lng": 129.86365
 },
 {
  "name": "眼鏡橋",
  "name_ja": "眼鏡橋",
  "category": "景點",
  "city": "長崎",
  "area": "長崎市",
  "winter": true,
  "activities": [
   "日本最古石造拱橋",
   "河岸心形石",
   "燈會會場之一"
  ],
  "reason": "1634 年架設的日本最古石造拱橋，倒影成眼鏡形；燈會期間河面也布置燈籠。",
  "notes": "河岸石階濕滑要小心；找心形石是當地小遊戲。",
  "price": "免費",
  "duration": "30 分",
  "coord_status": "nominatim",
  "lat": 32.747165,
  "lng": 129.880102
 },
 {
  "name": "稻佐山展望台",
  "name_ja": "稲佐山展望台",
  "category": "景點",
  "city": "長崎",
  "area": "長崎市",
  "winter": true,
  "activities": [
   "世界新三大夜景",
   "360 度展望台",
   "空中纜車"
  ],
  "reason": "長崎的招牌夜景，被列為世界新三大夜景之一；山頂展望台 360 度全景。",
  "notes": "搭纜車（ロープウェイ）或斜行電梯上山，完全不需要爬山。冬天山頂風大、氣溫比市區低 3–5 度。雲霧天視野會全失。",
  "ticket": "纜車往返約 ¥1,250",
  "hours": "纜車約 09:00–22:00",
  "duration": "1.5 小時",
  "coord_status": "manual",
  "lat": 32.752612,
  "lng": 129.8495
 },
 {
  "name": "興福寺",
  "name_ja": "興福寺 長崎",
  "category": "景點",
  "city": "長崎",
  "area": "長崎市",
  "winter": true,
  "activities": [
   "日本最古黃檗宗唐寺",
   "朱紅山門",
   "燈會會場之一"
  ],
  "reason": "1620 年創建的日本最早唐寺，朱紅色山門是長崎唐寺的代表；燈會期間也是會場。",
  "hours": "07:00–17:00",
  "ticket": "約 ¥300",
  "duration": "40 分",
  "coord_status": "google",
  "lat": 32.747886,
  "lng": 129.88384
 },
 {
  "name": "荷蘭坂",
  "name_ja": "オランダ坂",
  "category": "景點",
  "city": "長崎",
  "area": "長崎市",
  "activities": [
   "石板坡道",
   "舊居留地洋館群"
  ],
  "reason": "舊外國人居留地的石板坡道，長崎異國情調的代表風景。",
  "notes": "是坡道但很短（約 5–10 分緩坡），不算健行。",
  "price": "免費",
  "duration": "20–30 分",
  "coord_status": "google",
  "lat": 32.737938,
  "lng": 129.873209
 },
 {
  "name": "豪斯登堡",
  "name_ja": "ハウステンボス",
  "category": "景點",
  "city": "長崎",
  "area": "佐世保市",
  "winter": true,
  "activities": [
   "光之王國（1,300 萬顆 LED 燈海）",
   "荷蘭街景與運河",
   "多姆托倫展望塔",
   "遊園船與運河巡航"
  ],
  "reason": "2/9 搭 JR 自由行，白天遊荷蘭街景與運河，晚餐後欣賞冬季燈海。",
  "notes": "原則禁帶外食，飲食限制例外先問園方。園內選可確認無豬的餐點，19:30 決定是否立即離園搭 20:12 備案。",
  "ticket": "1DAY 護照 ¥7,600（2026）／JR 套票見下",
  "hours": "2/9 園區 10:00–21:00，20:00 最後入園，21:30 前退園。出發前重查當日日曆。",
  "duration": "整天（建議 10:30 入園、待到 20:00 以後）",
  "coord_status": "google",
  "lat": 33.08972,
  "lng": 129.791892,
  "sources": [
   {
    "url": "https://www.huistenbosch.co.jp/rule/",
    "checked": "2026-12-18"
   },
   {
    "url": "https://www.huistenbosch.co.jp/opentime/?wovn=en",
    "checked": "2026-12-16"
   },
   {
    "url": "https://www.jrkyushu-timetable.jp/jr-k_time/2612/0008/00087001.html?c=28362&d=20&ym=202611",
    "checked": "2026-12-16"
   },
   {
    "url": "https://www.huistenbosch.co.jp/opentime/",
    "checked": "2026-12-19"
   }
  ],
  "review": [
   {
    "id": "R46",
    "visit": "2027-02-09二 10:40",
    "grade": "公",
    "checked": "2026-12-19",
    "evidence": "官方2027年2月表2/9園區10:00–21:00，入園含再入截止20:00，退場21:30",
    "caution": "10:40在範圍，個店、塔、秀另核",
    "urls": [
     "https://www.huistenbosch.co.jp/opentime/?wovn=en"
    ]
   }
  ]
 },
 {
  "name": "軍艦島（端島）",
  "name_ja": "軍艦島 端島",
  "category": "景點",
  "city": "長崎",
  "area": "長崎市",
  "activities": [
   "世界遺產 明治工業革命遺產",
   "廢墟集合住宅群",
   "登島導覽"
  ],
  "reason": "廢棄的海底煤礦人工島，日本最早的鋼筋混凝土集合住宅群，世界遺產。",
  "notes": "⚠️ 必須參加登島船 tour（約 2.5–3 小時），冬季因海況取消率高，建議提前 1–2 個月預約並安排備案。島上為平地步道約 40 分。\n🚢 五家業者、出港碼頭各不相同，訂票前先確認要去哪個碼頭：\n・軍艦島コンシェルジュ＝常盤ターミナル，¥5,500 起，約 165 分\n・軍艦島クルーズ㈱＝元船棧橋，¥4,000，約 190 分\n・やまさ海運＝長崎港ターミナル，¥4,700 起（有早鳥最多 8 折），約 150 分\n・シーマン商会＝旭町棧橋／第 7 ゑびす丸＝野母崎港（團體向）\n💰 島內設施使用料 ¥650（小學生 ¥320）<b>所有業者都是另收</b>，2026/4 起由 ¥310 調漲。\n⚠️ 部分業者冬季會安排船體檢修停航（例：2026/1/5–1/31），2 月訂票前先看該業者公告。",
  "ticket": "船票 ¥4,000–5,500＋島內設施使用料 ¥650（2026/4 起調漲）",
  "duration": "約 3 小時（含航程）",
  "coord_status": "google",
  "lat": 32.627633,
  "lng": 129.738526
 },
 {
  "name": "長崎企鵝水族館",
  "name_ja": "長崎ペンギン水族館",
  "category": "景點",
  "city": "長崎",
  "area": "長崎市・宿町",
  "activities": [
   "世界最多種類的企鵝展示（9 種）",
   "企鵝散步",
   "觸摸池"
  ],
  "reason": "以企鵝種類世界第一著稱，室內為主。軍艦島因海況取消時的備案首選之一。",
  "notes": "約 ¥520；離市中心較遠，長崎站搭巴士約 30 分。",
  "ticket": "約 ¥520",
  "hours": "09:00–17:00",
  "duration": "1.5–2 小時",
  "lat": 32.758177,
  "lng": 129.946765,
  "coord_status": "nominatim"
 },
 {
  "name": "長崎原爆資料館",
  "name_ja": "長崎原爆資料館",
  "category": "景點",
  "city": "長崎",
  "area": "長崎市",
  "activities": [
   "原爆遺物與證言展示",
   "11:02 停止的時鐘"
  ],
  "reason": "與平和公園一組，是長崎行程裡份量最重的一站。",
  "notes": "約 ¥200；館內氣氛沉重，安排在下午較合適。",
  "hours": "08:30–17:30",
  "ticket": "約 ¥200",
  "duration": "1–1.5 小時",
  "coord_status": "google",
  "lat": 32.772796,
  "lng": 129.864362
 },
 {
  "name": "長崎新地中華街",
  "name_ja": "長崎新地中華街",
  "category": "景點",
  "city": "長崎",
  "area": "長崎市",
  "winter": true,
  "activities": [
   "燈會主會場之一",
   "強棒麵與皿烏龍麵",
   "角煮饅頭"
  ],
  "reason": "日本三大中華街之一，也是長崎燈會的發源與核心會場，春節期間整條街掛滿極彩色燈籠。",
  "notes": "燈會期間（2027/2/5–2/21）晚上極擠；平日白天較好逛。",
  "price": "免費",
  "duration": "1–1.5 小時",
  "coord_status": "google",
  "lat": 32.741465,
  "lng": 129.875285
 },
 {
  "name": "長崎水邊之森公園",
  "name_ja": "長崎水辺の森公園",
  "category": "景點",
  "city": "長崎",
  "area": "長崎市",
  "activities": [
   "港灣草地與水路",
   "女神大橋展望",
   "夜間照明"
  ],
  "reason": "長崎港邊的大片草地公園，可以坐下來看港與女神大橋，是市區裡少見的開闊空間。",
  "notes": "免費、全天開放；與長崎縣美術館相連。",
  "price": "免費",
  "duration": "40 分",
  "lat": 32.740795,
  "lng": 129.868831,
  "coord_status": "nominatim"
 },
 {
  "name": "長崎縣美術館",
  "name_ja": "長崎県美術館",
  "category": "景點",
  "city": "長崎",
  "area": "長崎市・出島",
  "activities": [
   "隈研吾設計",
   "西班牙美術收藏",
   "屋頂庭園看長崎港"
  ],
  "reason": "隈研吾設計、跨在運河上的美術館，屋頂庭園免費開放可看長崎港與稻佐山。雨天的好去處。",
  "notes": "常設展約 ¥420，週一休；就在出島與水邊之森公園旁。",
  "ticket": "常設展約 ¥420",
  "hours": "10:00–20:00（週一休）",
  "duration": "1–1.5 小時",
  "lat": 32.74191,
  "lng": 129.870318,
  "coord_status": "google"
 },
 {
  "name": "龜山社中紀念館",
  "name_ja": "亀山社中記念館",
  "category": "景點",
  "city": "長崎",
  "area": "長崎市",
  "activities": [
   "坂本龍馬的日本第一家商社遺址",
   "風頭山展望"
  ],
  "reason": "坂本龍馬在長崎創立海援隊前身「龜山社中」的舊址。",
  "notes": "⚠️ 從路面電車站到館前有一段約 15–20 分的上坡石階，怕爬坡可跳過。",
  "ticket": "約 ¥310",
  "hours": "09:00–17:00",
  "duration": "40 分",
  "coord_status": "google",
  "lat": 32.748767,
  "lng": 129.886782
 },
 {
  "name": "櫻島",
  "name_ja": "桜島",
  "category": "景點",
  "city": "鹿兒島",
  "area": "鹿兒島市",
  "activities": [
   "活火山展望",
   "渡輪 15 分",
   "有村溶岩展望所"
  ],
  "reason": "鹿兒島灣中的活火山，從市區搭渡輪 15 分就到，是南九州最震撼的地景。",
  "notes": "不需登山，展望所都有車道與平緩步道；火山灰視當日風向。",
  "price": "渡輪約 ¥250",
  "duration": "半天",
  "coord_status": "google",
  "lat": 31.583333,
  "lng": 130.65
 },
 {
  "name": "柳川雛祭 さげもんめぐり",
  "name_zh": "柳川雛祭 吊飾巡禮（さげもん）",
  "name_ja": "柳川雛祭り さげもんめぐり",
  "category": "祭典",
  "city": "福岡",
  "area": "柳川市",
  "winter": true,
  "activities": [
   "さげもん吊飾展示",
   "お雛様始祭與遊行（2/11）",
   "水上遊行（3 月）"
  ],
  "reason": "柳川春季祭典，商家與觀光設施展示祈福吊飾。",
  "notes": "2027/2/11–4/3，水上遊行為 3/22。2/11 下船後看沖端一帶展示，地圖為區域參考點。2027 水郷柳川観光的水落日期官方未定。",
  "price": "免費（部分設施需門票）",
  "duration": "半天",
  "coord_status": "nominatim",
  "lat": 33.158439,
  "lng": 130.394905,
  "sources": [
   {
    "url": "https://www.city.yanagawa.fukuoka.jp/kanko/meisho/2144.html",
    "checked": "2026-12-18"
   },
   {
    "url": "https://www.yanagawa-net.com/news_event_list/6706/",
    "checked": "2026-12-19"
   },
   {
    "url": "https://www.yanagawakk.co.jp/topics/topics.php?is_top=&tid=39",
    "checked": "2026-12-16"
   }
  ],
  "review": [
   {
    "id": "R59",
    "visit": "2027-02-11四祝 13:25",
    "grade": "公",
    "checked": "2026-12-19",
    "evidence": "第33回2027/2/11–4/3，首日始祭行列，水上遊行3/22",
    "caution": "13:25只看已開展示，行列時刻未核",
    "urls": [
     "https://www.yanagawa-net.com/news_event_list/6706/",
     "https://ohana.co.jp/news/2027_sagemon/"
    ]
   }
  ],
  "hours": "第33回2027/2/11–4/3，首日始祭行列，水上遊行3/22。"
 },
 {
  "name": "櫛田神社",
  "name_ja": "櫛田神社",
  "category": "祭典",
  "city": "福岡",
  "area": "博多區",
  "winter": true,
  "activities": [
   "節分厄除大祭（2/3）",
   "5 公尺大お多福面",
   "博多祇園山笠飾山"
  ],
  "reason": "博多總鎮守。節分期間可看大お多福面。",
  "notes": "2/3 約 15:10 參拜，15:25 前往東長寺。2027 午後撒豆場次查不到，出發前自行確認。",
  "hours": "縣官旅開門04:00–22:00社務09:00–17:00無休。博多座公告2/3約10時撒豆。",
  "price": "免費",
  "duration": "40–60 分",
  "coord_status": "nominatim",
  "lat": 33.59307,
  "lng": 130.410684,
  "review": [
   {
    "id": "R10",
    "visit": "2027-02-03三 15:10",
    "grade": "通",
    "checked": "2026-12-19",
    "evidence": "縣官旅開門04:00–22:00社務09:00–17:00無休。博多座公告2/3約10時撒豆",
    "caution": "15:10無午後場證據，只參拜，人多直往東長寺",
    "urls": [
     "https://www.crossroadfukuoka.jp/spot/12510",
     "https://www.hakataza.co.jp/files/files/2027_2%E6%9C%88%E8%B1%86%E3%81%BE%E3%81%8D%E3%83%81%E3%83%A9%E3%82%B7.pdf#page=1"
    ]
   }
  ]
 },
 {
  "name": "光之王國（燈海）",
  "name_ja": "ハウステンボス 光の王国",
  "category": "祭典",
  "city": "長崎",
  "area": "佐世保市",
  "lat": 33.085194,
  "lng": 129.786121,
  "coord_status": "google",
  "winter": true,
  "activities": [
   "1,300 萬顆 LED",
   "光之瀑布",
   "光之極光庭園",
   "冬季限定夜間秀"
  ],
  "reason": "⭐ 這天的主角。號稱日本第一的燈飾，1,300 萬顆 LED；2 月正是冬季檔期。白天的豪斯登堡是荷蘭街景，晚上完全變成另一個地方——只來白天等於只看一半。",
  "notes": "冬季活動 2026/12/26–2027/2/25。19:30 決定是否提早離園搭 20:12。晚案 20:45 到出口，21:00 離園，21:25 經早岐、江北是回博多末接續，非車站末車。",
  "price": "含在 1DAY 護照內",
  "hours": "ザ・スターライト・ミリオン至 2/25，日落後點燈。演出時間依公告。",
  "duration": "2–3 小時",
  "sources": [
   {
    "url": "https://www.huistenbosch.co.jp/event/illumination/",
    "checked": "2026-12-19"
   },
   {
    "url": "https://www.huistenbosch.co.jp/opentime/?wovn=en",
    "checked": "2026-12-16"
   },
   {
    "url": "https://www.huistenbosch.co.jp/opentime/",
    "checked": "2026-12-19"
   }
  ],
  "verification": {
   "url": "https://www.huistenbosch.co.jp/event/illumination/",
   "checked": "2026-12-19",
   "schedule_scope": "活動",
   "visits": [
    {
     "date": "2/9",
     "time": "18:00",
     "announced": "2/9 園區 10:00–21:00，20:00 最後入園，21:30 前退園。冬季活動至 2/25",
     "usual": "日落後點燈",
     "pending": "點燈、演出與列車接續"
    }
   ]
  }
 },
 {
  "name": "長崎燈會 中央公園會場",
  "name_ja": "長崎ランタンフェスティバル 中央公園",
  "category": "祭典",
  "city": "長崎",
  "area": "長崎市",
  "winter": true,
  "activities": [
   "皇帝遊行出發／表演舞台",
   "燈籠隧道"
  ],
  "reason": "燈會另一個大會場，皇帝遊行與媽祖行列等重點表演多在此集結出發。",
  "notes": "2027 遊行詳細時刻表約 2026 年 12 月公告；慣例排在初一與會期中的週末。",
  "price": "免費",
  "hours": "點燈 17:00–22:00",
  "duration": "1 小時",
  "coord_status": "google",
  "lat": 32.746932,
  "lng": 129.877037
 },
 {
  "name": "長崎燈會 湊公園會場",
  "name_ja": "長崎ランタンフェスティバル 湊公園",
  "category": "祭典",
  "city": "長崎",
  "area": "長崎市",
  "winter": true,
  "activities": [
   "巨型中國燈籠與生肖燈組",
   "舞台表演",
   "中華攤販"
  ],
  "reason": "燈會的主會場，最大型的燈組與舞台活動都在這裡，緊鄰新地中華街。",
  "notes": "2027 年會期 2/5–2/21，點燈 17:00–22:00（部分會場 12:00 起）。初一與週末最擠。",
  "price": "免費",
  "hours": "點燈 17:00–22:00",
  "duration": "1–1.5 小時",
  "coord_status": "google",
  "lat": 32.7408,
  "lng": 129.874645
 },
 {
  "name": "あるあるCity",
  "name_zh": "aruaru City 動漫大樓",
  "name_ja": "あるあるCity",
  "category": "動漫",
  "city": "北九州",
  "area": "小倉北區・小倉站北口",
  "activities": [
   "まんだらけ・駿河屋",
   "北九州市漫畫博物館（5–6F）",
   "7F 活動廳（聲優活動）"
  ],
  "reason": "小倉站北口的動漫大樓，一整棟都是動漫相關：まんだらけ、駿河屋、扭蛋與模型店，5–6F 是北九州市漫畫博物館。4.1★、4,212 則評論。",
  "notes": "小倉站北口空橋直通、步行 3 分。約 11:00–20:00（各店不同）。2/4 逛到 15:55 就往小倉站。",
  "price": "免費入館",
  "hours": "本館11:00–20:00年中無休，個店例外。",
  "duration": "1–2 小時",
  "coord_status": "google",
  "lat": 33.8875512,
  "lng": 130.8846773,
  "review": [
   {
    "id": "R21",
    "visit": "2027-02-04四 15:15",
    "grade": "通",
    "checked": "2026-12-19",
    "evidence": "本館11:00–20:00年中無休，個店例外",
    "caution": "15:15先查目標店，活動入場另核",
    "urls": [
     "https://aruarucity.com/"
    ]
   }
  ]
 },
 {
  "name": "北九州市漫畫博物館",
  "name_ja": "北九州市漫画ミュージアム",
  "category": "動漫",
  "city": "北九州",
  "area": "小倉北區・小倉站北口",
  "activities": [
   "松本零士（銀河鐵道999）常設展",
   "約 7 萬冊漫畫可自由閱讀",
   "北九州出身漫畫家企劃展"
  ],
  "reason": "以北九州出身的松本零士（銀河鐵道999、宇宙海賊哈洛克）為核心的漫畫博物館，常設展外還有約 7 萬冊漫畫可以無限看。4.2★、1,114 則評論，是九州最正統的一座漫畫館。",
  "notes": "⚠️ 週二休館（2/4 是週四，沒問題）。11:00–19:00、18:30 停止入館，常設展約 ¥480。在小倉站北口的「あるあるCity」5–6F，出站空橋直通、不用走到地面。⚠️ 需要 1.5–2 小時，2/4 若皿倉山停駛可留在此處。",
  "ticket": "常設展約 ¥480",
  "hours": "11:00–19:00（18:30 停止入館，週二休）",
  "duration": "1.5–2 小時",
  "coord_status": "google",
  "lat": 33.8874206,
  "lng": 130.8849869
 },
 {
  "name": "銀河鐵道999 星野鐵郎銅像",
  "name_ja": "銀河鉄道999 星野鉄郎銅像",
  "category": "動漫",
  "city": "北九州",
  "area": "小倉北區・小倉站",
  "activities": [
   "星野鐵郎、梅德爾銅像"
  ],
  "reason": "小倉站新幹線口的松本零士作品，往あるあるCity 順路拍照。",
  "notes": "北口戶外空橋，拍照約 10 分。シロヤ在穿過車站前買。",
  "price": "免費",
  "hours": "戶外公共通道，無售票時段，通行依現場管制。",
  "duration": "5–10 分",
  "coord_status": "google",
  "lat": 33.887832,
  "lng": 130.8828591,
  "verification": {
   "url": "https://www.ktqmm.jp/blog/2656",
   "checked": "2026-12-19",
   "schedule_scope": "公共藝術",
   "visits": [
    {
     "date": "2/4",
     "time": "15:00",
     "announced": "",
     "usual": "小倉站北口戶外公共藝術",
     "pending": "現場通道管制"
    }
   ]
  },
  "sources": [
   {
    "url": "https://www.ktqmm.jp/blog/2656",
    "checked": "2026-12-19"
   }
  ]
 },
 {
  "name": "三麗鷗和諧樂園",
  "name_ja": "ハーモニーランド",
  "category": "動漫",
  "city": "大分",
  "area": "速見郡日出町",
  "activities": [
   "凱蒂貓等三麗鷗角色遊行",
   "戶外遊樂設施與表演",
   "限定商品"
  ],
  "reason": "⭐ 日本唯一的三麗鷗戶外主題樂園（另一座是室內的東京三麗鷗彩虹樂園），就在大分縣日出町。4.2★、5,047 則評論——喜歡三麗鷗的話這是九州唯一的「本命」。",
  "notes": "⚠️⚠️ 兩個大問題：①冬季平日常不營業——12–2 月多為週末與假日限定開園，務必上 harmonyland.jp 的營業日曆確認。②交通遠：由布院→（久大本線約 1 小時）→大分→（日豐本線約 25 分）→杵築→接駁巴士約 10 分，單程約 2 小時，來回 4 小時。1 日護照約 ¥3,300–3,600（官網／Klook 價差大）。",
  "ticket": "1 日護照約 ¥3,300–3,600（出發前確認）",
  "hours": "約 10:00–17:00（⚠️ 冬季平日多休園，看官網營業日曆）",
  "duration": "半天以上",
  "coord_status": "google",
  "lat": 33.4001589,
  "lng": 131.5468003
 },
 {
  "name": "進擊的巨人 in HITA 博物館",
  "name_ja": "進撃の巨人 in HITA ミュージアム",
  "category": "動漫",
  "city": "大分",
  "area": "日田市・大山町",
  "activities": [
   "諫山創原畫與設定資料",
   "作者出身地企劃展",
   "限定商品"
  ],
  "reason": "諫山創出身地的官方博物館，在大山水壩旁的道の駅「水辺の郷おおやま」內。4.3★、1,603 則評論，與大山水壩銅像車程 3 分，兩個一起走才完整。",
  "notes": "⚠️ 約 10:00–17:00，需門票（出發前上 shingeki-hita.com 確認票價與休館日）。與大山水壩銅像同一區，含交通要留半天。",
  "hours": "約 10:00–17:00（官網確認）",
  "duration": "1 小時",
  "coord_status": "google",
  "lat": 33.2476101,
  "lng": 130.9720758
 },
 {
  "name": "進擊的巨人 in HITA 博物館 ANNEX",
  "name_ja": "進撃の巨人 in HITAミュージアムANNEX",
  "category": "動漫",
  "city": "大分",
  "area": "日田市・高瀬",
  "activities": [
   "分館展示與影片放映",
   "札幌啤酒九州日田工廠腹地內"
  ],
  "reason": "本館的分館，4.5★（548 則）評價比本館還高，開到 19:00。位置比大山町近得多——距日田站約 5 km，是「不想跑大山町、但想看一點」的折衷選項。",
  "notes": "在札幌啤酒九州日田工廠腹地內（日田市高瀬）。⚠️ 距日田站約 5 km，仍需巴士或計程車約 10–15 分。約 10:00–19:00，出發前上 shingeki-hita.com 確認。",
  "hours": "約 10:00–19:00（官網確認）",
  "duration": "40 分",
  "coord_status": "google",
  "lat": 33.2986117,
  "lng": 130.9435722
 },
 {
  "name": "進擊的巨人 大山水壩銅像",
  "name_ja": "進撃の巨人 大山ダム銅像",
  "category": "動漫",
  "city": "大分",
  "area": "日田市・大山町",
  "activities": [
   "艾連・米卡莎・阿爾敏三人銅像",
   "以大山水壩當「牆」的原景"
  ],
  "reason": "⭐ 進擊的巨人聖地巡禮的正主：作者諫山創童年看著大山水壩想像出「牆」，水壩下就立著艾連、米卡莎、阿爾敏抬頭望牆的三人銅像。4.4★、1,781 則評論，免費、24 小時。",
  "notes": "⚠️ 交通是難點：在日田市大山町，距日田站約 12 km。日田巴士「大山線」約 35 分（班次少），或計程車單程約 20–25 分。現場沒有廁所，先在道の駅 水辺の郷おおやま 解決（也是博物館所在地，車程 3 分）。",
  "price": "免費",
  "hours": "24 小時",
  "duration": "30 分",
  "coord_status": "google",
  "lat": 33.2434582,
  "lng": 130.9574765
 },
 {
  "name": "進擊的巨人 里維兵士長像",
  "name_ja": "進撃の巨人 リヴァイ兵士長像",
  "category": "動漫",
  "city": "大分",
  "area": "日田市・日田站前",
  "activities": [
   "里維兵士長銅像",
   "日田站前廣場"
  ],
  "reason": "《進擊的巨人》作者諫山創是日田市大山町出身，日田站前就立著里維兵士長銅像。4.6★、279 則評論。免費、24 小時，就在站前廣場。",
  "notes": "日田市元町（日田站前）。免費、隨時可看，約 5–10 分。💡 站內觀光案內所有「進撃の巨人 in HITA」的巡禮地圖與周邊。",
  "price": "免費",
  "hours": "24 小時",
  "duration": "5–10 分",
  "coord_status": "google",
  "lat": 33.3168,
  "lng": 130.9383166
 },
 {
  "name": "BANDAI NAMCO Cross Store 博多",
  "name_ja": "バンダイナムコ Cross Store 博多",
  "category": "動漫",
  "city": "福岡",
  "area": "博多區・運河城",
  "activities": [
   "官方角色商店區",
   "遊戲／扭蛋／活動區",
   "運河城室內順路"
  ],
  "reason": "BANDAI NAMCO 的大型角色娛樂複合店，位於キャナルシティ博多サウスビル B1F；官方頁面列為大型店，包含官方商店、遊戲、ガシャポン與活動區。",
  "notes": "官方頁面確認地址：福岡市博多区住吉1丁目2-74 キャナルシティ博多 サウスビルB1F。10:00–21:00、定休隨商場。與天神PARCO角色店分屬不同區域。",
  "hours": "Cross Store博多南棟B1 10–21隨館休。",
  "duration": "45–60 分",
  "coord_status": "official",
  "lat": 33.58944,
  "lng": 130.4122,
  "review": [
   {
    "id": "R63",
    "visit": "2027-02-11四祝 17:25",
    "grade": "通",
    "checked": "2026-12-19",
    "evidence": "Cross Store博多南棟B1 10–21隨館休",
    "caution": "17:25核限定品入場，非遊戲中心",
    "urls": [
     "https://bandainamco-am.co.jp/crossstore/store/hakata-canalcity/index.html"
    ]
   }
  ]
 },
 {
  "name": "GASHAPON BANDAI OFFICIAL SHOP 福岡PARCO店",
  "name_ja": "ガシャポン バンダイオフィシャルショップ",
  "category": "動漫",
  "city": "福岡",
  "area": "中央區・天神",
  "activities": [
   "BANDAI 官方扭蛋店",
   "330 面扭蛋機",
   "福岡PARCO 本館7F"
  ],
  "reason": "福岡PARCO 官方頁確認本館 7F，BANDAI 只扱い的官方扭蛋專門店，與草帽商店／蠟筆小新同樓層。",
  "notes": "福岡PARCO 官方頁確認：本館7F、全館 10:00–20:30。這是 PARCO 的 BANDAI 官方扭蛋店，不是運河城的 Cross Store。",
  "hours": "10:00–20:30",
  "duration": "15–25 分",
  "coord_status": "official",
  "lat": 33.590796,
  "lng": 130.398607
 },
 {
  "name": "JUMP SHOP 福岡店",
  "name_ja": "JUMP SHOP 福岡店",
  "category": "動漫",
  "city": "福岡",
  "area": "博多區・中洲",
  "activities": [
   "海賊王・鬼滅之刃・咒術迴戰",
   "少年 JUMP 官方商品",
   "與 Sanrio Gallery 同一層"
  ],
  "reason": "集英社少年 JUMP 官方店，海賊王、鬼滅、咒術、排球少年的官方商品都在這裡，是福岡最集中的少年漫畫商品點。",
  "notes": "在運河城博多 OPA B1F，與 Sanrio Gallery 同一層、走 20 秒。⚠️ 另一家在ららぽーと福岡 3F（跟 ν 鋼彈同一棟），兩家不必都去。約 10:00–21:00。",
  "hours": "JUMP SHOP福岡店館方10–21。",
  "duration": "30 分",
  "coord_status": "google",
  "lat": 33.5900206,
  "lng": 130.4111575,
  "review": [
   {
    "id": "R65",
    "visit": "2027-02-11四祝 18:35",
    "grade": "通",
    "checked": "2026-12-19",
    "evidence": "JUMP SHOP福岡店館方10–21",
    "caution": "18:35查整隊及整理券，無末入證據",
    "urls": [
     "https://canalcity.co.jp/shop/detail/opa-0027?tenant_cd=opa-0027"
    ]
   }
  ]
 },
 {
  "name": "ONE PIECE 麦わらストア 福岡店",
  "name_zh": "ONE PIECE 海賊王草帽商店 福岡店",
  "name_ja": "ONE PIECE 麦わらストア 福岡店",
  "category": "動漫",
  "city": "福岡",
  "area": "中央區・天神",
  "activities": [
   "航海王官方商店",
   "草帽商店限定商品",
   "福岡PARCO 本館7F"
  ],
  "reason": "ONE PIECE 官方專門店；福岡PARCO 官方頁確認位於本館 7F，與蠟筆小新官方店、BANDAI 官方扭蛋店同樓層。",
  "notes": "福岡PARCO 官方頁確認：本館7F、10:00–20:30、電話 092-235-7428。與天神PARCO角色店群同層順路。",
  "hours": "10:00–20:30",
  "duration": "20–30 分",
  "coord_status": "official",
  "lat": 33.590796,
  "lng": 130.398607
 },
 {
  "name": "Sanrio Gallery 運河城博多店",
  "name_ja": "Sanrio Gallery キャナルシティ博多店",
  "category": "動漫",
  "city": "福岡",
  "area": "博多區・中洲",
  "activities": [
   "福岡最大的三麗鷗店",
   "限定商品與扭蛋",
   "與 JUMP SHOP 同一層"
  ],
  "reason": "福岡規模最大的三麗鷗直營店，在運河城博多的 OPA センターウォーク北側 B1F。⭐ 關鍵是 JUMP SHOP 福岡店就在同一層，一次逛完三麗鷗＋少年 JUMP 兩家。",
  "notes": "博多運河城 OPA センターウォーク北側 B1F，走到商場內即可，零繞路。約 10:00–21:00。",
  "hours": "Sanrio Gallery博多店OPA中心北側B1平假日10–21。",
  "duration": "30–40 分",
  "coord_status": "google",
  "lat": 33.58976,
  "lng": 130.411229,
  "review": [
   {
    "id": "R64",
    "visit": "2027-02-11四祝 18:10",
    "grade": "通",
    "checked": "2026-12-19",
    "evidence": "Sanrio Gallery博多店OPA中心北側B1平假日10–21",
    "caution": "18:10核館休及庫存",
    "urls": [
     "https://stores.sanrio.co.jp/2978100"
    ]
   }
  ]
 },
 {
  "name": "ちいかわらんど 福岡パルコ店",
  "name_zh": "吉伊卡哇樂園 福岡PARCO店",
  "name_ja": "ちいかわらんど 福岡パルコ店",
  "category": "動漫",
  "city": "福岡",
  "area": "中央區・天神",
  "activities": [
   "吉伊卡哇官方常設店",
   "福岡PARCO店",
   "角色商品"
  ],
  "reason": "Chiikawaland 官方頁列有「福岡パルコ店」。若仍在福岡PARCO 同館營業，與天神角色店群零繞路。",
  "notes": "⚠️ Chiikawaland 官方頁可確認福岡パルコ店存在，但本次以 PARCO 店鋪清單未抓到樓層；出發前再確認樓層與整理券／入場規則。若仍在福岡PARCO，與本館 7–8F 角色店群順路。",
  "hours": "依福岡PARCO／官方公告",
  "duration": "20–30 分",
  "coord_status": "official-approx",
  "lat": 33.590796,
  "lng": 130.398607
 },
 {
  "name": "どんぐりの森 太宰府店",
  "name_zh": "橡子共和國（吉卜力）太宰府店",
  "name_ja": "どんぐりの森 太宰府店",
  "category": "動漫",
  "city": "福岡",
  "area": "太宰府市・參道",
  "activities": [
   "吉卜力商品",
   "角色雜貨"
  ],
  "reason": "太宰府參道上的吉卜力商品店，Google 4.5★／102 則；喜歡吉卜力才順逛。",
  "notes": "不是稀有到需要專程前往，控制在 10–15 分。",
  "hours": "10:00–18:00",
  "duration": "10–15 分",
  "lat": 33.5195059,
  "lng": 130.5331411,
  "coord_status": "google"
 },
 {
  "name": "まんだらけ 福岡店",
  "name_zh": "Mandarake 中古動漫 福岡店",
  "name_ja": "まんだらけ 福岡店",
  "category": "動漫",
  "city": "福岡",
  "area": "中央區・大名",
  "activities": [
   "二手・絕版動漫商品",
   "老玩具與模型",
   "同人與賽璐璐畫"
  ],
  "reason": "中野本店同一集團的九州店，賣的是  沒有的東西——絕版玩具、老模型、賽璐璐畫。4.2★、3,309 則評論，是天神一帶評價最高的動漫店。",
  "notes": "在天神隔一條的大名（グランドビル 1F・2F；2F 是 BL・少女漫畫、cosplay、同人誌與偶像周邊），從福岡PARCO 步行約 5 分。約 12:00–20:00。⚠️ 是二手店，價格與品項每天不同，想找特定東西不一定有。",
  "hours": "12:00–20:00",
  "duration": "30–45 分",
  "coord_status": "google",
  "lat": 33.5901747,
  "lng": 130.3937289
 },
 {
  "name": "クレヨンしんちゃんオフィシャルショップ アクションデパート",
  "name_zh": "蠟筆小新官方商店 Action Department",
  "name_ja": "クレヨンしんちゃんオフィシャルショップ アクションデパート",
  "category": "動漫",
  "city": "福岡",
  "area": "中央區・天神",
  "activities": [
   "蠟筆小新官方常設店",
   "九州初常設店",
   "福岡PARCO 本館7F"
  ],
  "reason": "福岡PARCO 官方頁確認為「九州初となる常設オフィシャルショップ」，以野原一家常去的アクションデパート為概念。",
  "notes": "福岡PARCO 官方頁確認：本館7F、全館 10:00–20:30、電話 092-235-7279。與草帽商店同層。",
  "hours": "10:00–20:30",
  "duration": "20–30 分",
  "coord_status": "official",
  "lat": 33.590796,
  "lng": 130.398607
 },
 {
  "name": "三麗鷗 博多阪急店",
  "name_ja": "サンリオ 博多阪急店",
  "category": "動漫",
  "city": "福岡",
  "area": "博多區・博多站",
  "activities": [
   "凱蒂貓與酷洛米商品",
   "百貨內專櫃"
  ],
  "reason": "博多站內博多阪急 7F 的三麗鷗專櫃，位置最方便——回程日在站內買伴手禮時順手就逛到。",
  "notes": "⚠️ 是百貨專櫃、規模小（Google 評論常提到「很小一櫃」），要買齊建議去天神地下街店或運河城的 Sanrio Gallery。約 10:00–20:00。",
  "hours": "10:00–20:00",
  "duration": "15–20 分",
  "coord_status": "google",
  "lat": 33.5893859,
  "lng": 130.4200143
 },
 {
  "name": "三麗鷗 天神地下街店",
  "name_ja": "サンリオ 天神地下街店",
  "category": "動漫",
  "city": "福岡",
  "area": "中央區・天神",
  "activities": [
   "凱蒂貓・酷洛米・美樂蒂",
   "地下街店・不用出地面"
  ],
  "reason": "天神地下街裡的三麗鷗店，2025/9 才重新開幕。2/10 會逛天神地下街，這家完全零繞路，而且 2 月天神地面很冷，地下街最舒服。",
  "notes": "⚠️ 在地下街「東 2 番街 304 号」，位置偏後段，Google 評論有人反映定位跟實際入口有落差，進地下街後看指標找「東 2 番街」。約 10:00–20:00。",
  "hours": "10:00–20:00",
  "duration": "20–30 分",
  "coord_status": "google",
  "lat": 33.5914372,
  "lng": 130.3986175
 },
 {
  "name": "三麗鷗角色夢幻樂園",
  "name_ja": "サンリオキャラクターズ ドリーミングパーク",
  "category": "動漫",
  "city": "福岡",
  "area": "中央區・地行濱",
  "activities": [
   "三麗鷗室內主題設施",
   "拍照打卡空間",
   "限定商品店"
  ],
  "reason": "2023 年開幕的三麗鷗室內主題設施，在福岡巨蛋旁的 BOSS E・ZO FUKUOKA 7F。是九州除了大分ハーモニーランド 以外唯一的三麗鷗「樂園型」設施，而且全室內，2 月天氣差也不受影響。",
  "notes": "7F 入場免費，付費體驗另購。11:00 為預計到館時間，先查當日日曆。",
  "hours": "2/10 官票區間 11:00–19:00，體驗名額與最終受理待確認。",
  "duration": "1.5–2 小時",
  "coord_status": "google",
  "lat": 33.5950969,
  "lng": 130.3637518,
  "sources": [
   {
    "url": "https://e-zofukuoka.com/schedule/",
    "checked": "2026-12-18"
   },
   {
    "url": "https://e-zofukuoka.com/dreamingpark/",
    "checked": "2026-12-18"
   },
   {
    "url": "https://e-zofukuoka.com/news/sanrio/2023102524072/",
    "checked": "2026-12-18"
   }
  ],
  "review": [
   {
    "id": "R51",
    "visit": "2027-02-10三 11:00",
    "grade": "票",
    "checked": "2026-12-19",
    "evidence": "BOSS E・ZO 7F，官票共通券 1 枚選 2/10 顯示 11:00–19:00。免費入場，付費體驗券限當日，營業表僅至 1/31",
    "caution": "2/1 及當天查 7F，末售與末玩未證。11:00 先逛，排隊太久只看商店，12:15 下樓。",
    "urls": [
     "https://ticket.e-zofukuoka.com/#/",
     "https://e-zofukuoka.com/dreamingpark/",
     "https://e-zofukuoka.com/schedule/"
    ],
    "scope": "官票區間"
   }
  ]
 },
 {
  "name": "實物大 ν 鋼彈立像",
  "name_ja": "実物大νガンダム立像",
  "category": "動漫",
  "city": "福岡",
  "area": "博多區・那珂（ららぽーと福岡）",
  "activities": [
   "24.8m 實物大 RX-93ff ν 鋼彈",
   "免費、24 小時可看",
   "夜間點燈與演出"
  ],
  "reason": "⭐ 全九州最強的動漫地標：24.8 公尺高的實物大 ν 鋼彈立像，全世界唯一一座。4.6★、15,176 則評論——福岡動漫類評價最高的地點，而且完全免費、24 小時都在。",
  "notes": "ららぽーと福岡戶外廣場。冬季燈光 2026/11/27–2027/2/28 17:00–21:00，18:00 為晝演出，當日查異動。",
  "price": "免費",
  "hours": "冬燈2026/11/27–2027/2/28為17:00–21:00。通常18時晝演無投影。",
  "duration": "30 分（單看立像）／2 小時（含鋼彈公園）",
  "coord_status": "google",
  "lat": 33.5657052,
  "lng": 130.4412874,
  "sources": [
   {
    "url": "https://mitsui-shopping-park.com/lalaport/fukuoka/event/3702763.html",
    "checked": "2026-12-16"
   },
   {
    "url": "https://rx93ff-gundam-statue.jp/",
    "checked": "2026-12-16"
   }
  ],
  "review": [
   {
    "id": "R41",
    "visit": "2027-02-07日 17:45",
    "grade": "公",
    "checked": "2026-12-19",
    "evidence": "冬燈2026/11/27–2027/2/28為17:00–21:00。通常18時晝演無投影",
    "caution": "2/7燈期已列，演出仍可能停。返程不足就只拍照不等夜演",
    "urls": [
     "https://mitsui-shopping-park.com/lalaport/fukuoka/event/3702763.html",
     "https://rx93ff-gundam-statue.jp/"
    ]
   }
  ]
 },
 {
  "name": "寶可夢中心 福岡",
  "name_ja": "ポケモンセンターフクオカ",
  "category": "動漫",
  "city": "福岡",
  "area": "博多區・博多站",
  "activities": [
   "九州唯一的官方寶可夢中心",
   "福岡限定商品",
   "巨大皮卡丘與拍照點"
  ],
  "reason": "九州唯一一家官方 Pokémon Center，就在博多站旁的博多マルイ 2F——從 JR 博多站走過去約 3 分鐘，是整趟行程裡最不用繞路的寶可夢點。",
  "notes": "⚠️ 不在 AMU PLAZA，是隔一棟的「博多マルイ（KITTE 博多）2F」——很多人會走錯。約 10:00–21:00，與博多阪急同一個街區，回程日買伴手禮時一起收掉最順。",
  "hours": "博多マルイ2F每日10:00–21:00。",
  "duration": "30–45 分",
  "coord_status": "google",
  "lat": 33.5890033,
  "lng": 130.4192564,
  "review": [
   {
    "id": "R44",
    "visit": "2027-02-08一 15:40",
    "grade": "通",
    "checked": "2026-12-19",
    "evidence": "博多マルイ2F每日10:00–21:00",
    "caution": "15:40先核臨休與限購入場，勿套JR館",
    "urls": [
     "https://www.pokemon.co.jp/shop/pokecen/fukuoka/"
    ]
   }
  ]
 },
 {
  "name": "福岡麵包超人兒童博物館",
  "name_ja": "福岡アンパンマンこどもミュージアムinモール",
  "category": "動漫",
  "city": "福岡",
  "area": "博多區・中洲川端",
  "activities": [
   "麵包超人室內遊戲區",
   "每日舞台演出",
   "限定商品與果醬爺爺麵包工房"
  ],
  "reason": "博多リバレインモール 5–6F 的麵包超人博物館，全室內。中洲川端站直通，是雨天／冷天的室內備案。",
  "notes": "⚠️ 客群是學齡前小孩，成人動漫迷的滿足度不高（門票約 ¥2,000、含 1 份紀念品）。約 10:00–17:00。位在中洲一帶，時間充裕才加。",
  "ticket": "約 ¥2,000（含紀念品）",
  "hours": "10:00–17:00",
  "duration": "2–3 小時",
  "coord_status": "google",
  "lat": 33.5951049,
  "lng": 130.4058425
 },
 {
  "name": "鋼彈公園福岡",
  "name_ja": "ガンダムパーク福岡",
  "category": "動漫",
  "city": "福岡",
  "area": "博多區・那珂（ららぽーと福岡）",
  "activities": [
   "GUNDAM SIDE-F（鋼彈模型旗艦店）",
   "VS PARK 體感遊戲",
   "namco 遊戲區"
  ],
  "reason": "ν 鋼彈立像旁、ららぽーと福岡モール棟 4F 的鋼彈綜合設施，GUNDAM SIDE-F 是九州最大的鋼彈模型店（4.4★），限定鋼普拉與福岡限定盒繪都在這裡。",
  "notes": "在ららぽーと福岡モール棟 4F（實物大 ν 鋼彈立像在戶外廣場），約 10:00–21:00。⚠️ 商店免費入場，體感遊戲區（VS PARK 等）另收費。",
  "hours": "ららぽーと4F SIDE-F 10:00–21:00，可能限流發券。",
  "duration": "1–1.5 小時",
  "coord_status": "google",
  "lat": 33.5650059,
  "lng": 130.4414037,
  "review": [
   {
    "id": "R40",
    "visit": "2027-02-07日 16:15",
    "grade": "通",
    "checked": "2026-12-19",
    "evidence": "ららぽーと4F SIDE-F 10:00–21:00，可能限流發券",
    "caution": "16:15先看入店規則，非全園統一，排不到即省略",
    "urls": [
     "https://mitsui-shopping-park.com/lalaport/fukuoka/shopguide/2098782.html",
     "https://www.gundam-side-f.net/files/top_popup.php"
    ]
   }
  ]
 },
 {
  "name": "ミッフィー・ワンダースクエア",
  "name_zh": "米飛兔 Wonder Square",
  "name_ja": "ミッフィー・ワンダースクエア",
  "category": "動漫",
  "city": "長崎",
  "area": "佐世保市・豪斯登堡",
  "activities": [
   "豪斯登堡限定 Miffy",
   "角色周邊",
   "季節商品"
  ],
  "reason": "豪斯登堡的 Miffy 主題區，Google 4.3★／45 則；荷蘭主題與角色的結合比一般商品店更有地方性。",
  "notes": "豪斯登堡或季節限定款看庫存，各店、遊具及餐車分開查。",
  "duration": "20–30 分",
  "lat": 33.0844669,
  "lng": 129.788091,
  "coord_status": "google",
  "review": [
   {
    "id": "P110",
    "visit": "2027-02-09二備",
    "grade": "未",
    "checked": "2026-12-19",
    "evidence": "米飛區兩店、故事書、帆船、飛行、餐車及クート均未列 2/9 日表。餐車巧克力杯子蛋糕 2026/12/24–2027/2/25 僅為品項檔期，可停賣或天候店休",
    "caution": "1/15、2/2 及當天逐店查開放、入店限制及停運。午餐前先逛 Bunny Hop Gift 和 My Miffy Boutique，缺貨不跨區追，遊具排隊久就放棄，保留 15:00 登塔目標。食品另核明膠與油脂。",
    "urls": [
     "https://www.huistenbosch.co.jp/shopping/833",
     "https://www.huistenbosch.co.jp/shopping/832",
     "https://www.huistenbosch.co.jp/enjoy/828",
     "https://www.huistenbosch.co.jp/enjoy/826",
     "https://www.huistenbosch.co.jp/enjoy/825",
     "https://www.huistenbosch.co.jp/gourmet/814",
     "https://www.huistenbosch.co.jp/shopping/728",
     "https://www.huistenbosch.co.jp/opentime/facility/",
     "https://www.huistenbosch.co.jp/miffy/miffywondersquare/",
     "https://www.huistenbosch.co.jp/event/miffy/2027/"
    ],
    "scope": "當日未證"
   }
  ],
  "hours": "米飛區商店、遊具與餐車各自公告，2/9 時段查不到，出發前自行確認。2027 慶典 3/6 起。"
 },
 {
  "name": "武雄溫泉 樓門・元湯",
  "name_zh": "武雄溫泉 樓門・元湯",
  "name_ja": "武雄温泉 楼門",
  "category": "溫泉",
  "city": "佐賀",
  "area": "武雄市",
  "winter": true,
  "activities": [
   "1915 年朱紅樓門（重要文化財）",
   "元湯（百年公共浴場）"
  ],
  "reason": "辰野金吾設計的朱紅樓門，旁邊的元湯是仍在營業的百年公共浴場，泡湯只要 ¥500 上下。",
  "notes": "若想在武雄溫泉停留 1–2 小時，這裡是最順的選擇。",
  "ticket": "元湯約 ¥500",
  "hours": "06:30–21:00",
  "duration": "1–1.5 小時",
  "coord_status": "nominatim",
  "lat": 33.196279,
  "lng": 130.014693
 },
 {
  "name": "下ん湯（金鱗湖畔共同浴場）",
  "name_zh": "下之湯（金鱗湖畔共同浴場）",
  "name_ja": "下ん湯",
  "category": "溫泉",
  "city": "大分",
  "area": "由布市・金鱗湖",
  "price": "¥300",
  "duration": "30 分",
  "reason": "金鱗湖畔的百年共同浴場，茅草屋頂、湖光就在窗外——旅館之外想多泡一個湯的首選。",
  "notes": "⚠️ 混浴（男女共用），無人管理、投錢入箱自助入浴，更衣空間極簡。不介意的話這是由布院最有味道的湯。",
  "lat": 33.267266,
  "lng": 131.369088,
  "coord_status": "nominatim",
  "hours": "10:00–22:00，晨霧時段未開放",
  "sources": [
   {
    "url": "https://www.visit-oita.jp/spots/detail/4353",
    "checked": "2026-12-16"
   }
  ]
 },
 {
  "name": "乙丸溫泉館",
  "name_ja": "乙丸温泉館",
  "category": "溫泉",
  "city": "大分",
  "area": "由布市・由布院站周邊",
  "price": "¥300",
  "duration": "30 分",
  "reason": "由布院站附近的公共浴場，男女分浴。",
  "notes": "⚠️ 座標是「由布院站周邊」的區域概略位置（OSM 查不到節點），到現場請用 popup 的 Google Maps 連結導航。男女分浴。",
  "lat": 33.264149,
  "lng": 131.358195,
  "coord_status": "google",
  "area_center": "湯布院",
  "hours": "06:30–22:00，每月第三個週四休",
  "sources": [
   {
    "url": "https://www.city.yufu.oita.jp/kankou/onsen/onsen_cate1_1/otomaru/",
    "checked": "2026-12-16"
   }
  ]
 },
 {
  "name": "黑川溫泉",
  "name_ja": "黒川温泉",
  "category": "溫泉",
  "city": "熊本",
  "area": "南小國町",
  "winter": true,
  "activities": [
   "入湯手形（3 湯巡禮）",
   "雜木林裡的露天風呂",
   "冬季雪景"
  ],
  "reason": "九州最有氣氛的溫泉聚落，整個村子當成一間旅館經營，入湯手形可巡三家露天風呂。",
  "notes": "⚠️ 博多搭高速巴士約 2 小時 40 分–3 小時，且班次少；JR 到不了。若要去必須住一晚，會多一次換宿。",
  "ticket": "入湯手形約 ¥1,500",
  "duration": "住 1 晚",
  "coord_status": "overpass",
  "lat": 33.077713,
  "lng": 131.141938
 },
 {
  "name": "指宿 砂蒸溫泉",
  "name_ja": "指宿 砂むし温泉",
  "category": "溫泉",
  "city": "鹿兒島",
  "area": "指宿市",
  "winter": true,
  "activities": [
   "天然砂蒸風呂",
   "海岸線砂浴"
  ],
  "reason": "世界少見的天然砂蒸溫泉，躺在海邊被熱砂埋起來，冬天最舒服。",
  "notes": "鹿兒島中央搭觀光列車「指宿のたまて箱」約 50 分（需指定席預約）；約 ¥1,100。",
  "ticket": "約 ¥1,100",
  "hours": "08:30–20:30",
  "duration": "1.5 小時",
  "coord_status": "nominatim",
  "lat": 31.229794,
  "lng": 130.651914
 },
 {
  "name": "AMU PLAZA 小倉",
  "name_ja": "アミュプラザ小倉",
  "category": "購物",
  "city": "北九州",
  "area": "北九州市・小倉",
  "activities": [
   "小倉站直結",
   "西館＋東館",
   "漫畫博物館同棟"
  ],
  "reason": "小倉站直結的購物中心，2/4 有空再逛，北九州市漫畫博物館在あるあるCity。",
  "notes": "約 10:00–20:00。",
  "hours": "10:00–20:00",
  "duration": "1–1.5 小時",
  "lat": 33.886673,
  "lng": 130.881887,
  "coord_status": "nominatim"
 },
 {
  "name": "カモンワーフ",
  "name_zh": "Kamon Wharf 唐戶碼頭",
  "name_ja": "カモンワーフ",
  "category": "購物",
  "city": "北九州",
  "area": "下關市・唐戶",
  "activities": [
   "下關紀念品",
   "河豚主題商品",
   "包裝海產"
  ],
  "reason": "唐戶市場旁的集中購物與休息點，Google 3.8★／2,406 則；不必追單店即可補買下關商品。",
  "notes": "商場本身不是核心景點，控制在 15–20 分；冷藏生鮮與肉類加工品不建議帶回台灣。",
  "hours": "09:00–23:00",
  "duration": "15–20 分",
  "lat": 33.9561267,
  "lng": 130.9441315,
  "coord_status": "google"
 },
 {
  "name": "旦過市場",
  "name_ja": "旦過市場",
  "category": "購物",
  "city": "北九州",
  "area": "北九州市",
  "activities": [
   "北九州的廚房",
   "糠漬（ぬか炊き）",
   "小倉在地小吃"
  ],
  "reason": "小倉的百年市場，被稱作「北九州的廚房」；名物是青花魚糠漬。",
  "notes": "選一樣小吃，先確認高湯及炸油。",
  "duration": "1 小時",
  "coord_status": "nominatim",
  "lat": 33.881162,
  "lng": 130.879482,
  "hours": "縣官旅約10:00–18:00，休息與營業逐攤不同。",
  "sources": [
   {
    "url": "https://www.tangaichiba.jp/",
    "checked": "2026-12-16"
   }
  ],
  "review": [
   {
    "id": "R18",
    "visit": "2027-02-04四 13:05",
    "grade": "通",
    "checked": "2026-12-19",
    "evidence": "縣官旅約10:00–18:00，休息與營業逐攤不同",
    "caution": "13:05只排巡場，先查搬遷及在營攤位",
    "urls": [
     "https://www.crossroadfukuoka.jp/spot/13182",
     "https://tangaichiba.jp/"
    ]
   }
  ]
 },
 {
  "name": "海峡プラザ",
  "name_zh": "海峽廣場",
  "name_ja": "海峡プラザ",
  "category": "購物",
  "city": "北九州",
  "area": "門司區・門司港",
  "activities": [
   "門司港香蕉商品",
   "燒咖哩調理包",
   "門司港復古紀念品"
  ],
  "reason": "門司港復古區核心的集中購物點，Google 4.0★／2,336 則；比追單店有效率。",
  "notes": "與唐戶市場／カモンワーフ的地方商品不同；只買門司港限定品，避免一般九州餅乾重複。",
  "hours": "10:00–20:00",
  "duration": "15–20 分",
  "lat": 33.9457408,
  "lng": 130.9635371,
  "coord_status": "google",
  "sources": [
   {
    "url": "https://www.kaikyo-plaza.com/floor-guide/bana1/",
    "checked": "2026-12-19"
   },
   {
    "url": "https://www.kaikyo-plaza.com/floor-guide/mojikoretrokashikan/",
    "checked": "2026-12-19"
   }
  ]
 },
 {
  "name": "湖月堂 本店",
  "name_ja": "湖月堂 本店",
  "category": "購物",
  "city": "北九州",
  "area": "小倉北區・魚町",
  "activities": [
   "小倉地方銘菓",
   "盒裝和菓子",
   "正式伴手禮"
  ],
  "reason": "魚町動線上的小倉地方銘菓本店，Google 4.2★／704 則；適合買耐放、可送人的盒裝伴手禮。",
  "notes": "與シロヤ分工：シロヤ現吃、湖月堂帶走。",
  "hours": "09:00–19:00",
  "duration": "10–15 分",
  "lat": 33.8854278,
  "lng": 130.8807127,
  "coord_status": "google"
 },
 {
  "name": "湯之坪街道",
  "name_ja": "湯の坪街道",
  "category": "購物",
  "city": "大分",
  "area": "由布市",
  "activities": [
   "伴手禮與雜貨店",
   "金賞可樂餅（肉餡與豬源未確認）・布丁・霜淇淋",
   "Floral Village"
  ],
  "reason": "由布院駅到金鱗湖之間的主街，兩側都是小店與小吃，是由布院最熱鬧的一段。",
  "notes": "2/1 短逛，2/2 甜點擇一，14:35 前上車。先查各店臨休。",
  "duration": "1.5 小時",
  "lat": 33.266092,
  "lng": 131.363212,
  "coord_status": "nominatim",
  "verification": {
   "url": "https://yufuin.gr.jp/spot/spot-1277/",
   "checked": "2026-12-19",
   "schedule_scope": "街區",
   "visits": [
    {
     "date": "2/1",
     "time": "14:10",
     "announced": "",
     "usual": "花卉村 09:30–17:30",
     "pending": "當日開店與寄物進度"
    },
    {
     "date": "2/2",
     "time": "13:00",
     "announced": "",
     "usual": "花卉村 09:30–17:30，B-speak 10:00–17:00（不定休），Milch 本店 10:30–17:30。SNOOPY 冬季商店 09:30–17:00，茶屋 10:00–16:30，午餐末單 15:30、咖啡末單 16:00。",
     "pending": "各店臨休及售完狀況"
    }
   ]
  },
  "hours": "街道無統一時段。花卉村 09:30–17:30，B-speak 10:00–17:00（不定休），Milch 本店 10:30–17:30。SNOOPY 冬季商店 09:30–17:00，茶屋 10:00–16:30，午餐末單 15:30、咖啡末單 16:00。",
  "sources": [
   {
    "url": "https://yufuin.gr.jp/spot/spot-1277/",
    "checked": "2026-12-19"
   },
   {
    "url": "https://floral-village.com/about",
    "checked": "2026-12-19"
   },
   {
    "url": "https://www.b-speak.net/",
    "checked": "2026-12-19"
   },
   {
    "url": "https://www.milch-japan.co.jp/shops/",
    "checked": "2026-12-19"
   },
   {
    "url": "https://www.snoopychaya.jp/",
    "checked": "2026-12-19"
   }
  ]
 },
 {
  "name": "由布院 由布見通り",
  "name_zh": "由布院 由布見通",
  "name_ja": "由布院 由布見通り",
  "category": "購物",
  "city": "大分",
  "area": "由布市",
  "activities": [
   "由布院站前主街",
   "正對由布岳的街景",
   "工藝與伴手禮店"
  ],
  "reason": "由布院站正前方的街道，正對由布岳，是湯之坪街道以外的另一條動線，人明顯比湯之坪少。",
  "notes": "多數店 09:00–17:30。",
  "duration": "40 分",
  "coord_status": "google",
  "lat": 33.264966,
  "lng": 131.358709
 },
 {
  "name": "お菓子の香梅 熊本城香梅庵",
  "name_zh": "菓子之香梅 熊本城香梅庵",
  "name_ja": "お菓子の香梅 熊本城香梅庵",
  "category": "購物",
  "city": "熊本",
  "area": "熊本市・城彩苑",
  "activities": [
   "熊本銘菓",
   "盒裝和菓子",
   "正式伴手禮"
  ],
  "reason": "熊本城旁的地方銘菓店，Google 4.3★／219 則；適合買耐放、可送人的熊本伴手禮。",
  "notes": "與くまモンスクエア分工：香梅庵買食品，部長辦公室買官方限定周邊。",
  "hours": "09:00–18:00",
  "duration": "10–15 分",
  "lat": 32.8039288,
  "lng": 130.7037358,
  "coord_status": "google"
 },
 {
  "name": "上通・下通商店街",
  "name_zh": "上通・下通商店街",
  "name_ja": "上通・下通アーケード商店街",
  "category": "購物",
  "city": "熊本",
  "area": "熊本市中央區",
  "activities": [
   "九州最長的有頂棚商店街",
   "在地老舖與餐廳",
   "雨天也能逛"
  ],
  "reason": "下通與上通合計超過 1 公里的拱廊商店街，是熊本市中心的主軸——熊本城下來、吃飯、買伴手禮都在這一條上。",
  "notes": "多數店 10:00–20:00。⚠️ 個別店家定休不一。全程有頂棚，下雨天最好的備案。",
  "price": "免費",
  "duration": "60 分",
  "coord_status": "nominatim",
  "lat": 32.801142,
  "lng": 130.708492
 },
 {
  "name": "櫻之馬場 城彩苑",
  "name_ja": "桜の馬場 城彩苑",
  "category": "購物",
  "city": "熊本",
  "area": "熊本市",
  "activities": [
   "江戶風商店街",
   "熊本鄉土料理",
   "湧湧座（歷史文化體驗）"
  ],
  "reason": "熊本城下的重現街區，一次吃齊馬肉、太平燕、辛子蓮根等熊本名物。",
  "hours": "09:00–18:00",
  "duration": "1–1.5 小時",
  "coord_status": "google",
  "lat": 32.803671,
  "lng": 130.703756
 },
 {
  "name": "#FR2 福岡",
  "name_ja": "#FR2 福岡",
  "category": "購物",
  "city": "福岡",
  "area": "中央區・大名",
  "activities": [
   "兔頭 T",
   "地區限定款"
  ],
  "reason": "★★ 各店常有地區限定圖案，福岡限定款只有這裡買得到。",
  "duration": "15 分",
  "coord_status": "google",
  "lat": 33.586524,
  "lng": 130.39704,
  "source": "PTT Street_Style 板推薦整理",
  "address": "福岡県福岡市中央区大名1-1-3 石井ビル 1階 101",
  "hours": "週一–週日 11:00–20:00"
 },
 {
  "name": "1834 FUKUOKA",
  "name_ja": "1834",
  "category": "購物",
  "city": "福岡",
  "area": "博多區・博多站前",
  "activities": [
   "LIGHT YEARS 同體系",
   "預約制空間"
  ],
  "reason": "LIGHT YEARS 體系的預約制空間。",
  "notes": "⚠️ 需事前向 LIGHT YEARS 預約才能入場。Google 上查不到 1834 的獨立點位，這個圖釘是 LIGHT YEARS 本店的位置——請以預約時對方給的地址為準。",
  "duration": "30–45 分",
  "coord_status": "google",
  "lat": 33.589675,
  "lng": 130.41361,
  "source": "PTT Street_Style 板推薦整理",
  "address": "福岡県福岡市博多区博多駅前3-30-5",
  "hours": "週一–週日 11:00–19:00"
 },
 {
  "name": "Artwork Fukuoka",
  "name_ja": "artwork",
  "category": "購物",
  "city": "福岡",
  "area": "中央區・今泉",
  "activities": [
   "Factory-market 的女裝線",
   "與 DICE&DICE 同區"
  ],
  "reason": "★★★★★ Factory-market 的女裝店，和 DICE&DICE 在同一區域，順路。",
  "notes": "🗓 定休：週三　店名很通用，導航請認地址不要只認店名。",
  "duration": "20–30 分",
  "coord_status": "google",
  "lat": 33.58544,
  "lng": 130.396414,
  "source": "PTT Street_Style 板推薦整理",
  "address": "福岡県福岡市中央区今泉2-5-11 カンファービル 1F",
  "hours": "週一–週二 12:00–19:30｜週四–週五 12:00–19:30｜週六–週日 11:00–19:30｜週三休"
 },
 {
  "name": "BAPE STORE 福岡",
  "name_ja": "BAPE STORE FUKUOKA",
  "category": "購物",
  "city": "福岡",
  "area": "中央區・大名",
  "activities": [
   "A Bathing Ape",
   "鯊魚帽 T"
  ],
  "reason": "★★★ 經典猿人頭，日本本地價與台灣代理價差距大。",
  "duration": "20–30 分",
  "coord_status": "google",
  "lat": 33.587119,
  "lng": 130.39485,
  "source": "PTT Street_Style 板推薦整理",
  "address": "福岡県福岡市中央区大名1-11-28",
  "hours": "週一–週日 11:00–19:00"
 },
 {
  "name": "BILLYS 福岡",
  "name_ja": "BILLYS ENT 福岡店",
  "category": "購物",
  "city": "福岡",
  "area": "中央區・大名",
  "activities": [
   "老牌連鎖鞋店",
   "與 UPTOWN、#FR2 緊鄰"
  ],
  "reason": "★★ 球鞋連鎖老店，和 UPTOWN、#FR2 就在隔壁，三家一起掃最省時間。",
  "duration": "15–20 分",
  "coord_status": "google",
  "lat": 33.586533,
  "lng": 130.397208,
  "source": "PTT Street_Style 板推薦整理",
  "address": "福岡県福岡市中央区大名1-1-2",
  "hours": "週一–週日 11:00–20:00"
 },
 {
  "name": "BIOTOP 福岡",
  "name_ja": "BIOTOP FUKUOKA",
  "category": "購物",
  "city": "福岡",
  "area": "中央區・赤坂",
  "activities": [
   "GUIDI／The Row",
   "HYKE／AURALEE",
   "植物＋咖啡"
  ],
  "reason": "板友評 ★（私心 5 星）：服飾選貨＋植物＋咖啡的複合空間，逛累了可以直接在裡面吃下午茶。",
  "notes": "與工藝風向相鄰。",
  "duration": "45–60 分",
  "coord_status": "google",
  "lat": 33.582698,
  "lng": 130.382143,
  "source": "PTT Street_Style 板推薦整理",
  "address": "福岡県福岡市中央区赤坂2-6-30 2F",
  "hours": "週一–週日 10:00–19:00"
 },
 {
  "name": "Chrome Hearts 福岡",
  "name_ja": "クロムハーツ 福岡",
  "category": "購物",
  "city": "福岡",
  "area": "中央區・大名",
  "activities": [
   "銀飾之王",
   "大名旗艦店"
  ],
  "reason": "★★★ 大名旗艦店（大丸東館 2F 另有櫃位）。",
  "notes": "⚠️ 人氣款需預約或抽選，直接走進去多半只能看不能買。",
  "duration": "20–30 分",
  "coord_status": "google",
  "lat": 33.587492,
  "lng": 130.39608,
  "source": "PTT Street_Style 板推薦整理",
  "address": "福岡県福岡市中央区大名1-14-8 バルビゾン93",
  "hours": "週一–週五 12:00–20:00｜週六–週日 11:00–20:00"
 },
 {
  "name": "Comme des Garçons 福岡",
  "name_ja": "コムデギャルソン 福岡",
  "category": "購物",
  "city": "福岡",
  "area": "中央區・天神",
  "activities": [
   "CdG 全線",
   "建築式店面"
  ],
  "reason": "★★★★★ 板友特別點名店面外觀極具設計感，鄰近 NEPENTHES。",
  "notes": "⚠️ 板友文中「鄰近 NEPENTHES」的博多駅前獨立店，Google 已標示永久歇業；這裡指的是目前營業中的天神店（天神1-12-20）。岩田屋本館 1F 另有 COMME des GARÇONS POCKET 櫃位。",
  "duration": "30–40 分",
  "coord_status": "google",
  "lat": 33.592192,
  "lng": 130.399528,
  "source": "PTT Street_Style 板推薦整理",
  "address": "福岡県福岡市中央区天神1-12-20 日之出天神ビルディング",
  "hours": "週一–週日 10:00–20:00"
 },
 {
  "name": "DESCENTE 福岡",
  "name_ja": "DESCENTE 福岡",
  "category": "購物",
  "city": "福岡",
  "area": "中央區・天神",
  "activities": [
   "ALLTERRAIN 支線",
   "水沢羽絨"
  ],
  "reason": "★★★ 日本頂級機能品牌，主推 ALLTERRAIN；水沢ダウン 冬天在福岡買正是當季。",
  "duration": "20–30 分",
  "coord_status": "google",
  "lat": 33.590739,
  "lng": 130.399967,
  "source": "PTT Street_Style 板推薦整理",
  "address": "福岡県福岡市中央区天神1-11-11 ONE FUKUOKA BLDG 4F",
  "hours": "週一–週五 11:00–20:00｜週六–週日 10:00–20:00"
 },
 {
  "name": "DICE & DICE",
  "name_ja": "DICE&DICE",
  "category": "購物",
  "city": "福岡",
  "area": "中央區・今泉",
  "activities": [
   "Graphpaper",
   "YAECA／BATONER",
   "New Balance TDS 店中店"
  ],
  "reason": "★★★★★ 天神一帶最完整的日系選貨店，Graphpaper、YAECA、BATONER 都在同一層；店內還有 New Balance TDS 店中店與 Wounderkammer。",
  "notes": "同一區塊還有 Factory-market 與 Artwork，可以一次逛完。",
  "duration": "40–60 分",
  "coord_status": "google",
  "lat": 33.585262,
  "lng": 130.396522,
  "source": "PTT Street_Style 板推薦整理",
  "address": "福岡県福岡市中央区今泉2-1-43 DXD bldg 1F&2F",
  "hours": "週一–週四 13:00–18:00｜週五 13:00–19:00｜週六 12:00–19:00｜週日 12:00–18:00"
 },
 {
  "name": "Drug Eleven 博多站前店",
  "name_ja": "ドラッグイレブン 博多駅前店",
  "name_zh": "Drug Eleven 博多站前店",
  "category": "購物",
  "city": "福岡",
  "area": "博多區・博多站前",
  "activities": [
   "24 小時營業",
   "藥妝・日用品",
   "免稅"
  ],
  "reason": "24 小時營業。半夜臨時要買藥、隱形眼鏡藥水、暖暖包就是這家。3.9 分／106 則評論。",
  "notes": "九州在地連鎖。規模與品項比大國小，價格也偏一般行情；優點純粹是近＋不打烊。深夜只有部分櫃檯開放。",
  "hours": "24 小時",
  "duration": "20 分",
  "coord_status": "google",
  "lat": 33.5880911,
  "lng": 130.4207764
 },
 {
  "name": "F.I.L. FUKUOKA（visvim）",
  "name_ja": "F.I.L. FUKUOKA",
  "category": "購物",
  "city": "福岡",
  "area": "中央區・赤坂",
  "activities": [
   "visvim 專賣",
   "木質店裝"
  ],
  "reason": "★★★ visvim 直營，店內木質地板與陳列本身就值得進去看一眼。",
  "duration": "20–30 分",
  "coord_status": "google",
  "lat": 33.58361,
  "lng": 130.386099,
  "source": "PTT Street_Style 板推薦整理",
  "address": "福岡県福岡市中央区赤坂3-8-26 赤坂エクセル 1F",
  "hours": "週一–週日 11:00–19:00"
 },
 {
  "name": "Factory - market",
  "name_ja": "Factory-market",
  "category": "購物",
  "city": "福岡",
  "area": "中央區・今泉",
  "activities": [
   "FreshService／DAIWA PIER39",
   "AURALEE／Goldwin",
   "nonnative／RAMIDUS"
  ],
  "reason": "★★★★★ 機能與都會日常的交集：FreshService、DAIWA PIER39、AURALEE、Goldwin、nonnative、RAMIDUS 選得很齊。",
  "notes": "女裝在同體系的 Artwork。",
  "duration": "40–60 分",
  "coord_status": "google",
  "lat": 33.585723,
  "lng": 130.396768,
  "source": "PTT Street_Style 板推薦整理",
  "address": "福岡県福岡市中央区今泉2-5-4",
  "hours": "週一–週五 12:00–19:30｜週六–週日 11:00–19:30"
 },
 {
  "name": "HIGHTIDE STORE 福岡",
  "name_ja": "ハイタイドストア",
  "category": "購物",
  "city": "福岡",
  "area": "中央區・白金",
  "activities": [
   "Penco 文具",
   "Pake 聯名配件",
   "自社直營"
  ],
  "reason": "★★（文具迷 5 星）：Penco 母公司的直營店，文具與雜貨的大本營，伴手禮好挑又輕。",
  "notes": "適合安排在回程前買伴手禮。",
  "duration": "30–40 分",
  "coord_status": "google",
  "lat": 33.578948,
  "lng": 130.405768,
  "source": "PTT Street_Style 板推薦整理",
  "address": "福岡県福岡市中央区白金1-8-28 ハイタイド",
  "hours": "週一–週日 11:00–19:00"
 },
 {
  "name": "HOODS FUKUOKA",
  "name_ja": "HOODS FUKUOKA",
  "category": "購物",
  "city": "福岡",
  "area": "中央區・大名",
  "activities": [
   "WTAPS",
   "NEIGHBORHOOD"
  ],
  "reason": "★★★ WTAPS／NEIGHBORHOOD 正規取扱店，兩個牌子在台灣加價幅度大，在這裡買最實在。",
  "notes": "熱門單品開季就完售，別期待撿貨。",
  "duration": "20–30 分",
  "coord_status": "google",
  "lat": 33.587233,
  "lng": 130.395082,
  "source": "PTT Street_Style 板推薦整理",
  "address": "福岡県福岡市中央区大名1-11-27",
  "hours": "週一–週日 11:00–19:00"
 },
 {
  "name": "HUES",
  "name_ja": "HUES",
  "category": "購物",
  "city": "福岡",
  "area": "中央區・警固",
  "activities": [
   "Yohji Yamamoto",
   "Maison Margiela",
   "ACRONYM／Bagjack"
  ],
  "reason": "★★★★★ 福岡的機能／暗黑先鋒重鎮，Yohji、Margiela、ACRONYM、Bagjack 同店並列，是這份清單裡風格最強烈的一家。",
  "notes": "高單價店，試穿建議留時間。",
  "duration": "30–45 分",
  "coord_status": "google",
  "lat": 33.585159,
  "lng": 130.393608,
  "source": "PTT Street_Style 板推薦整理",
  "address": "福岡県福岡市中央区警固1-15-28",
  "hours": "週一 11:00–19:00｜週二 11:00–20:00｜週三–週日 11:00–19:00"
 },
 {
  "name": "KAPITAL 福岡",
  "name_ja": "KAPITAL 福岡",
  "category": "購物",
  "city": "福岡",
  "area": "中央區・大名",
  "activities": [
   "重水洗工藝",
   "刺子／襤褸",
   "民族圖騰"
  ],
  "reason": "★★★★ 日系經典重水洗工藝品牌，實品的織法與洗色一定要現場看才知道差別。",
  "duration": "30–40 分",
  "coord_status": "google",
  "lat": 33.586613,
  "lng": 130.39457,
  "source": "PTT Street_Style 板推薦整理",
  "address": "福岡県福岡市中央区大名1-3-42 ローズマンション大名 1F",
  "hours": "週一–週日 11:00–20:00"
 },
 {
  "name": "Kaddish",
  "name_ja": "Kaddish",
  "category": "購物",
  "city": "福岡",
  "area": "中央區・大名",
  "activities": [
   "WACKO MARIA",
   "OLD JOE"
  ],
  "reason": "★★★★ 主打 WACKO MARIA 與 OLD JOE，風格集中、不雜。",
  "duration": "20–30 分",
  "coord_status": "google",
  "lat": 33.586249,
  "lng": 130.395552,
  "source": "PTT Street_Style 板推薦整理",
  "address": "福岡県福岡市中央区大名1-1-22 1F",
  "hours": "週一–週日 12:00–20:00"
 },
 {
  "name": "LIGHT YEARS",
  "name_ja": "LIGHT YEARS",
  "category": "購物",
  "city": "福岡",
  "area": "博多區・博多站前",
  "activities": [
   "各國民藝",
   "骨董器物",
   "如博物館般的陳列"
  ],
  "reason": "★★★★★ 宛如骨董博物館的民藝選貨店，同體系還有 MORE LIGHT 與 1834。",
  "notes": "1834 需事前透過 LIGHT YEARS 預約。",
  "duration": "40–60 分",
  "coord_status": "google",
  "lat": 33.589675,
  "lng": 130.41361,
  "source": "PTT Street_Style 板推薦整理",
  "address": "福岡県福岡市博多区博多駅前3-30-5",
  "hours": "博多駅前3-30-5店11:00–19:00不定休。",
  "review": [
   {
    "id": "R12",
    "visit": "2027-02-03三 彈性",
    "grade": "通",
    "checked": "2026-12-19",
    "evidence": "博多駅前3-30-5店11:00–19:00不定休",
    "caution": "勿套清川店，17:15多牛候位優先",
    "urls": [
     "https://light-years.jp/about"
    ]
   }
  ]
 },
 {
  "name": "LOVELESS 福岡",
  "name_ja": "LOVELESS FUKUOKA",
  "category": "購物",
  "city": "福岡",
  "area": "中央區・天神",
  "activities": [
   "Doublet",
   "Needles",
   "South2 West8"
  ],
  "reason": "★★★ 大型選貨店，Doublet、Needles、South2 West8 加自有品牌，一次看到多個牌子。",
  "duration": "30–40 分",
  "coord_status": "google",
  "lat": 33.589627,
  "lng": 130.398413,
  "source": "PTT Street_Style 板推薦整理",
  "address": "福岡県福岡市中央区天神2-10-3 VIORO 2F",
  "hours": "週一–週日 10:00–20:00"
 },
 {
  "name": "Le Labo 福岡",
  "name_ja": "ルラボ 福岡",
  "category": "購物",
  "city": "福岡",
  "area": "中央區・大名",
  "activities": [
   "現調手工香水",
   "瓶身可刻字"
  ],
  "reason": "★★★ 紐約手工慢香水，現場現調、標籤可打上名字與日期，當旅行紀念很合適。",
  "notes": "現調需等 10–15 分鐘。",
  "duration": "30 分",
  "coord_status": "google",
  "lat": 33.587082,
  "lng": 130.395345,
  "source": "PTT Street_Style 板推薦整理",
  "address": "福岡県福岡市中央区大名1-15-24",
  "hours": "週一–週日 11:00–20:00"
 },
 {
  "name": "Loopwheeler 福岡",
  "name_ja": "ループウィラー福岡",
  "category": "購物",
  "city": "福岡",
  "area": "中央區・藥院",
  "activities": [
   "吊編（吊り編み）純棉",
   "衛衣／帽 T 專門"
  ],
  "reason": "板友評 ★★★（私心 5 星）：日本頂級吊編衛衣專門店，福岡直營。買一件當旅行紀念很划算。",
  "notes": "🗓 定休：週二、週三、週四、週五　⚠️ 只有週一、週六、週日營業（週一只開到 17:00）。後方就是 LIVING STEREO，兩家一起排。",
  "duration": "20–30 分",
  "coord_status": "google",
  "lat": 33.582543,
  "lng": 130.392406,
  "source": "PTT Street_Style 板推薦整理",
  "address": "福岡県福岡市中央区薬院2-18-12 財津ビル 1F",
  "hours": "週一 12:00–17:00｜週六–週日 12:00–19:00｜週二、週三、週四、週五休"
 },
 {
  "name": "MARK IS 福岡ももち",
  "name_zh": "MARK IS 福岡百道",
  "name_ja": "マークイズ福岡ももち",
  "category": "購物",
  "city": "福岡",
  "area": "中央區・地行濱",
  "activities": [
   "約 160 間店",
   "與福岡巨蛋相鄰",
   "屋頂庭園"
  ],
  "reason": "百道濱一帶的大型商場，與福岡巨蛋、福岡塔在同一區，可以排成一個下午。",
  "notes": "地鐵唐人町站步行約 10 分。約 10:00–21:00。",
  "hours": "10:00–21:00",
  "duration": "2 小時",
  "lat": 33.592234,
  "lng": 130.364556,
  "coord_status": "google"
 },
 {
  "name": "MORE LIGHT",
  "name_ja": "MORE LIGHT",
  "category": "購物",
  "city": "福岡",
  "area": "中央區・清川",
  "activities": [
   "LIGHT YEARS 同體系",
   "空間陳列最精緻"
  ],
  "reason": "★★★★★ 三間之中空間陳列最講究的一間。",
  "duration": "30–45 分",
  "coord_status": "google",
  "lat": 33.576428,
  "lng": 130.41251,
  "source": "PTT Street_Style 板推薦整理",
  "address": "福岡県福岡市中央区清川3-15-30",
  "hours": "週一–週日 11:00–18:00"
 },
 {
  "name": "Maison (MY) Labo",
  "name_ja": "MAISON MIHARA YASUHIRO",
  "category": "購物",
  "city": "福岡",
  "area": "中央區・赤坂",
  "activities": [
   "MAISON MIHARA YASUHIRO",
   "溶解鞋"
  ],
  "reason": "★★★ 三原康裕的溶解鞋專賣，尺碼與配色比台灣專櫃齊。",
  "notes": "🗓 定休：週三、週四",
  "duration": "20–30 分",
  "coord_status": "google",
  "lat": 33.584262,
  "lng": 130.387487,
  "source": "PTT Street_Style 板推薦整理",
  "address": "東急ドエルアルス1, B, 2-3-6 赤坂 中央区 福岡市 福岡県 810-0042",
  "hours": "週一–週二 12:00–20:00｜週五–週日 12:00–20:00｜週三、週四休"
 },
 {
  "name": "NEPENTHES HAKATA",
  "name_ja": "ネペンテス 博多",
  "category": "購物",
  "city": "福岡",
  "area": "博多區・店屋町",
  "activities": [
   "Needles",
   "Engineered Garments",
   "South2 West8"
  ],
  "reason": "★★★★ 必訪名店：Needles 蝴蝶褲、Engineered Garments、South2 West8 全在這裡，是這份清單在博多側的核心。",
  "notes": "鄰近 Comme des Garçons 福岡，兩家一起排。",
  "duration": "40–60 分",
  "coord_status": "google",
  "lat": 33.596252,
  "lng": 130.41015,
  "source": "PTT Street_Style 板推薦整理",
  "address": "福岡県福岡市博多区店屋町2-28 2F",
  "hours": "店屋町2-28二樓每日11:30–20:00。",
  "review": [
   {
    "id": "R14",
    "visit": "2027-02-03三 彈性",
    "grade": "通",
    "checked": "2026-12-19",
    "evidence": "店屋町2-28二樓每日11:30–20:00",
    "caution": "2/3週三可候選，勿混WOMAN，時間不足略過",
    "urls": [
     "https://nepenthes.co.jp/stores/"
    ]
   }
  ]
 },
 {
  "name": "NIGHTHAWKS",
  "name_ja": "NIGHTHAWKS",
  "category": "購物",
  "city": "福岡",
  "area": "中央區・今泉",
  "activities": [
   "Hender Scheme",
   "_J.L-A.L_／NAMACHEKO",
   "Salomon／Our Legacy"
  ],
  "reason": "板友評 ★★★（私心 5 星）：隱密的店中店，Hender Scheme、Our Legacy、Salomon 這種組合在福岡少見。",
  "notes": "🗓 定休：週三　地址在今泉 2 丁目 3-21，招牌不明顯、要找門牌上樓。",
  "duration": "20–30 分",
  "coord_status": "google",
  "lat": 33.583087,
  "lng": 130.396562,
  "source": "PTT Street_Style 板推薦整理",
  "address": "福岡県福岡市中央区2-3 今泉2-3-21 松永ビル201",
  "hours": "週一–週二 13:00–19:00｜週四–週日 13:00–19:00｜週三休"
 },
 {
  "name": "NYLON（The Real McCoys 福岡店）",
  "name_ja": "ナイロン リアルマッコイズ福岡店",
  "category": "購物",
  "city": "福岡",
  "area": "中央區・大名",
  "activities": [
   "The Real McCoys",
   "美式軍裝復刻",
   "店裝值得看"
  ],
  "reason": "★★★ 板友特別提店裝外觀極美；The Real McCoys 的 A-2、N-1 復刻是日本工藝天花板之一。",
  "notes": "🗓 定休：週三",
  "duration": "20–30 分",
  "coord_status": "google",
  "lat": 33.587469,
  "lng": 130.395216,
  "source": "PTT Street_Style 板推薦整理",
  "address": "福岡県福岡市中央区大名1-14-21",
  "hours": "週一–週二 12:00–20:00｜週四–週日 12:00–20:00｜週三休"
 },
 {
  "name": "ON AIR KEGO",
  "name_ja": "ON AIR KEGO",
  "category": "購物",
  "city": "福岡",
  "area": "中央區・警固",
  "activities": [
   "LTTT",
   "Tomo & Co",
   "Sneeze Magazine"
  ],
  "reason": "★★★★★ 藝術文化取向的服飾店，選件與雜誌陳列都很有觀點。",
  "notes": "⚠️ 板友說「主要五、六、日營業」，但 Google 上是每天 12:00–18:00——兩邊對不上。出發前務必查官方 Instagram 當週公告。",
  "duration": "20–30 分",
  "coord_status": "google",
  "lat": 33.584928,
  "lng": 130.392374,
  "source": "PTT Street_Style 板推薦整理",
  "address": "福岡県福岡市中央区警固1-12-8 2F",
  "hours": "週一–週日 12:00–18:00"
 },
 {
  "name": "ORIHICA 博多運河城店",
  "name_ja": "ORIHICA キャナルシティ博多店",
  "category": "購物",
  "city": "福岡",
  "area": "博多區・運河城",
  "activities": [
   "男女西裝",
   "商務休閒",
   "襯衫・外套・長褲"
  ],
  "reason": "AOKI 旗下的男女商務休閒品牌，在博多運河城北棟 2F，靠櫛田神社前站方向的步道橋入口，進館就能先逛。",
  "notes": "免稅店。AOKI 頁的免稅客 10% 優惠券標示有效至 2027/3/31，結帳前出示，不可併用其他優惠券，修改費與運費不適用。館方頁另列滿 4,389 日圓（含稅）折 500 日圓，不可併用其他優惠，適用商品與期限出發前再確認。免稅先付含稅價，門檻 5,000 日圓，結帳先問計算方式。店內有修改服務，工期與費用未載明。電話 092-710-5988。",
  "address": "福岡県福岡市博多区住吉1-2-1 キャナルシティ博多 ノースビル 2F",
  "hours": "通常 10:00–21:00。定休日與 2027 年 2 月異動未載明，出發前再查。",
  "duration": "20–30 分",
  "website": "https://aoki-global.com/tw/pages/orihica-stores/orihica-canal-city-hakata-store",
  "coord_status": "manual",
  "lat": 33.590819,
  "lng": 130.410558,
  "verification": {
   "url": "https://canalcity.co.jp/shop/detail/10520706?tenant_cd=10520706",
   "checked": "2026-12-26",
   "daily_window": [
    "10:00",
    "21:00"
   ],
   "schedule_scope": "通常時段，定休日與 2 月異動未載明"
  },
  "review": [
   {
    "id": "N138",
    "visit": "2027-02-11四祝 彈性",
    "grade": "通",
    "checked": "2026-12-26",
    "evidence": "館方店鋪頁列北棟（ノースビル）2F，10:00–21:00，免稅店。定休日與 2 月異動未載明。AOKI 頁列免稅客 10% 優惠券至 2027/3/31",
    "caution": "2/10 及當天查館方公告。17:05 還沒進店就略過，最晚 17:15 離開，17:25 前到南棟 B1F。優惠券、免稅與改褲長先問店員。",
    "urls": [
     "https://canalcity.co.jp/shop/detail/10520706?tenant_cd=10520706",
     "https://aoki-global.com/tw/pages/orihica-stores/orihica-canal-city-hakata-store"
    ],
    "scope": "通常資訊"
   }
  ]
 },
 {
  "name": "PORTER 天神地下街店",
  "name_ja": "ポーター 天神地下街",
  "category": "購物",
  "city": "福岡",
  "area": "中央區・天神",
  "activities": [
   "吉田カバン PORTER",
   "日本限定型號"
  ],
  "reason": "★★ 位於天神地下街內，雨天不用出地面；PORTER 日本本地價與台灣差距明顯。",
  "duration": "20–30 分",
  "coord_status": "google",
  "lat": 33.589228,
  "lng": 130.400225,
  "source": "PTT Street_Style 板推薦整理",
  "address": "福岡県福岡市中央区天神2-6-1004 東9-街",
  "hours": "週一–週日 10:00–19:00"
 },
 {
  "name": "SCATOLA",
  "name_ja": "SCATOLA",
  "category": "購物",
  "city": "福岡",
  "area": "糸島市・前原中央",
  "activities": [
   "包包專賣",
   "咖啡店中店"
  ],
  "reason": "ここのき 旁的包包專賣，裡面還有咖啡店中店。",
  "notes": "🗓 定休：週一",
  "duration": "20–30 分",
  "coord_status": "google",
  "lat": 33.56042,
  "lng": 130.201529,
  "source": "PTT Street_Style 板推薦整理",
  "address": "福岡県糸島市前原中央3-9-29",
  "hours": "週二–週五 11:00–16:00｜週一、週六、週日休"
 },
 {
  "name": "SOPH. FUKUOKA",
  "name_ja": "SOPH. FUKUOKA",
  "category": "購物",
  "city": "福岡",
  "area": "中央區・藥院",
  "activities": [
   "SOPHNET.",
   "F.C.Real Bristol",
   "uniform experiment"
  ],
  "reason": "★★★ 清水則之的三條線一次看完，F.C.R.B. 的球衣剪裁值得試穿。",
  "duration": "20–30 分",
  "coord_status": "google",
  "lat": 33.582509,
  "lng": 130.398035,
  "source": "PTT Street_Style 板推薦整理",
  "address": "福岡県福岡市中央区薬院1-12-30",
  "hours": "週一–週日 11:00–19:00"
 },
 {
  "name": "Sports Lab by atmos 博多",
  "name_ja": "Sports Lab by atmos 博多",
  "category": "購物",
  "city": "福岡",
  "area": "博多區・博多站",
  "activities": [
   "球鞋",
   "AMU PLAZA 博多館內"
  ],
  "reason": "★★ 在博多站 AMU PLAZA 內，等車前的零碎時間剛好可以逛。",
  "notes": "Google 上現在的店名是「atmos アミュプラザ博多店」（5F），Sports Lab 已整併進 atmos——找店請用 atmos。",
  "duration": "20 分",
  "coord_status": "google",
  "lat": 33.590427,
  "lng": 130.419949,
  "source": "PTT Street_Style 板推薦整理",
  "address": "福岡県福岡市博多区博多駅中央街1-1 アミュプラザ博多 5F",
  "hours": "週一–週日 10:00–20:00"
 },
 {
  "name": "Sunny 博多駅南（24 小時）",
  "name_ja": "サニー",
  "category": "購物",
  "city": "福岡",
  "area": "博多區・博多站",
  "hours": "24 小時",
  "duration": "20–30 分",
  "reason": "⭐ 24 小時營業，深夜或清晨都能買。西友系，日常品項齊全——住有廚房的房型時最實用的一間。",
  "notes": "座標來自 OSM 門口級節點。",
  "lat": 33.583105,
  "lng": 130.417493,
  "coord_status": "overpass"
 },
 {
  "name": "Supreme 福岡",
  "name_ja": "Supreme 福岡",
  "category": "購物",
  "city": "福岡",
  "area": "中央區・大名",
  "activities": [
   "街頭滑板龍頭",
   "日本限定配色"
  ],
  "reason": "★★★ 日本 Supreme 分店之一。",
  "notes": "⚠️ Google 標示「暫停營業」——出發前務必再確認。　⚠️ drop 日（通常週六）會排隊管制，非 drop 日進出很輕鬆。",
  "duration": "20–30 分",
  "coord_status": "google",
  "lat": 33.587294,
  "lng": 130.396594,
  "source": "PTT Street_Style 板推薦整理",
  "address": "福岡県福岡市中央区大名1-15-35 247ビル 1F",
  "business_status": "CLOSED_TEMPORARILY"
 },
 {
  "name": "TAKAHIROMIYASHITA TheSoloist. 福岡",
  "name_ja": "TAKAHIROMIYASHITATheSoloist. FUKUOKA",
  "category": "購物",
  "city": "福岡",
  "area": "中央區・赤坂",
  "activities": [
   "宮下貴裕",
   "彈鋼琴假人裝置"
  ],
  "reason": "★★★ 店內有彈鋼琴的假人裝置藝術，就算不買也值得走進去。",
  "notes": "⚠️ Google 標示「永久歇業」——出發前務必再確認，可能已經收了。",
  "duration": "20–30 分",
  "coord_status": "google",
  "lat": 33.588011,
  "lng": 130.389451,
  "source": "PTT Street_Style 板推薦整理",
  "address": "福岡県福岡市中央区赤坂1-12-6",
  "business_status": "CLOSED_PERMANENTLY"
 },
 {
  "name": "THE STANDARD MANUAL",
  "name_ja": "THE STANDARD MANUAL",
  "category": "購物",
  "city": "福岡",
  "area": "博多區・住吉",
  "activities": [
   "硬派美式居家",
   "戶外生活雜貨"
  ],
  "reason": "★★★ 硬派美式居家與戶外雜貨，工具感很強。",
  "notes": "🗓 定休：週四",
  "duration": "20–30 分",
  "coord_status": "google",
  "lat": 33.585366,
  "lng": 130.410618,
  "source": "PTT Street_Style 板推薦整理",
  "address": "福岡県福岡市博多区住吉3-9-20 1Ｆ",
  "hours": "週一–週三 11:00–19:00｜週五–週日 11:00–19:00｜週四休"
 },
 {
  "name": "Tigre Brocante",
  "name_ja": "ティグルブロカンテ",
  "category": "購物",
  "city": "福岡",
  "area": "中央區・警固",
  "activities": [
   "藍染",
   "民俗圖騰"
  ],
  "reason": "★★ 繽紛圖騰、藍染與民俗風格，和這條街上的極簡日系是完全另一種路線。",
  "duration": "20 分",
  "coord_status": "google",
  "lat": 33.583512,
  "lng": 130.39169,
  "source": "PTT Street_Style 板推薦整理",
  "address": "福岡県福岡市中央区警固2-3-26",
  "hours": "週一–週五 12:00–19:00｜週六–週日 11:00–19:00"
 },
 {
  "name": "UPTOWN Deluxe 福岡店",
  "name_ja": "UPTOWN Deluxe 福岡店",
  "category": "購物",
  "city": "福岡",
  "area": "中央區・大名",
  "activities": [
   "潮流球鞋",
   "二手／稀有款"
  ],
  "reason": "★★ 球鞋專賣，和 BILLYS 緊鄰。",
  "duration": "15–20 分",
  "coord_status": "google",
  "lat": 33.586532,
  "lng": 130.397137,
  "source": "PTT Street_Style 板推薦整理",
  "address": "福岡県福岡市中央区大名1-1-2-2",
  "hours": "週一–週五 12:00–20:00｜週六 11:00–21:00｜週日 11:00–20:00"
 },
 {
  "name": "Unreal real clothes",
  "name_ja": "Unreal real clothes",
  "category": "購物",
  "city": "福岡",
  "area": "中央區・今泉",
  "activities": [
   "A.PRESSE",
   "VAINL ARCHIVE",
   "Graphpaper"
  ],
  "reason": "★★ 2F 的隱密選貨店，A.PRESSE 在福岡不好找。",
  "notes": "在 2 樓，門面很低調。",
  "duration": "20 分",
  "coord_status": "google",
  "lat": 33.586783,
  "lng": 130.400343,
  "source": "PTT Street_Style 板推薦整理",
  "address": "福岡県福岡市中央区今泉1-13-29 福泉ビル 2F",
  "hours": "週一–週日 11:00–19:00"
 },
 {
  "name": "VIORO",
  "name_ja": "VIORO",
  "category": "購物",
  "city": "福岡",
  "area": "中央區・天神",
  "activities": [
   "UNITED ARROWS",
   "金子眼鏡",
   "BEAMS GOLF"
  ],
  "reason": "★★★ 岩田屋旁的小型商場，金子眼鏡在這裡。",
  "notes": "與岩田屋本店步行 1 分。",
  "duration": "40–60 分",
  "coord_status": "google",
  "lat": 33.589722,
  "lng": 130.398333,
  "source": "PTT Street_Style 板推薦整理",
  "address": "福岡県福岡市中央区天神2-10-3",
  "hours": "週一–週日 10:00–20:00"
 },
 {
  "name": "nanamica 福岡",
  "name_ja": "nanamica FUKUOKA",
  "category": "購物",
  "city": "福岡",
  "area": "中央區・大名",
  "activities": [
   "都市機能美學",
   "THE NORTH FACE PURPLE LABEL"
  ],
  "reason": "★★★ 兼售 The North Face 紫標，紫標在台灣不好買、價差也明顯。",
  "duration": "20–30 分",
  "coord_status": "google",
  "lat": 33.588412,
  "lng": 130.394911,
  "source": "PTT Street_Style 板推薦整理",
  "address": "福岡県福岡市中央区大名2-1-14",
  "hours": "週一–週日 11:00–19:00"
 },
 {
  "name": "ふくや 中洲本店",
  "name_zh": "福屋（ふくや）中洲本店・明太子",
  "name_ja": "ふくや 中洲本店",
  "category": "購物",
  "city": "福岡",
  "area": "博多區",
  "dishes": [
   "辛子明太子",
   "明太子調味料"
  ],
  "reason": "辛子明太子的創始店，伴手禮首選，可試吃比較辣度。",
  "notes": "冷藏品要注意回程時間；機場也有分店但本店品項最全。",
  "hours": "中洲觀光資料平日09:00–22:00無休，2025/12舊店表同。",
  "duration": "30 分",
  "coord_status": "google",
  "lat": 33.592051,
  "lng": 130.408074,
  "review": [
   {
    "id": "R13",
    "visit": "2027-02-03三 彈性",
    "grade": "通",
    "checked": "2026-12-19",
    "evidence": "中洲觀光資料平日09:00–22:00無休，2025/12舊店表同",
    "caution": "缺當期直營確認，試吃未保證，趕時間略過",
    "urls": [
     "https://www.nakasukankou.com/shop/detail/80",
     "https://www.fukuya.com/html/user_data/assets/pdf/news/mise2025_2026_1225%20.pdf#page=1"
    ]
   }
  ]
 },
 {
  "name": "ららぽーと福岡",
  "name_zh": "LaLaport 福岡",
  "name_ja": "ららぽーと福岡",
  "category": "購物",
  "city": "福岡",
  "area": "博多區・竹下",
  "activities": [
   "等身大 RX-93ff ν 鋼彈立像",
   "約 220 間店",
   "美食廣場"
  ],
  "reason": "2022 年開幕的大型購物中心，門口有全球唯一的等身大 ν 鋼彈立像（會動、有燈光演出），是福岡新的打卡點。",
  "notes": "JR 竹下站步行約 10 分，或博多站搭巴士約 15 分；鋼彈演出時刻表在官網公告。約 10:00–21:00。",
  "hours": "10:00–21:00",
  "duration": "2–3 小時",
  "lat": 33.565168,
  "lng": 130.440941,
  "coord_status": "google"
 },
 {
  "name": "アール福岡（旧 ANATOMICA）",
  "name_zh": "R 福岡（舊 ANATOMICA）",
  "name_ja": "アール福岡",
  "category": "購物",
  "city": "福岡",
  "area": "中央區・警固",
  "activities": [
   "ANATOMICA",
   "Rocky Mountain Featherbed"
  ],
  "reason": "★★★ 原 ANATOMICA 福岡，法式基本款＋Rocky Mountain Featherbed 羽絨背心。",
  "notes": "已改名「アール」，用舊名 ANATOMICA 找可能找不到。",
  "duration": "20–30 分",
  "coord_status": "google",
  "lat": 33.585285,
  "lng": 130.395265,
  "source": "PTT Street_Style 板推薦整理",
  "address": "福岡県福岡市中央区警固1-15-51 RichStage上人橋 2F",
  "hours": "週一–週日 12:00–19:00"
 },
 {
  "name": "キラキラドンキ 博多マルイ",
  "name_zh": "KIRAKIRA唐吉訶德 博多丸井店",
  "name_ja": "キラキラドンキ 博多マルイ",
  "category": "購物",
  "city": "福岡",
  "area": "博多區・博多站",
  "activities": [
   "美妝・零食特化小型店",
   "博多マルイ 3F",
   "博多站直結"
  ],
  "reason": "博多站直結的博多マルイ 3F。",
  "notes": "⚠️ 這是美妝零食特化的小型店，沒有電器、家電、行李箱、大型藥品區——要一次掃齊得去中洲店。10:00–21:00，21 點關門，晚餐後才想去會撲空。評分 3.4／73 則，規模小所以評論少。",
  "hours": "10:00–21:00",
  "duration": "30–40 分",
  "coord_status": "google",
  "lat": 33.588959,
  "lng": 130.4189862
 },
 {
  "name": "セブン-イレブン（博多駅南）",
  "name_zh": "7-ELEVEN（博多站南）",
  "name_ja": "セブン-イレブン",
  "category": "購物",
  "city": "福岡",
  "area": "博多區・博多站",
  "hours": "OSM 未記錄（多為 24 小時，現場確認）",
  "duration": "10–30 分",
  "reason": "7-11 的 ATM 對台灣的卡片相容性最好，需要提現時來這家。",
  "notes": "座標來自 OSM 節點。",
  "lat": 33.584211,
  "lng": 130.419241,
  "coord_status": "overpass"
 },
 {
  "name": "ニューヨークストア住吉店",
  "name_zh": "New York Store 住吉店",
  "name_ja": "ニューヨークストア",
  "category": "購物",
  "city": "福岡",
  "area": "博多區・博多站",
  "hours": "OSM 未記錄（現場確認）",
  "duration": "20–30 分",
  "reason": "住吉一帶的地區超市。",
  "notes": "座標來自 OSM 門口級節點。",
  "lat": 33.584214,
  "lng": 130.415381,
  "coord_status": "overpass"
 },
 {
  "name": "ハラールフードショップ ナビさん",
  "name_zh": "Nabi 清真食品店",
  "name_ja": "ハラールフードショップ ナビさん",
  "category": "購物",
  "city": "福岡",
  "area": "西區",
  "cuisine": "清真・南亞",
  "halal": true,
  "halal_cert": "ハラール対応",
  "reason": "清真食材專賣店兼餐廳，九州大學伊都／箱崎校區都有據點，西區另有餐廳（約營業到 19:30）。",
  "notes": "⚠️ 離市中心較遠；主要是採買清真食材用。",
  "area_center": "天神",
  "lat": 33.596995,
  "lng": 130.223546,
  "coord_status": "google"
 },
 {
  "name": "ファミリーマート（博多・24 小時）",
  "name_zh": "FamilyMart 全家（博多・24 小時）",
  "name_ja": "ファミリーマート",
  "category": "購物",
  "city": "福岡",
  "area": "博多區・博多站",
  "hours": "24 小時",
  "duration": "10–30 分",
  "reason": " 24 小時便利商店，深夜回來有熱食與飲料。",
  "notes": "座標來自 OSM 節點。",
  "lat": 33.584712,
  "lng": 130.420871,
  "coord_status": "overpass"
 },
 {
  "name": "ボンラパス タンブル",
  "name_zh": "Bon Repas 超市 Tumble",
  "name_ja": "ボンラパス",
  "category": "購物",
  "city": "福岡",
  "area": "博多區・博多站",
  "hours": "OSM 未記錄（現場確認）",
  "duration": "20–30 分",
  "reason": "偏高級的超市，生鮮與熟食品質好、進口食材多。想買伴手禮級的食品或好一點的水果可以來這裡。",
  "notes": "座標來自 OSM 門口級節點。",
  "lat": 33.589036,
  "lng": 130.419133,
  "coord_status": "overpass"
 },
 {
  "name": "マイング 博多・九州のおみやげ処",
  "name_zh": "Ming 博多・九州伴手禮處",
  "name_ja": "マイング 博多・九州のおみやげ処",
  "category": "購物",
  "city": "福岡",
  "area": "博多區・博多站",
  "activities": [
   "福岡伴手禮",
   "九州銘菓",
   "博多通りもん"
  ],
  "reason": "博多站內的九州伴手禮集中區，Google 4.0★／1,378 則；全趟最有效率的綜合採買點。",
  "notes": "🔁 D12 川端明月堂也能買博多通りもん；先買或先試吃，D12 只補數量，不要重複買兩批。",
  "hours": "マイング本區09–21橫丁07–23。",
  "duration": "20–30 分",
  "lat": 33.5909444,
  "lng": 130.4206514,
  "coord_status": "google",
  "review": [
   {
    "id": "R67",
    "visit": "2027-02-12五 09:50",
    "grade": "通",
    "checked": "2026-12-19",
    "evidence": "マイング本區09–21橫丁07–23",
    "caution": "09:50查個店，限量不保證",
    "urls": [
     "https://www.ming.or.jp/"
    ]
   }
  ]
 },
 {
  "name": "マックスバリュ 博多駅南",
  "name_zh": "MaxValu 超市 博多站南",
  "name_ja": "マックスバリュエクスプレス",
  "category": "購物",
  "city": "福岡",
  "area": "博多區・博多站",
  "hours": "08:00–24:00",
  "duration": "20–30 分",
  "reason": "イオン 系超市，開到半夜 12 點——這是「行程晚回來還買得到東西」的首選。熟食與便當有折價時段。",
  "notes": "座標來自 OSM 門口級節點。",
  "lat": 33.576986,
  "lng": 130.431656,
  "coord_status": "google"
 },
 {
  "name": "マルショク 博多",
  "name_zh": "Marushoku 超市 博多",
  "name_ja": "マルショク",
  "category": "購物",
  "city": "福岡",
  "area": "博多區・博多站",
  "hours": "OSM 未記錄（現場確認）",
  "duration": "20–30 分",
  "reason": "九州本地連鎖超市，價格中庭、品項貼近當地人日常。",
  "notes": "座標來自 OSM 門口級節點。",
  "lat": 33.582306,
  "lng": 130.424087,
  "coord_status": "overpass"
 },
 {
  "name": "ミスターマックス（24 小時）",
  "name_zh": "Mr. Max 量販店（24 小時）",
  "name_ja": "ミスターマックス",
  "category": "購物",
  "city": "福岡",
  "area": "博多區・博多站",
  "hours": "24 小時",
  "duration": "20–30 分",
  "reason": "量販店（不只食品，日用品與家電也有），24 小時。缺什麼雜物時來這裡最快。",
  "notes": "座標來自 OSM 門口級節點。",
  "lat": 33.579133,
  "lng": 130.419147,
  "coord_status": "overpass"
 },
 {
  "name": "レガネットキュート",
  "name_zh": "Reganet Cute 超市",
  "name_ja": "レガネットキュート 博多駅前",
  "category": "購物",
  "city": "福岡",
  "area": "博多區・博多站",
  "hours": "平日 07:30–20:00／週末 08:00–20:00",
  "duration": "20–30 分",
  "reason": "都市型小超市。早上 7:30 就開，適合出門前買早餐與飲料。",
  "notes": "座標來自 OSM 門口級節點。",
  "lat": 33.59121,
  "lng": 130.419559,
  "coord_status": "google"
 },
 {
  "name": "ロピア 博多",
  "name_zh": "Lopia 超市 博多",
  "name_ja": "ロピア",
  "category": "購物",
  "city": "福岡",
  "area": "博多區・博多站",
  "hours": "OSM 未記錄（現場確認）",
  "duration": "20–30 分",
  "reason": "以低價與大份量出名的量販型超市，肉品與熟食便宜。份量偏大，適合兩人以上分食或當宵夜。",
  "notes": "座標來自 OSM 門口級節點。",
  "lat": 33.588563,
  "lng": 130.42178,
  "coord_status": "overpass"
 },
 {
  "name": "九大伊都 蔦屋書店",
  "name_ja": "蔦屋書店 伊都",
  "category": "購物",
  "city": "福岡",
  "area": "西區・九大新町",
  "activities": [
   "旗艦蔦屋",
   "採光與建築",
   "咖啡座"
  ],
  "reason": "九州大學伊都校區旁的旗艦蔦屋，採光與建築本身就是景點。",
  "notes": "⚠️ Google 標示「永久歇業」——出發前務必再確認，可能已經收了。　在伊都校區旁，離糸島海線有一段距離，開車或搭公車。",
  "duration": "1 小時",
  "coord_status": "google",
  "lat": 33.59398,
  "lng": 130.229496,
  "source": "PTT Street_Style 板推薦整理",
  "address": "福岡県福岡市西区九大新町5-1 いとLab＋",
  "business_status": "CLOSED_PERMANENTLY"
 },
 {
  "name": "博多川端商店街",
  "name_ja": "川端通商店街",
  "category": "購物",
  "city": "福岡",
  "area": "博多區",
  "activities": [
   "福岡最古老的商店街",
   "川端善哉廣場",
   "博多祇園山笠飾山"
  ],
  "reason": "福岡最老的拱廊商店街（約 130 年），連接櫛田神社與運河城，有頂棚下雨也能逛。名物是川端善哉（紅豆湯）。",
  "notes": "個店各自營業，可與櫛田神社、東長寺、運河城串連。",
  "duration": "40–60 分",
  "coord_status": "google",
  "lat": 33.593716,
  "lng": 130.408092,
  "review": [
   {
    "id": "R70",
    "visit": "2027-02-12五 彈性",
    "grade": "通",
    "checked": "2026-12-19",
    "evidence": "組合列上川端町10-254 ぜんざい廣場週五 11:00–18:00，明月堂川端店 5-104 官網列 09:30–19:00。假日規則另核",
    "caution": "2/5 及當日核。13:00 前吃完午餐才繞，ぜんざい與通りもん二選一，庫存未保證。13:35 離開，排隊或售罄直赴大濠。",
    "urls": [
     "https://hakata.or.jp/shop_list/1451/",
     "https://hakata.or.jp/zenzaihiroba/",
     "https://www.crossroadfukuoka.jp/spot/10006",
     "https://www.meigetsudo.co.jp/store-map/kawabata",
     "https://hakata.or.jp/news/70761/",
     "https://kawabatadori.com/",
     "https://kawabatadori.com/en/en051/"
    ],
    "scope": "通常資訊"
   }
  ],
  "hours": "週五ぜんざい廣場通常 11:00–18:00，明月堂川端店通常 09:30–19:00，個店另核。"
 },
 {
  "name": "博多運河城",
  "name_ja": "キャナルシティ博多",
  "category": "購物",
  "city": "福岡",
  "area": "博多區",
  "activities": [
   "運河噴水秀",
   "拉麵競技場（5F）",
   "無敵家・一幸舍"
  ],
  "reason": "運河造景商場，5F 拉麵競技場一次比較各家豚骨，雨天備案首選。",
  "notes": "噴水秀每 30 分一次；拉麵競技場約 11:00–23:00。",
  "hours": "運河城物販10–21餐飲11–23全年，個店例外。",
  "duration": "1.5–2 小時",
  "coord_status": "manual",
  "lat": 33.5897,
  "lng": 130.4113,
  "review": [
   {
    "id": "R62",
    "visit": "2027-02-11四祝 16:50",
    "grade": "通",
    "checked": "2026-12-19",
    "evidence": "運河城物販10–21餐飲11–23全年，個店例外",
    "caution": "16:50查各館特休及閉店",
    "urls": [
     "https://canalcity.co.jp/service/index"
    ]
   }
  ]
 },
 {
  "name": "博多阪急・AMU PLAZA 博多",
  "name_zh": "博多阪急・AMU PLAZA 博多",
  "name_ja": "博多阪急",
  "category": "購物",
  "city": "福岡",
  "area": "博多區",
  "activities": [
   "地下食品街（明太子・甜點）",
   "AMU PLAZA 服飾",
   "屋上つばめの杜広場"
  ],
  "reason": "就在博多站內，回程日採買最有效率的一站購足。",
  "hours": "10:00–20:00",
  "duration": "1.5–2 小時",
  "coord_status": "overpass",
  "lat": 33.589295,
  "lng": 130.420524
 },
 {
  "name": "唐吉訶德 中洲店",
  "name_ja": "ドン・キホーテ 中洲店",
  "category": "購物",
  "city": "福岡",
  "area": "博多區・中洲",
  "activities": [
   "24 小時營業",
   "藥妝・零食・電器・行李箱",
   "免稅"
  ],
  "reason": "⭐ 「完整版」唐吉訶德——藥妝、零食、電器、行李箱都有，24 小時開。地鐵中洲川端站 2 分，逛完中洲屋台走過來就是。7,600 則評論 3.7 分，是福岡評論數最多的一家。",
  "notes": "免稅需護照，櫃檯在店內；深夜與清晨人最少。搭地鐵空港線博多站→中洲川端站 2 分＋步行 5 分。",
  "hours": "24 小時",
  "duration": "1 小時",
  "coord_status": "google",
  "lat": 33.5939851,
  "lng": 130.4058456
 },
 {
  "name": "唐吉訶德 博多駅南店",
  "name_ja": "ドン・キホーテ 博多駅南店",
  "category": "購物",
  "city": "福岡",
  "area": "博多區・東光寺町",
  "activities": [
   "09:00–翌 03:00",
   "大型店・停車場",
   "免稅"
  ],
  "reason": "コマーシャルモール博多 內的大型店，評分 3.8 是福岡幾家裡最高的。",
  "notes": "09:00 開到翌日 03:00，非 24 小時。步行約 25 分、無直達地鐵，要去建議計程車；除非其他家都太擠，優先度低於中洲店。",
  "hours": "09:00–翌 03:00",
  "duration": "1 小時",
  "coord_status": "google",
  "lat": 33.5767414,
  "lng": 130.4361935
 },
 {
  "name": "唐吉訶德 天神本店",
  "name_ja": "ドン・キホーテ 天神本店",
  "category": "購物",
  "city": "福岡",
  "area": "中央區・天神",
  "activities": [
   "24 小時營業",
   "藥妝・零食・電器",
   "免稅"
  ],
  "reason": "藥妝零食一次掃完，24 小時營業，逛完屋台或居酒屋還可以來補貨。天神商圈規模最大的一家，7,200 則評論 3.7 分。",
  "notes": "免稅需護照；深夜結帳人少最快。",
  "hours": "24 小時",
  "duration": "1 小時",
  "coord_status": "google",
  "lat": 33.5863485,
  "lng": 130.3980199
 },
 {
  "name": "大丸福岡天神店",
  "name_ja": "大丸福岡天神店",
  "category": "購物",
  "city": "福岡",
  "area": "中央區・天神",
  "activities": [
   "本館＋東館 ELGALA",
   "天神地下街直通",
   "免稅櫃檯"
  ],
  "reason": "天神另一家大型百貨，與天神地下街直通，雨天不用出地面。",
  "notes": "約 10:00–20:00；免稅手續在本館內服務櫃檯辦。",
  "hours": "10:00–20:00",
  "duration": "1.5 小時",
  "lat": 33.588641,
  "lng": 130.402063,
  "coord_status": "nominatim"
 },
 {
  "name": "大國藥妝 博多站筑紫口店",
  "name_ja": "ダイコクドラッグ 博多駅筑紫口店",
  "name_zh": "大國藥妝 博多站筑紫口店",
  "category": "購物",
  "city": "福岡",
  "area": "博多區・筑紫口",
  "activities": [
   "藥妝・美妝・零食",
   "免稅",
   "09:05–23:20"
  ],
  "reason": "⭐ 藥妝首選：4.8 分／960 則評論，評分與評論數在博多站一帶雙冠。關西起家的激戰價格店，同款藥妝普遍比松本清便宜，開到 23:20。",
  "notes": "免稅需護照。價格導向、店內走道較窄，人多時結帳要排隊。想一次買齊藥妝優先來這家。",
  "hours": "09:05–23:20（全年無休）",
  "duration": "40 分",
  "coord_status": "google",
  "lat": 33.5903494,
  "lng": 130.4225739
 },
 {
  "name": "大賀藥局 博多站前四丁目店",
  "name_ja": "大賀薬局 博多駅前4丁目店",
  "name_zh": "大賀藥局 博多站前四丁目店",
  "category": "購物",
  "city": "福岡",
  "area": "博多區・博多站前",
  "activities": [
   "調劑藥局",
   "處方箋・常備藥"
  ],
  "reason": "4.7 分／437 則評論看起來很漂亮，但這是「調劑藥局」不是觀光藥妝店——主力是憑處方箋抓藥，高評價來自在地人的服務評價。身體不舒服要諮詢藥師時很可靠，想買伴手禮零食美妝則會撲空。",
  "notes": "⚠️ 週日定休、週六只開到 15:00，去之前先確認。要買一般藥妝請改去大國或松本清；這裡當作「生病時的求助點」看待。",
  "hours": "平日 08:30–18:30／週六 08:30–15:00／週日定休",
  "duration": "20 分",
  "coord_status": "google",
  "lat": 33.5885841,
  "lng": 130.4177778
 },
 {
  "name": "天神・天神地下街",
  "name_zh": "天神・天神地下街",
  "name_ja": "天神地下街",
  "category": "購物",
  "city": "福岡",
  "area": "中央區",
  "activities": [
   "歐風地下街 12 條",
   "三越・岩田屋・PARCO",
   "雨天不濕鞋"
  ],
  "reason": "福岡最密集的購物核心，地下街連通各百貨，冬天與雨天都不受影響。",
  "notes": "多數店 10:00–20:00；假日人潮多。",
  "duration": "2–3 小時",
  "coord_status": "google",
  "lat": 33.589572,
  "lng": 130.399748,
  "review": [
   {
    "id": "R55",
    "visit": "2027-02-10三 17:15",
    "grade": "通",
    "checked": "2026-12-19",
    "evidence": "天神地下街店10–20餐飲10–21個店例外",
    "caution": "17:15查個店，勿當通道開放時刻",
    "urls": [
     "https://www.tenchika.com/"
    ]
   }
  ],
  "hours": "天神地下街店10–20餐飲10–21個店例外。"
 },
 {
  "name": "岩田屋本店",
  "name_ja": "岩田屋本店",
  "category": "購物",
  "city": "福岡",
  "area": "中央區・天神",
  "activities": [
   "天神百貨的門面",
   "本館＋新館",
   "B2 食品街與甜點"
  ],
  "reason": "創業 1754 年，天神商圈的象徵。精品與日系品牌最齊，B2 食品街的甜點伴手禮水準最高。",
  "notes": "約 10:00–20:00；與三越、大丸、PARCO 都在步行 5 分內，天神一次逛完。",
  "hours": "10:00–20:00",
  "duration": "1.5–2 小時",
  "coord_status": "manual",
  "lat": 33.5893,
  "lng": 130.398
 },
 {
  "name": "工藝風向",
  "name_ja": "工藝風向",
  "category": "購物",
  "city": "福岡",
  "area": "中央區・赤坂",
  "activities": [
   "日本傳統手工藝",
   "民藝選物",
   "作家器物"
  ],
  "reason": "板友評 ★（私心 5 星）：專營日本傳統手工藝與民藝，是這份清單裡最「非潮流」但最耐看的一家。",
  "notes": "旁邊就是 BIOTOP，中間還有 STAND POINT 咖啡與 F.I.L.（visvim），這一小區可以連著走完。",
  "duration": "30–45 分",
  "coord_status": "google",
  "lat": 33.582733,
  "lng": 130.382692,
  "source": "PTT Street_Style 板推薦整理",
  "address": "福岡県福岡市中央区赤坂2-6-27",
  "hours": "11:00–18:30",
  "hours_source": "使用者提供（Google Places 查不到）"
 },
 {
  "name": "明月堂 川端店（博多通りもん）",
  "name_zh": "明月堂 川端店（博多通りもん銘菓）",
  "name_ja": "明月堂 川端店",
  "category": "購物",
  "city": "福岡",
  "area": "博多區・川端商店街",
  "activities": [
   "博多通りもん",
   "博多銘菓"
  ],
  "reason": "川端商店街內的明月堂門市，Google 4.1★／101 則；最後一天可補博多通りもん。",
  "notes": "🔁 D8 マイング也有明月堂；D8 已買足就跳過，避免同一伴手禮買兩批。 2/12 午餐須在 13:00 前結束，二選一，13:35 離開。",
  "hours": "09:30–19:00",
  "duration": "10 分",
  "lat": 33.5926441,
  "lng": 130.4102127,
  "coord_status": "google",
  "sources": [
   {
    "url": "https://www.meigetsudo.co.jp/store-map/kawabata",
    "checked": "2026-12-19"
   }
  ]
 },
 {
  "name": "杉藥局 博多站筑紫口店",
  "name_ja": "スギドラッグ 博多駅筑紫口店",
  "name_zh": "杉藥局 博多站筑紫口店",
  "category": "購物",
  "city": "福岡",
  "area": "博多區・筑紫口",
  "activities": [
   "24 小時營業",
   "藥妝・日用品",
   "免稅"
  ],
  "reason": "第二家 24 小時藥妝，4.3 分但只有 38 則評論，樣本偏少。深夜時段若 Drug Eleven 缺貨可以再走過來這家。",
  "notes": "評論數少不代表不好，只是開幕較新。品項以日用品與常備藥為主，觀光客取向的伴手禮零食比大國少。",
  "hours": "24 小時",
  "duration": "20 分",
  "coord_status": "google",
  "lat": 33.5893105,
  "lng": 130.4237806
 },
 {
  "name": "松本清 博多站筑紫口店",
  "name_ja": "マツモトキヨシ 博多駅筑紫口店",
  "name_zh": "松本清 博多站筑紫口店",
  "category": "購物",
  "city": "福岡",
  "area": "博多區・筑紫口",
  "activities": [
   "07:30–23:30",
   "藥妝・美妝",
   "免稅"
  ],
  "reason": "台灣人最熟的招牌，早上 07:30 就開，出發前想補貨最方便。但 3.4 分／98 則評論是這五家裡最低，同款商品通常也比大國貴。",
  "notes": "招牌好認、早開是唯一優勢；純比價格與品項建議走去大國。店面偏窄，行李箱不好推進去。",
  "hours": "07:30–23:30（全年無休）",
  "duration": "30 分",
  "coord_status": "google",
  "lat": 33.5890474,
  "lng": 130.4209516
 },
 {
  "name": "柳川よかもん館",
  "name_zh": "柳川特產館（よかもん館）",
  "name_ja": "柳川よかもん館",
  "category": "購物",
  "city": "福岡",
  "area": "柳川市・京町",
  "activities": [
   "さげもん紀念品",
   "有明海海苔",
   "柳川地方工藝"
  ],
  "reason": "柳川地方物產集中店，Google 3.9★／344 則；不用追單店即可買さげもん與有明海商品。",
  "notes": "與梅花堂越山相鄰；地方工藝／海苔在よかもん館買，和菓子才進梅花堂，避免重複。",
  "hours": "09:00–18:00",
  "duration": "15–20 分",
  "lat": 33.1669119,
  "lng": 130.4078524,
  "coord_status": "google"
 },
 {
  "name": "梅園菓子処",
  "name_ja": "梅園菓子処",
  "category": "購物",
  "city": "福岡",
  "area": "太宰府市・參道",
  "activities": [
   "太宰府和菓子",
   "耐放包裝甜點"
  ],
  "reason": "太宰府參道的和菓子店，Google 4.5★／173 則；適合買回程用的地方伴手禮。",
  "notes": "與かさの家／Kingberry分工：前兩家現吃，梅園買耐放和菓子。週一休，2/7 週日正常。",
  "hours": "10:00–17:00；週一休",
  "duration": "10–15 分",
  "lat": 33.5194508,
  "lng": 130.5321664,
  "coord_status": "google"
 },
 {
  "name": "梅花堂越山 本店",
  "name_ja": "梅花堂越山 本店",
  "category": "購物",
  "city": "福岡",
  "area": "柳川市・京町",
  "activities": [
   "柳川地方和菓子",
   "盒裝甜品"
  ],
  "reason": "柳川京町的地方和菓子店，Google 4.3★／59 則；適合找柳川甜品伴手禮。",
  "notes": "與柳川よかもん館相鄰，選其中一處採買即可。",
  "hours": "08:30–19:00",
  "duration": "10–15 分",
  "lat": 33.1670676,
  "lng": 130.4076685,
  "coord_status": "google"
 },
 {
  "name": "福岡 PARCO",
  "name_ja": "福岡パルコ",
  "category": "購物",
  "city": "福岡",
  "area": "中央區・天神",
  "activities": [
   "年輕潮牌與動漫周邊",
   "本館＋新館",
   "極味や（漢堡排名店）"
  ],
  "reason": "天神最年輕的一棟，動漫周邊與潮牌集中；地下有排隊名店「極味や」漢堡排。",
  "notes": "約 10:00–20:30；極味や常排 40–60 分，開店前去最快。",
  "hours": "PARCO物販10:00–20:30，餐飲11時起最晚23時，部分例外。",
  "duration": "1.5 小時",
  "lat": 33.590796,
  "lng": 130.398607,
  "coord_status": "nominatim",
  "review": [
   {
    "id": "R54",
    "visit": "2027-02-10三 15:40",
    "grade": "通",
    "checked": "2026-12-19",
    "evidence": "PARCO物販10:00–20:30，餐飲11時起最晚23時，部分例外",
    "caution": "15:40查目標店及休館公告",
    "urls": [
     "https://fukuoka.parco.jp/info/"
    ]
   }
  ]
 },
 {
  "name": "糸島くらし×ここのき",
  "name_zh": "糸島生活×Kokonoki",
  "name_ja": "糸島くらし×ここのき",
  "category": "購物",
  "city": "福岡",
  "area": "糸島市・前原中央",
  "activities": [
   "糸島在地工藝",
   "手作雜貨",
   "果乾／食材"
  ],
  "reason": "筑前前原站周邊的在地工藝與食材選貨店，糸島伴手禮一站買齊。",
  "notes": "🗓 定休：週二　與 SCATOLA、小富士、書店都在步行圈內，這一區可以走著逛。",
  "duration": "30–40 分",
  "coord_status": "google",
  "lat": 33.560409,
  "lng": 130.201015,
  "source": "PTT Street_Style 板推薦整理",
  "address": "福岡県糸島市前原中央3-9-1",
  "hours": "週一 10:00–18:00｜週三–週日 10:00–18:00｜週二休"
 },
 {
  "name": "糸島の顔がみえる本屋さん",
  "name_zh": "糸島看得見人情的書店",
  "name_ja": "糸島の顔がみえる本屋さん",
  "category": "購物",
  "city": "福岡",
  "area": "糸島市・前原中央",
  "activities": [
   "獨立書店",
   "選書溫暖",
   "緊鄰小富士"
  ],
  "reason": "氣氛溫馨的小小獨立書店，和小富士在一起。",
  "notes": "🗓 定休：週二；小店，營業日不固定。⚠️ 店在 1F，2F 是另一家書店 ALL BOOKS CONSIDERED。",
  "duration": "20 分",
  "coord_status": "google",
  "lat": 33.560133,
  "lng": 130.199126,
  "source": "PTT Street_Style 板推薦整理",
  "address": "福岡県糸島市前原中央3-2-14 1F",
  "hours": "週一 11:00–17:00｜週三–週日 11:00–17:00｜週二休"
 },
 {
  "name": "郷土文具のお店 小富士",
  "name_zh": "鄉土文具店 小富士",
  "name_ja": "郷土文具のお店 小富士",
  "category": "購物",
  "city": "福岡",
  "area": "糸島市・前原中央",
  "activities": [
   "鄉土文具",
   "小型展覽"
  ],
  "reason": "特色鄉土文具小店，也辦小型展覽，緊鄰旁邊的獨立書店。",
  "notes": "🗓 定休：週二　小店，營業日不固定，建議查 Instagram。",
  "duration": "20 分",
  "coord_status": "google",
  "lat": 33.560272,
  "lng": 130.19884,
  "source": "PTT Street_Style 板推薦整理",
  "address": "福岡県糸島市前原中央3-3-23",
  "hours": "週一 11:00–15:00｜週三–週五 11:00–15:00｜週六 11:00–17:00｜週日 11:00–15:00｜週二休"
 },
 {
  "name": "AMU PLAZA 長崎",
  "name_ja": "アミュプラザ長崎",
  "category": "購物",
  "city": "長崎",
  "area": "長崎市・長崎站",
  "activities": [
   "長崎站直結",
   "2023 新館開幕",
   "長崎伴手禮一站購足"
  ],
  "reason": "與長崎站直結的購物中心，2023 年新館開幕後規模大增。回程或抵達日買伴手禮最方便。",
  "notes": "約 10:00–20:00（餐廳較晚）；與長崎萬豪酒店同一棟建築群。",
  "hours": "10:00–20:00",
  "duration": "1.5–2 小時",
  "lat": 32.751648,
  "lng": 129.871069,
  "coord_status": "nominatim"
 },
 {
  "name": "みらい長崎ココウォーク",
  "name_zh": "未來長崎 Cocowalk",
  "name_ja": "みらい長崎ココウォーク",
  "category": "購物",
  "city": "長崎",
  "area": "長崎市・茂里町",
  "activities": [
   "屋頂摩天輪",
   "電影院",
   "約 110 間店"
  ],
  "reason": "長崎最大的複合商場，屋頂有摩天輪可看長崎市區與稻佐山。",
  "notes": "路面電車「觀光通」往北約 8 分（茂里町站）。約 10:00–21:00。",
  "hours": "10:00–21:00",
  "duration": "1.5–2 小時",
  "lat": 32.762207,
  "lng": 129.864828,
  "coord_status": "nominatim"
 },
 {
  "name": "ジョイフルサン 宝町店",
  "name_zh": "Joyful Sun 寶町店",
  "name_ja": "ジョイフルサン 宝町店",
  "category": "購物",
  "city": "長崎",
  "area": "長崎市・宝町",
  "hours": "OSM 未記錄（現場確認）",
  "duration": "10–30 分",
  "reason": "長崎本地連鎖超市（ジョイフルサン），想看當地人日常買什麼、或找長崎限定食品可以來這裡。",
  "notes": "長崎站北側宝町一帶步行可達。",
  "lat": 32.759569,
  "lng": 129.867383,
  "coord_status": "overpass"
 },
 {
  "name": "ファミリーマート（長崎駅前）",
  "name_zh": "FamilyMart 全家（長崎站前）",
  "name_ja": "ファミリーマート",
  "category": "購物",
  "city": "長崎",
  "area": "長崎市・大黑町",
  "hours": "24 小時",
  "duration": "10–30 分",
  "reason": "24 小時，；ATM 與宅配寄件都能辦。",
  "notes": "長崎站周邊步行可達。",
  "lat": 32.751748,
  "lng": 129.871521,
  "coord_status": "overpass"
 },
 {
  "name": "フーズ・ホットライン長崎店",
  "name_zh": "Foods Hotline 長崎店",
  "name_ja": "フーズ・ホットライン長崎店",
  "category": "購物",
  "city": "長崎",
  "area": "長崎市・宝町",
  "hours": "OSM 未記錄（現場確認）",
  "duration": "10–30 分",
  "reason": "地區型超市，生鮮與熟食便宜，觀光客少、價格實在。",
  "notes": "長崎站周邊步行可達。",
  "lat": 32.756573,
  "lng": 129.867504,
  "coord_status": "overpass"
 },
 {
  "name": "ローソン（長崎駅前）",
  "name_zh": "LAWSON 便利商店（距長崎駅Ⅲ最近）",
  "name_ja": "ローソン",
  "category": "購物",
  "city": "長崎",
  "area": "長崎市・大黑町",
  "hours": "24 小時",
  "duration": "10–30 分",
  "reason": "長崎站周邊的 24 小時便利商店。長崎這一帶超市晚上多半關了，深夜靠這裡。",
  "notes": "長崎站周邊步行可達。",
  "lat": 32.752532,
  "lng": 129.872155,
  "coord_status": "overpass"
 },
 {
  "name": "出国総合売店 スキポール",
  "name_zh": "出境綜合商店 Schiphol",
  "name_ja": "出国総合売店 スキポール",
  "category": "購物",
  "city": "長崎",
  "area": "佐世保市・豪斯登堡",
  "activities": [
   "豪斯登堡限定品",
   "長崎伴手禮",
   "園區紀念品"
  ],
  "reason": "豪斯登堡出口區的綜合商店，Google 4.0★／116 則；離園前一次買完最有效率。",
  "notes": "先逛園區、離園前再買，避免整天提著商品；2027 營業時間依當日園區時刻重驗。",
  "hours": "週二 09:00–21:00",
  "duration": "20–30 分",
  "lat": 33.0892636,
  "lng": 129.7903554,
  "coord_status": "google"
 },
 {
  "name": "夢彩都",
  "name_ja": "夢彩都",
  "category": "購物",
  "city": "長崎",
  "area": "長崎市・元船町",
  "activities": [
   "長崎港旁購物中心",
   "超市與美食街"
  ],
  "reason": "長崎港邊的購物中心，離大波止（軍艦島船碼頭）步行 3 分——等船或下船後的最佳去處。",
  "notes": "約 10:00–20:00。",
  "hours": "10:00–20:00",
  "duration": "1 小時",
  "lat": 32.746263,
  "lng": 129.870253,
  "coord_status": "google"
 },
 {
  "name": "岩永 梅寿軒",
  "name_ja": "岩永 梅寿軒",
  "category": "購物",
  "city": "長崎",
  "area": "長崎市",
  "cuisine": "甜點・咖啡",
  "tabelog": "3.68",
  "tabelog_area": "長崎市",
  "tabelog_rank": 7,
  "dishes": [
   "カステラ",
   "もしほ草"
  ],
  "reason": "1830 年創業的和菓子老鋪，長崎蜂蜜蛋糕的第三個選擇（福砂屋、文明堂之外的行家選項）。",
  "notes": "⚠️ 蜂蜜蛋糕常需預約，當日不一定買得到。",
  "area_center": "長崎",
  "lat": 32.746667,
  "lng": 129.880997,
  "coord_status": "google"
 },
 {
  "name": "文明堂總本店",
  "name_ja": "文明堂総本店",
  "category": "購物",
  "city": "長崎",
  "area": "長崎市",
  "dishes": [
   "長崎蜂蜜蛋糕",
   "三笠山"
  ],
  "reason": "1900 年創業的蜂蜜蛋糕大廠，與福砂屋並列長崎兩大。福砂屋走扎實濕潤、文明堂偏細緻鬆軟，可以各買一條比較。",
  "notes": "約 09:00–18:00；濱町與長崎站都有店。",
  "hours": "09:00–18:00",
  "duration": "20 分",
  "lat": 32.745624,
  "lng": 129.872428,
  "coord_status": "google"
 },
 {
  "name": "福砂屋 本店",
  "name_ja": "福砂屋 本店",
  "category": "購物",
  "city": "長崎",
  "area": "長崎市",
  "dishes": [
   "長崎蜂蜜蛋糕（カステラ）",
   "Fukusaya Cube"
  ],
  "reason": "1624 年創業的蜂蜜蛋糕元祖，長崎伴手禮的第一選擇。",
  "notes": "Cube 小包裝適合送人；本店在思案橋一帶。",
  "hours": "09:30–17:00",
  "duration": "20 分",
  "coord_status": "google",
  "lat": 32.741644,
  "lng": 129.879395
 },
 {
  "name": "西友 長崎",
  "name_ja": "西友",
  "category": "購物",
  "city": "長崎",
  "area": "長崎市・大黑町",
  "hours": "OSM 未記錄（現場確認；西友多為 24 小時或到深夜）",
  "duration": "10–30 分",
  "reason": "長崎站附近的大型超市，西友系品項齊全，適合買生鮮或宵夜。",
  "notes": "長崎站周邊步行可達。",
  "lat": 32.751239,
  "lng": 129.87099,
  "coord_status": "overpass"
 },
 {
  "name": "長崎濱町商店街",
  "name_ja": "浜町アーケード",
  "category": "購物",
  "city": "長崎",
  "area": "長崎市",
  "winter": true,
  "activities": [
   "有頂棚商店街",
   "燈會裝飾",
   "觀光通"
  ],
  "reason": "長崎最大的有頂棚商店街，燈會期間整條掛滿燈籠，下雨也能逛。",
  "duration": "1 小時",
  "coord_status": "google",
  "lat": 32.743942,
  "lng": 129.878602
 },
 {
  "name": "BEAR FRUITS（燒咖哩）",
  "name_ja": "ベアフルーツ 門司港本店",
  "category": "餐飲",
  "city": "北九州",
  "area": "北九州市",
  "cuisine": "洋食",
  "dishes": [
   "元祖燒咖哩",
   "超級燒咖哩"
  ],
  "reason": "門司港名物「燒咖哩」的人氣代表店，咖哩上鋪蛋與起司焗烤，就在門司港站旁。",
  "notes": "約 ¥1,000–1,500；用餐時段排隊。門司港有 20 幾家燒咖哩店，這家最好找。",
  "price": "約 ¥1,000–1,500",
  "hours": "11:00–21:00",
  "duration": "45 分",
  "coord_status": "google",
  "lat": 33.9455425,
  "lng": 130.9610642,
  "tabelog": "3.50",
  "tabelog_area": "門司",
  "tabelog_rank": 5,
  "google_maps_uri": "https://maps.google.com/?cid=4799326744322264152&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgBIAA",
  "address": "福岡県北九州市門司区西海岸１丁目４−７ １F"
 },
 {
  "name": "こがねむし",
  "name_zh": "Koganemushi（金龜子・咖啡）",
  "name_ja": "こがねむし",
  "category": "餐飲",
  "city": "北九州",
  "area": "北九州市・門司港",
  "cuisine": "甜點・咖啡",
  "tabelog": "3.58",
  "tabelog_area": "門司",
  "tabelog_rank": 1,
  "reason": "門司地區第 1 名，昭和感十足的老喫茶店。",
  "notes": "⚠️ 門司港整體分數天花板較低（第 1 名 3.58），這是小城市的常態，不代表不好吃。",
  "area_center": "門司港",
  "lat": 33.946905,
  "lng": 130.966453,
  "coord_status": "nominatim"
 },
 {
  "name": "つる平 アミュプラザ小倉",
  "name_zh": "鶴平 AMU PLAZA 小倉",
  "name_ja": "つる平 アミュプラザ小倉",
  "category": "餐飲",
  "city": "北九州",
  "area": "北九州市・小倉",
  "cuisine": "清真・甜點",
  "halal": "友善",
  "halal_cert": "ムスリム対応",
  "dishes": [
   "和菓子",
   "スイーツ"
  ],
  "reason": "小倉站 AMU PLAZA 內的和菓子店，穆斯林對應——2/4 在小倉轉車時可買伴手禮。",
  "area_center": "門司港",
  "lat": 33.88664,
  "lng": 130.881977,
  "coord_status": "google"
 },
 {
  "name": "ふく料理 しのだ",
  "name_zh": "河豚料理 篠田",
  "name_ja": "ふく料理 しのだ",
  "category": "餐飲",
  "city": "北九州",
  "area": "下關市",
  "cuisine": "海鮮",
  "tabelog": "3.56",
  "tabelog_area": "下関",
  "tabelog_rank": 13,
  "winter": true,
  "dishes": [
   "ふく刺し",
   "ふく鍋"
  ],
  "reason": "下關人說「ふく」不說「ふぐ」（避開「不遇」的諧音）——這家店名就是這個在地說法。",
  "area_center": "下關",
  "lat": 33.953567,
  "lng": 130.920736,
  "coord_status": "google"
 },
 {
  "name": "もじこい",
  "name_zh": "Mojikoi（門司港燒咖哩）",
  "name_ja": "もじこい",
  "category": "餐飲",
  "city": "北九州",
  "area": "北九州市・門司港",
  "cuisine": "清真・洋食",
  "halal": true,
  "halal_cert": "ハラール対応",
  "dishes": [
   "焼きカレー"
  ],
  "reason": "門司港的清真對應咖哩店，與プリンセスピピ 一起讓門司港成為這趟少數清真選項充足的地方。",
  "notes": "⚠️ 出發前請再確認營業狀況。",
  "area_center": "門司港",
  "lat": 33.945906,
  "lng": 130.963657,
  "coord_status": "google"
 },
 {
  "name": "シロヤベーカリー 小倉店",
  "name_zh": "Shiroya 麵包店 小倉店",
  "name_ja": "シロヤベーカリー 小倉店",
  "category": "餐飲",
  "city": "北九州",
  "area": "小倉北區・小倉站",
  "cuisine": "麵包・小吃",
  "dishes": [
   "甜麵包",
   "在地麵包"
  ],
  "reason": "小倉站旁的在地國民麵包店，Google 4.2★／1,413 則；零繞路且適合少量現吃。",
  "notes": "不吃豬者選原味或甜口味，仍需確認起酥油、乳化劑與特殊口味配料來源。",
  "hours": "10:00–18:00",
  "duration": "10–15 分",
  "lat": 33.8858996,
  "lng": 130.881091,
  "coord_status": "google"
 },
 {
  "name": "フルーツファクトリー モーン デ レトロ",
  "name_zh": "水果工房 Mohn de Retro",
  "name_ja": "フルーツファクトリー モーン デ レトロ",
  "category": "餐飲",
  "city": "北九州",
  "area": "北九州市・門司港",
  "cuisine": "甜點・咖啡",
  "tabelog": "3.54",
  "tabelog_area": "門司",
  "tabelog_rank": 3,
  "reason": "水果店直營的甜點咖啡，門司港復古區內的休息點。",
  "area_center": "門司港",
  "lat": 33.947717,
  "lng": 130.963436,
  "coord_status": "google"
 },
 {
  "name": "プリンセスピピ門司港",
  "name_zh": "Princess Pipi 門司港（燒咖哩）",
  "name_ja": "世界にひとつだけの焼きカレー プリンセスピピ門司港",
  "category": "餐飲",
  "city": "北九州",
  "area": "北九州市・門司港",
  "cuisine": "清真・洋食",
  "halal": "友善",
  "halal_cert": "ムスリム対応",
  "tabelog": "3.43",
  "tabelog_area": "門司",
  "tabelog_rank": 15,
  "dishes": [
   "焼きカレー"
  ],
  "reason": "⭐ 難得的雙重身分：既在門司港燒咖哩的 Tabelog 排行內（3.43），又被列為穆斯林對應店。",
  "notes": "西海岸1-4-7 白樓 1F/B1 本店。週五通常連續供餐，不定休，席位未證。",
  "area_center": "門司港",
  "lat": 33.945545,
  "lng": 130.960993,
  "coord_status": "nominatim",
  "hours": "11:00–20:30，最後點餐 19:30。週一 11:00–15:00，最後點餐 14:30。不定休",
  "sources": [
   {
    "url": "https://phiphilalala-mojiko.jp/column/201",
    "checked": "2026-12-16"
   },
   {
    "url": "https://www.mojiko.info/eat/pipi.html",
    "checked": "2026-12-16"
   }
  ],
  "review": [
   {
    "id": "R31",
    "visit": "2027-02-05五 17:00",
    "grade": "通",
    "checked": "2026-12-19",
    "evidence": "西海岸1-4-7 白樓 1F/B1 本店，店方週五 11:00–20:30，末單 19:30，不定休。未列週五中休，17:00 通常可去，席位未證。勿套 1-4-13 七樓 LaLaLa 套餐",
    "caution": "觀光資料有出入，1/29 查本店，當日 14:00 經過先看貼告。17:00 現場詢問，17:10 不能接單就換已核備餐。H 標示仍需核對豬源、湯底、醬汁、油與共用器具。",
    "urls": [
     "https://phiphilalala-mojiko.jp/column/201",
     "https://phiphilalala-mojiko.jp/column/",
     "https://www.crossroadfukuoka.jp/vegetarian-muslim/16840",
     "https://tabelog.com/fukuoka/A4004/A400501/40003136/",
     "https://kitakyushucity.guide/gourmets/detail/482503fa-e456-4c75-90cc-322512682970",
     "https://www.mojiko.info/eat/pipi.html",
     "https://www.mojiko.info/images/gurume/curry.pdf#page=2",
     "https://phiphilalala-mojiko.jp/story/",
     "https://phiphilalala-mojiko.jp/princess-phiphi/"
    ],
    "scope": "通常資訊"
   }
  ]
 },
 {
  "name": "ミルクホール門司港",
  "name_zh": "Milk Hall 門司港",
  "name_ja": "ミルクホール門司港",
  "category": "餐飲",
  "city": "北九州",
  "area": "北九州市・門司港",
  "cuisine": "甜點・咖啡",
  "tabelog": "3.50",
  "tabelog_area": "門司",
  "tabelog_rank": 6,
  "reason": "門司港復古區的老派喫茶店，配合整區大正氛圍。",
  "area_center": "門司港",
  "lat": 33.945784,
  "lng": 130.961365,
  "coord_status": "google",
  "review": [
   {
    "id": "P227",
    "visit": "2027-02-05五備",
    "grade": "通",
    "checked": "2026-12-19",
    "evidence": "ミルクホール內用週五六假前10–21末單20:30，其餘10–20，地區列無休",
    "caution": "2/5週五下午可選，非外帶姊妹店，核布丁庫存與豬明膠",
    "urls": [
     "https://www.mojiko.info/eat/milk.html",
     "https://www.crossroadfukuoka.jp/spot/13925"
    ]
   }
  ],
  "hours": "ミルクホール內用週五六假前10–21末單20:30，其餘10–20，地區列無休。"
 },
 {
  "name": "レストラン 高津",
  "name_zh": "Restaurant 高津",
  "name_ja": "レストラン 高津",
  "category": "餐飲",
  "city": "北九州",
  "area": "下關市・岬之町",
  "tabelog": "4.09",
  "tabelog_area": "下關",
  "duration": "1–2 小時",
  "reason": "下關地區食べログ排行前段（4.09）。",
  "notes": "📍 大正時期的洋館，入口要爬約 50 m 階梯。⚠️ 只查證了分數與所在地區，營業時間、價位、是否需預約都未查證——多為高單價或預約制，去之前請用 popup 的食べログ連結自行確認。座標為區域概略位置，導航用 Google Maps 連結。",
  "lat": 33.9516092,
  "lng": 130.9351233,
  "coord_status": "google",
  "area_center": "下關",
  "cuisine": "洋食",
  "google_maps_uri": "https://maps.google.com/?cid=11816304780209342941&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgBIAA",
  "address": "山口県下関市岬之町１３−７"
 },
 {
  "name": "三井倶楽部（レストラン）",
  "name_zh": "三井俱樂部（餐廳）",
  "name_ja": "三井倶楽部",
  "category": "餐飲",
  "city": "北九州",
  "area": "北九州市・門司港",
  "cuisine": "洋食",
  "tabelog": "3.44",
  "tabelog_area": "門司",
  "tabelog_rank": 14,
  "dishes": [
   "ふぐ料理",
   "洋食"
  ],
  "reason": "就在舊門司三井俱樂部（愛因斯坦住過的洋館）裡的餐廳，可以在重要文化財裡吃飯。",
  "area_center": "門司港",
  "lat": 33.9457227,
  "lng": 130.962514,
  "coord_status": "google",
  "google_maps_uri": "https://maps.google.com/?cid=10179529924273055573&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgBIAA",
  "address": "福岡県北九州市門司区港町７−１"
 },
 {
  "name": "三枡",
  "name_ja": "三枡",
  "category": "餐飲",
  "city": "北九州",
  "area": "下關市",
  "cuisine": "海鮮",
  "tabelog": "3.76",
  "tabelog_area": "下関",
  "tabelog_rank": 2,
  "winter": true,
  "dishes": [
   "ふぐ",
   "海鮮"
  ],
  "reason": "下關評分第 2 名（第 1 名是法式），做河豚與海鮮的居酒屋——比正式割烹好入手。",
  "notes": "⚠️ 建議訂位。",
  "area_center": "下關",
  "lat": 33.951061,
  "lng": 130.924253,
  "coord_status": "google"
 },
 {
  "name": "下関くじら館",
  "name_zh": "下關鯨魚館",
  "name_ja": "下関くじら館",
  "category": "餐飲",
  "city": "北九州",
  "area": "下關市",
  "cuisine": "鄉土料理",
  "tabelog": "3.53",
  "tabelog_area": "下関",
  "tabelog_rank": 19,
  "dishes": [
   "鯨料理"
  ],
  "reason": "下關也是日本捕鯨的重要港，這家是鯨魚料理專門店。⚠️ 是否要吃請自行斟酌。",
  "area_center": "下關",
  "lat": 33.951931,
  "lng": 130.929013,
  "coord_status": "google"
 },
 {
  "name": "伽哩本舗 門司港レトロ店",
  "name_zh": "咖哩本舖 門司港復古店",
  "name_ja": "伽哩本舗 門司港レトロ店",
  "category": "餐飲",
  "city": "北九州",
  "area": "北九州市・門司港",
  "cuisine": "洋食",
  "tabelog": "3.55",
  "tabelog_area": "門司",
  "tabelog_rank": 2,
  "dishes": [
   "焼きカレー"
  ],
  "reason": "門司港燒咖哩評分最高的一家（3.55，比 BEAR FRUITS 的 3.50 高），全年供應十幾種燒咖哩。",
  "notes": "2/5 門司港用餐備選，先詢問有無豬肉及豬源高湯；就在門司港復古區內。",
  "area_center": "門司港",
  "lat": 33.945995,
  "lng": 130.96162,
  "coord_status": "google"
 },
 {
  "name": "元祖 瓦そば たかせ 門司港レトロ店",
  "name_zh": "元祖 瓦片蕎麥麵 高瀨 門司港復古店",
  "name_ja": "元祖 瓦そば たかせ 門司港レトロ店",
  "category": "餐飲",
  "city": "北九州",
  "area": "北九州市・門司港",
  "cuisine": "麵食",
  "tabelog": "3.48",
  "tabelog_area": "門司",
  "tabelog_rank": 9,
  "dishes": [
   "瓦そば"
  ],
  "reason": "山口名物「瓦そば」（在燒熱的瓦片上煎茶蕎麥麵）的元祖店分店——2/5 跨海峽那天很應景。",
  "area_center": "門司港",
  "lat": 33.945924,
  "lng": 130.963676,
  "coord_status": "google",
  "review": [
   {
    "id": "P233",
    "visit": "2027-02-05五備",
    "grade": "通",
    "checked": "2026-12-19",
    "evidence": "たかせ門司港レトロ店11–20週三休遇假可調",
    "caution": "2/5週五17時可候選，末收待核，勿用年節表，問麵湯油豬源",
    "urls": [
     "https://www.kawarasoba.jp/mojiko.php",
     "https://www.kaikyo-plaza.com/floor-guide/takase/"
    ]
   }
  ],
  "hours": "たかせ門司港レトロ店11–20週三休遇假可調。"
 },
 {
  "name": "唐戶市場",
  "name_ja": "唐戸市場",
  "category": "餐飲",
  "city": "北九州",
  "area": "下關市",
  "cuisine": "海鮮",
  "winter": true,
  "dishes": [
   "河豚生魚片",
   "河豚湯",
   "壽司（活跳跳馬關街）",
   "鯨魚"
  ],
  "reason": "下關是日本河豚（ふく）的最大集散地，2 月正是河豚季；市場內週五六日與假日有「活跳跳馬關街」壽司攤。",
  "notes": "壽司攤依市場日曆營業，2/5 上午先吃，售完可能提早收攤。",
  "price": "約 ¥2,000–4,000",
  "hours": "活きいき馬関街週五、六08:00–15:00，週日及假日07:00–15:00，逐攤看進貨。",
  "duration": "1.5 小時",
  "coord_status": "nominatim",
  "lat": 33.956624,
  "lng": 130.945817,
  "tabelog": "3.57",
  "tabelog_area": "下関",
  "tabelog_rank": 10,
  "sources": [
   {
    "url": "https://www.karatoichiba.com/images/calendars/2027/img_calendar_2702.png",
    "checked": "2026-12-16"
   },
   {
    "url": "https://www.karatoichiba.com/calendars/",
    "checked": "2026-12-16"
   }
  ],
  "review": [
   {
    "id": "R24",
    "visit": "2027-02-05五 09:55",
    "grade": "通",
    "checked": "2026-12-19",
    "evidence": "活きいき馬関街週五、六08:00–15:00，週日及假日07:00–15:00，逐攤看進貨",
    "caution": "09:55先查休市表，勿套批發05時。問豬骨湯、醬料萃取及共炸，售罄換攤",
    "urls": [
     "https://www.karatoichiba.com/"
    ]
   }
  ]
 },
 {
  "name": "圭順",
  "name_ja": "圭順",
  "category": "餐飲",
  "city": "北九州",
  "area": "北九州市・門司",
  "cuisine": "拉麵",
  "tabelog": "3.51",
  "tabelog_area": "門司",
  "tabelog_rank": 4,
  "reason": "門司地區評分最高的拉麵。",
  "area_center": "門司港",
  "lat": 33.908299,
  "lng": 130.938704,
  "coord_status": "google"
 },
 {
  "name": "天寿し 京町店",
  "name_zh": "天壽司 京町店",
  "name_ja": "天寿し 京町店",
  "category": "餐飲",
  "city": "北九州",
  "area": "北九州市・小倉",
  "cuisine": "壽司",
  "dishes": [
   "關門海峽的握壽司",
   "河豚",
   "赤貝"
  ],
  "reason": "食べログ 4.55／1,015 則——小倉壽司的天花板，全國排名前段的名店。",
  "notes": "⚠️⚠️ 完全預約制且極難訂，人均 ¥20,000 以上。想吃要提前數個月打電話。不是隨便走進去吃得到的店。",
  "price": "¥20,000 以上",
  "duration": "2 小時",
  "coord_status": "nominatim",
  "lat": 33.885216,
  "lng": 130.884434
 },
 {
  "name": "広島お好み焼き 弘々家",
  "name_zh": "廣島大阪燒 弘弘家",
  "name_ja": "広島お好み焼き 弘々家",
  "category": "餐飲",
  "city": "北九州",
  "area": "下關市・山の田",
  "tabelog": "3.74",
  "tabelog_area": "下關",
  "duration": "1–2 小時",
  "reason": "下關地區食べログ排行前段（3.74）。",
  "notes": "⚠️ 只查證了分數與所在地區，營業時間、價位、是否需預約都未查證——多為高單價或預約制，去之前請用 popup 的食べログ連結自行確認。座標為區域概略位置，導航用 Google Maps 連結。",
  "lat": 33.986585,
  "lng": 130.9281955,
  "coord_status": "google",
  "area_center": "下關",
  "cuisine": "廣島燒",
  "google_maps_uri": "https://maps.google.com/?cid=17589692518577891443&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgBIAA",
  "address": "山口県下関市山の田中央町１−１３ 武嶋ビル １階"
 },
 {
  "name": "日和庵",
  "name_ja": "日和庵",
  "category": "餐飲",
  "city": "北九州",
  "area": "下關市・丸山町",
  "tabelog": "3.71",
  "tabelog_area": "下關",
  "duration": "1–2 小時",
  "reason": "下關地區食べログ排行前段（3.71）。",
  "notes": "⚠️ 只查證了分數與所在地區，營業時間、價位、是否需預約都未查證——多為高單價或預約制，去之前請用 popup 的食べログ連結自行確認。座標為區域概略位置，導航用 Google Maps 連結。",
  "lat": 33.95412,
  "lng": 130.932318,
  "coord_status": "google",
  "area_center": "下關",
  "cuisine": "其他",
  "google_maps_uri": "https://maps.google.com/?cid=18132573436871643141&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgBIAA",
  "address": "山口県下関市丸山町５丁目３−１９"
 },
 {
  "name": "旬楽館",
  "name_ja": "旬楽館",
  "category": "餐飲",
  "city": "北九州",
  "area": "下關市",
  "cuisine": "海鮮",
  "tabelog": "3.65",
  "tabelog_area": "下関",
  "tabelog_rank": 5,
  "winter": true,
  "dishes": [
   "ふぐ刺し",
   "ふぐ鍋"
  ],
  "reason": "下關河豚專門店，2 月正季。",
  "notes": "⚠️ 需訂位，河豚套餐價位較高。",
  "area_center": "下關",
  "lat": 33.956552,
  "lng": 130.943336,
  "coord_status": "nominatim"
 },
 {
  "name": "春帆楼 下関本店",
  "name_ja": "春帆楼 下関本店",
  "category": "餐飲",
  "city": "北九州",
  "area": "下關市",
  "cuisine": "海鮮",
  "tabelog": "3.60",
  "tabelog_area": "下関",
  "tabelog_rank": 7,
  "winter": true,
  "dishes": [
   "ふぐ会席"
  ],
  "reason": "日本第一家獲准供應河豚的料亭（1888 年），也是 1895 年馬關條約簽署地——吃河豚兼看歷史現場。",
  "notes": "⚠️ 需訂位，價位高；旁邊就是日清講和記念館。",
  "area_center": "下關",
  "lat": 33.959097,
  "lng": 130.948013,
  "coord_status": "google"
 },
 {
  "name": "田舎庵 小倉本店",
  "hours": "11:00–20:30（L.O. 20:00；年末年始及春秋連休另行公告）",
  "verification": {
   "url": "https://inakaan.com/pages/shop/",
   "checked": "2026-12-19",
   "daily_window": [
    "11:00",
    "20:30"
   ],
   "last_order": "20:00"
  },
  "name_ja": "田舎庵 小倉本店",
  "category": "餐飲",
  "city": "北九州",
  "area": "北九州市・小倉",
  "cuisine": "鰻魚",
  "dishes": [
   "せいろ蒸し（蒸籠鰻魚飯）",
   "鰻魚重",
   "白燒"
  ],
  "reason": "食べログ 3.70／1,522 則——北九州鰻魚老舖，先蒸後烤的九州式作法，是小倉最容易入手的名店。",
  "notes": "田舎庵 19:15 待訂，先問兩人能否預約、醬汁與湯品能否無豬。20:00 末單、20:30 閉店。未訂位且 19:20 仍未入座就改無豬輕食，才有餘裕。預留 70 分用餐，19:30 入座只剩 60 分。已訂位若會延誤，先聯絡確認保留及用餐時間，遵店規。",
  "price": "約 ¥3,000–5,000",
  "duration": "70 分",
  "coord_status": "nominatim",
  "lat": 33.883561,
  "lng": 130.881778,
  "sources": [
   {
    "url": "https://inakaan.com/pages/shop/",
    "checked": "2026-12-19"
   }
  ],
  "review": [
   {
    "id": "R23",
    "visit": "2027-02-04四 19:15",
    "grade": "通",
    "checked": "2026-12-19",
    "evidence": "小倉本店11:00–20:30末單20:00，年末年初春秋連休例外。平台稱訂位有限，兩人能否預約仍需確認",
    "caution": "未訂位且 19:20 仍未入座就改無豬輕食，才有餘裕。預留 70 分用餐，19:30 入座只剩 60 分。已訂位若會延誤，先聯絡確認保留及用餐時間，遵店規。",
    "urls": [
     "https://inakaan.com/pages/shop/",
     "https://tabelog.com/fukuoka/A4004/A400401/40000419/"
    ]
   }
  ]
 },
 {
  "name": "資さんうどん 魚町店",
  "name_zh": "資さん烏龍麵 魚町店",
  "name_ja": "資さんうどん 魚町店",
  "category": "餐飲",
  "city": "北九州",
  "area": "北九州市・小倉",
  "cuisine": "烏龍麵",
  "dishes": [
   "肉ごぼ天うどん",
   "かしわおにぎり",
   "ぼた餅"
  ],
  "reason": "食べログ 3.49／1,237 則——北九州的靈魂烏龍麵，24 小時營業，小倉站步行 8 分。一碗 ¥600 上下。",
  "notes": "點餐前先問高湯、炸油與配料是否含豬。",
  "price": "約 ¥600–1,000",
  "duration": "40 分",
  "coord_status": "nominatim",
  "lat": 33.883572,
  "lng": 130.880679,
  "hours": "魚町店24小時全年無休。",
  "sources": [
   {
    "url": "https://www.sukesanudon.com/map/branch/46/",
    "checked": "2026-12-16"
   }
  ],
  "review": [
   {
    "id": "R19",
    "visit": "2027-02-04四 13:50",
    "grade": "通",
    "checked": "2026-12-19",
    "evidence": "魚町店24小時全年無休",
    "caution": "13:50可規劃，品項未保證，問豬骨湯、共炸",
    "urls": [
     "https://map.sukesanudon.com/detail/46/"
    ]
   }
  ]
 },
 {
  "name": "資さんうどん（小倉）",
  "name_zh": "資さん烏龍麵（小倉）",
  "name_ja": "資さんうどん",
  "category": "餐飲",
  "city": "北九州",
  "area": "北九州市・小倉",
  "cuisine": "麵食",
  "dishes": [
   "肉ごぼ天うどん",
   "かしわご飯",
   "ぼた餅"
  ],
  "reason": "北九州的靈魂食堂，24 小時營業的連鎖烏龍麵店，當地人從小吃到大。飯後的「ぼた餅」是招牌甜點。",
  "notes": "一碗約 ¥600–900；2/4 在小倉轉車時可快速解決一餐。",
  "price": "約 ¥600–900",
  "hours": "24 小時",
  "duration": "25 分",
  "lat": 33.837281,
  "lng": 130.909949,
  "coord_status": "google"
 },
 {
  "name": "辻利茶舗 魚町店",
  "name_ja": "辻利茶舗 魚町店",
  "category": "餐飲",
  "city": "北九州",
  "area": "小倉北區・魚町",
  "cuisine": "抹茶・甜點",
  "dishes": [
   "抹茶甜品",
   "熱茶",
   "茶葉伴手禮"
  ],
  "reason": "魚町的抹茶甜品與茶葉店，Google 4.3★／161 則；冬天需要坐下休息時可用。",
  "notes": "與シロヤ屬重複甜點停留：想吃在地麵包選シロヤ，想坐下喝熱茶選辻利。",
  "hours": "週四 11:00–18:00",
  "duration": "20–30 分",
  "lat": 33.8824277,
  "lng": 130.879639,
  "coord_status": "google"
 },
 {
  "name": "魚正本陣",
  "name_ja": "魚正本陣",
  "category": "餐飲",
  "city": "北九州",
  "area": "下關市",
  "cuisine": "海鮮",
  "tabelog": "3.60",
  "tabelog_area": "下関",
  "tabelog_rank": 9,
  "winter": true,
  "dishes": [
   "ふぐ",
   "地魚"
  ],
  "reason": "下關的居酒屋型河豚店，比料亭輕鬆。",
  "area_center": "下關",
  "lat": 33.959891,
  "lng": 130.942859,
  "coord_status": "nominatim"
 },
 {
  "name": "B-speak",
  "name_ja": "B-speak",
  "category": "餐飲",
  "city": "大分",
  "area": "由布市",
  "cuisine": "甜點・咖啡",
  "dishes": [
   "P-roll（蛋糕捲）"
  ],
  "reason": "由布院最有名的伴手禮，山莊無量塔經營的蛋糕捲，常在中午前售完。",
  "notes": "Pロール 一條 ¥1,620（原味／巧克力）；只能冷藏當天吃，不適合帶回台灣。由布院駅步行約 3 分、無停車場。⚠️ 常在中午前售完，但<b>可以電話預約：取貨日 5 天前起受理，專線 0977-28-2066（只收電話預約）</b>——2/2 要買的話 1/28 起就能打。定休為不定休（一年約 2 次）。",
  "price": "整條約 ¥1,600",
  "hours": "10:00–17:00，不定休",
  "duration": "15 分",
  "lat": 33.265644,
  "lng": 131.359873,
  "coord_status": "nominatim",
  "tabelog": "3.63",
  "tabelog_area": "湯布院",
  "tabelog_rank": 10,
  "sources": [
   {
    "url": "https://www.b-speak.net/",
    "checked": "2026-12-19"
   }
  ]
 },
 {
  "name": "CAFE LA RUCHE",
  "name_ja": "CAFE LA RUCHE",
  "category": "餐飲",
  "city": "大分",
  "area": "由布市",
  "cuisine": "甜點・咖啡",
  "tabelog": "3.53",
  "tabelog_area": "湯布院",
  "tabelog_rank": 19,
  "reason": "金鱗湖畔的咖啡廳（マルク・シャガール美術館併設），看湖景喝咖啡。",
  "area_center": "湯布院",
  "lat": 33.267373,
  "lng": 131.368847,
  "coord_status": "google",
  "hours": "09:00–16:30 末單16:00，週三休，週四不賣麵包，座位不預約。",
  "notes": "⭐ <b>金鱗湖畔的麵包咖啡館</b>，距金鱗湖只有 80 m，落地窗正對湖面。現烤麵包之外還有自製果醬與醃菜；2F 是 GALLERY&SHOP。⚠️ <b>9:00–16:30、O.S. 16:00、週三休</b>——本行程 2/1 是週一有開。💡 距 樹 419 m，抵達日走過來當輕食咖啡剛好。",
  "price": "約 ¥1,000–1,800",
  "review": [
   {
    "id": "R1",
    "visit": "2027-02-01一 15:20",
    "grade": "通",
    "checked": "2026-12-19",
    "evidence": "09:00–16:30 末單16:00，週三休，週四不賣麵包，座位不預約",
    "caution": "15:20到僅40分可點，遇包場改點。問麵包豬油、火腿、明膠及共夾",
    "urls": [
     "https://cafelaruche.jp/"
    ]
   }
  ]
 },
 {
  "name": "JIMGU",
  "name_ja": "JIMGU",
  "category": "餐飲",
  "city": "大分",
  "area": "由布市",
  "cuisine": "洋食",
  "tabelog": "3.88",
  "tabelog_area": "湯布院",
  "tabelog_rank": 3,
  "reason": "湯布院第 3 名、非旅館類的第 1 名。創新料理（イノベーティブ），是湯布院近年最受注目的餐廳。",
  "notes": "⚠️ 需訂位。",
  "area_center": "湯布院",
  "lat": 33.276365,
  "lng": 131.365192,
  "coord_status": "google"
 },
 {
  "name": "SNOOPY茶屋 由布院店",
  "name_ja": "SNOOPY茶屋 由布院店",
  "category": "餐飲",
  "city": "大分",
  "area": "由布市・湯之坪街道",
  "cuisine": "甜點・咖啡",
  "dishes": [
   "史奴比造型和風甜點",
   "和風午餐套餐",
   "限定周邊商品"
  ],
  "reason": "⭐ 把史奴比與和風揉在一起的主題茶屋，<b>就在湯之坪街道上</b>（川上 1540-2），距金鱗湖走路幾分鐘。商店（大量由布院限定周邊）與茶屋在同一棟。造型甜點與和風午餐都有。",
  "notes": "午間街道散步時喝咖啡，14:35 前上車。",
  "price": "約 ¥1,000–2,000",
  "hours": "冬季 12/6–3/5 茶屋 10:00–16:30，午餐最後點餐 15:30、咖啡及外帶 16:00，商店 09:30–17:00",
  "duration": "40–60 分",
  "coord_status": "google",
  "lat": 33.266575,
  "lng": 131.365617,
  "sources": [
   {
    "url": "https://www.snoopychaya.jp/page/2/",
    "checked": "2026-12-16"
   },
   {
    "url": "https://www.snoopychaya.jp/",
    "checked": "2026-12-19"
   }
  ]
 },
 {
  "name": "おやど二本の葦束",
  "name_zh": "旅宿 二本葦束",
  "name_ja": "おやど二本の葦束",
  "category": "餐飲",
  "city": "大分",
  "area": "由布市・川北",
  "tabelog": "3.74",
  "tabelog_area": "湯布院",
  "duration": "1–2 小時",
  "reason": "湯布院地區食べログ排行前段（3.74）。",
  "notes": "⚠️ 只查證了分數與所在地區，營業時間、價位、是否需預約都未查證——多為高單價或預約制，去之前請用 popup 的食べログ連結自行確認。座標為區域概略位置，導航用 Google Maps 連結。",
  "lat": 33.262023,
  "lng": 131.3359806,
  "coord_status": "google",
  "area_center": "湯布院",
  "cuisine": "和食",
  "google_maps_uri": "https://maps.google.com/?cid=2385430233505685692&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgBIAA",
  "address": "大分県由布市湯布院町川北９１８−１８"
 },
 {
  "name": "みくま飯店",
  "name_zh": "三隈飯店",
  "name_ja": "みくま飯店",
  "category": "餐飲",
  "city": "大分",
  "area": "日田市",
  "cuisine": "麵食",
  "tabelog": "3.48",
  "tabelog_area": "日田市",
  "tabelog_rank": 7,
  "dishes": [
   "日田焼きそば"
  ],
  "reason": "日田燒麵的另一家名店，與想夫恋 並列雙璧。",
  "area_center": "日田",
  "lat": 33.312394,
  "lng": 130.932642,
  "coord_status": "google"
 },
 {
  "name": "みっふぃー森のきっちん 由布院店",
  "name_zh": "米飛兔 森之廚房 由布院店",
  "name_ja": "みっふぃー森のきっちん＆べーかりー 湯布院店",
  "category": "餐飲",
  "city": "大分",
  "area": "由布市・湯之坪街道",
  "cuisine": "麵包・甜點",
  "dishes": [
   "米飛兔造型麵包",
   "限定周邊商品",
   "外帶烘焙品"
  ],
  "reason": "⭐ 以「森×米飛兔（Miffy）」為主題的<b>麵包店併設商店</b>，2019/10 開幕，就在湯之坪街道旁（川上ソノ田 1503-8）。造型麵包做得很細，另有大量由布院限定周邊。跟 SNOOPY茶屋 是同一家公司（寺子屋）經營的姊妹店，兩家都在同一條街上。",
  "notes": "⚠️ <b>9:30–17:30、年中無休</b>（TEL 0977-76-5960）——比 SNOOPY茶屋 開得早也關得晚。⭐ <b>距 SNOOPY茶屋 只有 68 m</b>、距金鱗湖 315 m、距湯之坪街道 261 m，是同一個街區。💡 <b>是麵包店而不是餐廳</b>，最適合外帶——2/3 早上買完，12:01 上ゆふいんの森 在車上吃剛好。",
  "price": "麵包約 ¥300–600／個",
  "hours": "9:30–17:30；年中無休",
  "duration": "25–40 分",
  "coord_status": "google",
  "lat": 33.267188,
  "lng": 131.365695
 },
 {
  "name": "ゆふいん山椒郎",
  "name_zh": "由布院 山椒郎",
  "name_ja": "ゆふいん山椒郎",
  "category": "餐飲",
  "city": "大分",
  "area": "由布市・由布院",
  "cuisine": "鄉土料理",
  "dishes": [
   "ゆふいん弁当（由布院便當）",
   "豐後牛",
   "在地野菜"
  ],
  "reason": "食べログ 3.42／179 則——由布院在地食材的鄉土料理，招牌的由布院便當是分格便當盒，份量與價位都比會席輕。",
  "notes": "1 月上旬再核。兩日均不作備選。2/1 13:47 到站，直走 9–10 分僅餘 3–4 分，未計下車排隊，14:00 寄物更不及。帶成分清楚的輕食，晚餐照原行程。2/2 週二休，不適用。",
  "price": "約 ¥2,000–3,000",
  "duration": "70 分",
  "coord_status": "overpass",
  "lat": 33.261008,
  "lng": 131.361384,
  "review": [
   {
    "id": "P253",
    "visit": "2027-02-01一/02二 僅查閱",
    "grade": "衝",
    "checked": "2026-12-19",
    "evidence": "川上2850-5，官旅列午餐 11:00–14:00 不預約，晚餐 18:00 起預約制，週二三休。另文及平台列晚餐僅五至日，週一晚未證",
    "caution": "1 月上旬再核。兩日均不作備選。2/1 13:47 到站，直走 9–10 分僅餘 3–4 分，未計下車排隊，14:00 寄物更不及。帶成分清楚的輕食，晚餐照原行程。2/2 週二休，不適用。",
    "urls": [
     "https://yufuin.gr.jp/feature/feature-6303/",
     "https://yufuin.gr.jp/feature/feature-2949/",
     "https://tabelog.com/oita/A4402/A440201/44007612/"
    ],
    "scope": "晚餐日有出入"
   }
  ],
  "hours": "由布院觀光資料列 11:00–14:00 午餐不預約，18:00 起預約制，週二、三休。平台晚餐日期有出入。",
  "referenceOnly": true
 },
 {
  "name": "テオムラタ（theomurata）",
  "name_zh": "Theo Murata（巧克力）",
  "name_ja": "テオムラタ",
  "category": "餐飲",
  "city": "大分",
  "area": "由布市・アルテジオ",
  "cuisine": "巧克力・伴手禮",
  "dishes": [
   "巧克力",
   "精緻包裝甜點"
  ],
  "reason": "與空想之森 アルテジオ同區的巧克力專門店，Google 4.4★／96 則；比冷藏蛋糕更適合攜帶。",
  "notes": "週三休。與美術館同為 16:30 結束營業，抵達後先買再參觀。",
  "hours": "10:00–16:30；週三休",
  "duration": "10–15 分",
  "lat": 33.2757462,
  "lng": 131.3685713,
  "coord_status": "google"
 },
 {
  "name": "一番どり",
  "name_zh": "一番雞（燒鳥）",
  "name_ja": "一番どり",
  "category": "餐飲",
  "city": "大分",
  "area": "日田市",
  "cuisine": "燒鳥",
  "tabelog": "3.58",
  "tabelog_area": "日田市",
  "tabelog_rank": 3,
  "reason": "日田市第 3 名，雞料理。",
  "area_center": "日田",
  "lat": 33.317383,
  "lng": 130.933287,
  "coord_status": "google"
 },
 {
  "name": "三久",
  "name_ja": "三久",
  "category": "餐飲",
  "city": "大分",
  "area": "日田市",
  "cuisine": "拉麵",
  "tabelog": "3.55",
  "tabelog_area": "日田市",
  "tabelog_rank": 4,
  "reason": "日田評分最高的拉麵。",
  "area_center": "日田",
  "lat": 33.317056,
  "lng": 130.932628,
  "coord_status": "google"
 },
 {
  "name": "地鶏家（別府）",
  "name_ja": "地鶏家 別府",
  "category": "餐飲",
  "city": "大分",
  "area": "別府市・照波園町",
  "cuisine": "清真・和食",
  "halal": true,
  "halal_cert": "ハラール認証",
  "dishes": [
   "雞肉料理"
  ],
  "reason": "大分縣少數持清真認證的日式餐廳（雞料理），在別府。",
  "notes": "⚠️ 由布院搭 JR 約 1 小時；本趟行程不排別府，要吃需另外安排半天。",
  "area_center": "別府",
  "lat": 33.319375,
  "lng": 131.496275,
  "coord_status": "google",
  "google_maps_uri": "https://maps.google.com/?cid=7308541136852101673&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgBIAA",
  "address": "大分県別府市照波園町１３−１７"
 },
 {
  "name": "寶屋 本店",
  "name_ja": "寶屋 本店",
  "category": "餐飲",
  "city": "大分",
  "area": "日田市",
  "cuisine": "鄉土料理",
  "tabelog": "3.44",
  "tabelog_area": "日田市",
  "tabelog_rank": 9,
  "reason": "日田的老食堂。",
  "area_center": "日田",
  "lat": 33.317411,
  "lng": 130.937945,
  "coord_status": "nominatim"
 },
 {
  "name": "御菓子司 花麹菊家",
  "name_ja": "御菓子司 花麹菊家",
  "category": "餐飲",
  "city": "大分",
  "area": "由布市・湯之坪街道",
  "cuisine": "甜點・伴手禮",
  "dishes": [
   "布丁銅鑼燒",
   "由布院包裝甜點"
  ],
  "reason": "湯之坪街道的甜點伴手禮店，Google 4.1★／251 則；適合想找包裝甜品時順路補買。",
  "notes": "優先級低於 Milch、B-speak 與 theomurata；已買足甜品即可跳過。",
  "hours": "10:00–17:00",
  "duration": "10–15 分",
  "lat": 33.2675044,
  "lng": 131.3641416,
  "coord_status": "google"
 },
 {
  "name": "想夫恋 日田本店",
  "name_ja": "想夫恋 日田総本店",
  "category": "餐飲",
  "city": "大分",
  "area": "日田市",
  "cuisine": "麵食",
  "dishes": [
   "日田焼きそば",
   "餃子"
  ],
  "reason": "日田燒麵（日田焼きそば）的元祖店，麵先煎到帶焦脆再炒，跟一般日式炒麵完全是兩種東西，是日田唯一的必吃。",
  "notes": "約 ¥800–1,200；官方店名是「日田総本店」（日田市若宮町 416-1，日田站附近），豆田町一帶另有分店。定休日只有元日與少數不定休。",
  "price": "約 ¥800–1,200",
  "hours": "11:00–21:30",
  "duration": "40 分",
  "coord_status": "google",
  "lat": 33.310829,
  "lng": 130.942062,
  "tabelog": "3.71",
  "tabelog_area": "日田市",
  "tabelog_rank": 1
 },
 {
  "name": "戸山うなぎ",
  "name_zh": "戶山鰻魚",
  "name_ja": "戸山うなぎ",
  "category": "餐飲",
  "city": "大分",
  "area": "日田市",
  "cuisine": "鰻魚",
  "tabelog": "3.54",
  "tabelog_area": "日田市",
  "tabelog_rank": 6,
  "reason": "日田的鰻魚老店。",
  "area_center": "日田",
  "lat": 33.305366,
  "lng": 130.944963,
  "coord_status": "google"
 },
 {
  "name": "日田まぶし千屋",
  "name_zh": "日田釜飯 千屋（鰻魚）",
  "name_ja": "日田まぶし千屋",
  "category": "餐飲",
  "city": "大分",
  "area": "日田市",
  "cuisine": "鰻魚",
  "tabelog": "3.54",
  "tabelog_area": "日田市",
  "tabelog_rank": 5,
  "dishes": [
   "日田まぶし（鰻魚三吃）"
  ],
  "reason": "日田的鰻魚三吃，與由布院的「由布まぶし 心」是同一種吃法。",
  "area_center": "日田",
  "lat": 33.327285,
  "lng": 130.937331,
  "coord_status": "google"
 },
 {
  "name": "檪の丘",
  "name_zh": "櫟之丘（窯烤披薩）",
  "name_ja": "檪の丘",
  "category": "餐飲",
  "city": "大分",
  "area": "由布市",
  "cuisine": "洋食",
  "tabelog": "3.67",
  "tabelog_area": "湯布院",
  "tabelog_rank": 8,
  "dishes": [
   "石窯ピッツァ"
  ],
  "reason": "由布岳山腳的窯烤披薩，露臺正對由布岳。",
  "notes": "⚠️ 離市街有距離，需開車或計程車。",
  "area_center": "湯布院",
  "lat": 33.263267,
  "lng": 131.329941,
  "coord_status": "google"
 },
 {
  "name": "湯の岳庵",
  "name_zh": "湯之岳庵",
  "name_ja": "湯の岳庵",
  "category": "餐飲",
  "city": "大分",
  "area": "由布市",
  "cuisine": "鄉土料理",
  "tabelog": "3.74",
  "tabelog_area": "湯布院",
  "tabelog_rank": 5,
  "reason": "亀の井別荘 館內的餐廳，非住客也能用餐——想吃到御三家水準的料理但不住那裡，這是最直接的方式。",
  "notes": "⭐ <b>亀の井別荘（由布院御三家）館內的山家料理店，非住客也能用餐</b>，就在金鱗湖旁。食べログ 3.74。⚠️ 11:00–21:00、L.O.21:00，時段很寬；<b>不定休（約每年 2 次）</b>。⚠️ 建議訂位（0977-84-2970）。💡 同一個院子裡就是茶房 天井棧敷。",
  "area_center": "湯布院",
  "lat": 33.266123,
  "lng": 131.368644,
  "coord_status": "google",
  "hours": "11:00–21:00（L.O.21:00）；不定休（約每年 2 次）"
 },
 {
  "name": "甘味茶屋",
  "name_ja": "甘味茶屋 別府",
  "category": "餐飲",
  "city": "大分",
  "area": "別府市",
  "cuisine": "清真・甜點",
  "halal": "友善",
  "halal_cert": "豚肉不使用",
  "tabelog": "3.58",
  "tabelog_area": "別府",
  "tabelog_rank": 20,
  "dishes": [
   "だんご汁",
   "やせうま",
   "郷土料理"
  ],
  "reason": "大分鄉土甜點與輕食，Tabelog 3.58，被 Halal Gourmet Japan 列為不使用豬肉。",
  "notes": "⚠️ Halal Gourmet Japan 把它標在由布市／湯布院，但 Tabelog 顯示在別府市——出發前請自行確認你要去的是哪一家分店。⚠️「不使用豬肉」不等於清真認證。",
  "area_center": "別府",
  "lat": 33.310572,
  "lng": 131.486642,
  "coord_status": "nominatim"
 },
 {
  "name": "由布まぶし 心（金鱗湖本店）",
  "name_zh": "由布釜飯 心（金鱗湖本店）",
  "name_ja": "由布まぶし「心」金鱗湖本店",
  "category": "餐飲",
  "city": "大分",
  "area": "由布市・金鱗湖",
  "cuisine": "鄉土料理",
  "dishes": [
   "豐後牛まぶし",
   "鰻魚まぶし",
   "地雞まぶし"
  ],
  "reason": "⭐ <b>豐後牛（或鰻魚）まぶし</b>三吃：先吃原味、再加藥味、最後淋高湯做茶泡飯。<b>金鱗湖旁的本店</b>，從湖畔走過來就是，氣氛比站前支店好。",
  "notes": "⚠️ <b>10:30–18:30，但 L.O. 只到 17:30</b>——想當晚餐吃就得 16:00 前進去。⚠️ <b>週二休</b>（駅前支店不定休）。⚠️ <b>不接受預約、現場排隊</b>。約 ¥2,500–3,500。💡 想吃到更晚就去站前的駅前支店（L.O.19:30）。",
  "price": "約 ¥2,500–3,500",
  "hours": "10:30–18:30（L.O.17:30）；⚠️ 週二休",
  "duration": "1 小時",
  "coord_status": "google",
  "lat": 33.267185,
  "lng": 131.367853
 },
 {
  "name": "由布まぶし 心（駅前支店）",
  "name_zh": "由布釜飯 心（站前支店）",
  "name_ja": "由布まぶし「心」湯布院駅前支店",
  "category": "餐飲",
  "city": "大分",
  "area": "由布市・由布院站前",
  "cuisine": "鄉土料理",
  "coord_status": "google",
  "dishes": [
   "豐後牛まぶし",
   "地雞まぶし",
   "鰻魚まぶし"
  ],
  "reason": "由布院駅前的人氣飯類名店，把豐後牛鋪在釜飯上，吃法有三段（原味 → 蔥薑 → 茶泡飯）。",
  "notes": "約 ¥2,500–3,500；不接受預約要現場排隊。⭐ <b>由布院站步行 1–2 分</b>，是兩家分店裡開得比較晚、不定休，週二仍需確認——本行程 2/2（週二）午餐排這家。⚠️ 另一家<b>金鱗湖本店 10:30–18:30（L.O.17:30）、週二休</b>。",
  "price": "約 ¥2,500–3,500",
  "hours": "湯布院駅前店10:30–20:30末單19:30，不定休。",
  "duration": "1 小時",
  "lat": 33.262965,
  "lng": 131.355675,
  "sources": [
   {
    "url": "https://yufumabushi-shin.com/about.html",
    "checked": "2026-12-18"
   }
  ],
  "review": [
   {
    "id": "R6",
    "visit": "2027-02-02二 11:30",
    "grade": "通",
    "checked": "2026-12-19",
    "evidence": "湯布院駅前店10:30–20:30末單19:30，不定休",
    "caution": "勿套金鱗湖本店。11:30排隊先問湯底",
    "urls": [
     "https://yufumabushi-shin.com/"
    ]
   }
  ]
 },
 {
  "name": "由布院 鞠智",
  "name_ja": "由布院 鞠智",
  "category": "餐飲",
  "city": "大分",
  "area": "由布市",
  "cuisine": "甜點・咖啡",
  "tabelog": "3.57",
  "tabelog_area": "湯布院",
  "tabelog_rank": 15,
  "dishes": [
   "どら焼き"
  ],
  "reason": "湯之坪街道上的銅鑼燒與咖啡，建築本身也很有設計感。",
  "area_center": "湯布院",
  "lat": 33.266253,
  "lng": 131.361945,
  "coord_status": "google"
 },
 {
  "name": "由布院ミルヒ",
  "name_zh": "由布院 Milch（起司蛋糕）",
  "name_ja": "由布院ミルヒ",
  "category": "餐飲",
  "city": "大分",
  "area": "由布市・湯之坪街道",
  "cuisine": "甜點・咖啡",
  "dishes": [
   "起司甜品",
   "布丁",
   "半熟起司蛋糕"
  ],
  "reason": "湯之坪街道的人氣甜品店，Google 4.5★／1,734 則；適合在由布院散步時現吃。",
  "notes": "現吃優先；個別甜品可能含明膠、洋酒或來源不明的乳化劑，不吃豬者現場確認。",
  "hours": "10:30–17:30",
  "duration": "15–20 分",
  "lat": 33.2662305,
  "lng": 131.3615926,
  "coord_status": "google",
  "tabelog": "3.57",
  "tabelog_area": "湯布院",
  "tabelog_rank": 16,
  "sources": [
   {
    "url": "https://www.milch-japan.co.jp/shops/",
    "checked": "2026-12-19"
   }
  ]
 },
 {
  "name": "茶房 天井棧敷",
  "name_ja": "茶房 天井棧敷",
  "category": "餐飲",
  "city": "大分",
  "area": "由布市",
  "cuisine": "甜點・咖啡",
  "tabelog": "3.66",
  "tabelog_area": "湯布院",
  "tabelog_rank": 9,
  "dishes": [
   "モンブラン",
   "蜂蜜咖啡"
  ],
  "reason": "亀の井別荘 的茶房，江戶時代穀倉改建，湯布院最有氣氛的咖啡廳。",
  "notes": "末單時間查不到，出發前自行確認（0977-85-2866）。下午可能客滿。",
  "area_center": "湯布院",
  "lat": 33.266075,
  "lng": 131.368346,
  "coord_status": "google",
  "hours": "09:00–17:00，不定休",
  "price": "約 ¥1,000–1,500",
  "sources": [
   {
    "url": "https://www.kamenoi-bessou.jp/facility/cafe-bar/",
    "checked": "2026-12-18"
   }
  ],
  "verification": {
   "url": "https://www.kamenoi-bessou.jp/facility/cafe-bar/",
   "checked": "2026-12-18",
   "daily_window": [
    "09:00",
    "17:00"
   ]
  },
  "review": [
   {
    "id": "R9",
    "visit": "2027-02-02二 16:10",
    "grade": "通",
    "checked": "2026-12-19",
    "evidence": "茶房09:00–17:00不定休約年兩次，30席",
    "caution": "16:10可能已截單，提前或略過。問甜點豬明膠、油脂，酒吧另計",
    "urls": [
     "https://www.kamenoi-bessou.jp/facility/cafe-bar/"
    ]
   }
  ]
 },
 {
  "name": "金賞可樂餅（湯之坪）",
  "name_ja": "由布院 金賞コロッケ",
  "category": "餐飲",
  "city": "大分",
  "area": "由布市",
  "cuisine": "甜點・咖啡",
  "dishes": [
   "金賞可樂餅",
   "布丁",
   "霜淇淋"
  ],
  "reason": "湯之坪街道上的招牌小吃，一顆約 ¥200。",
  "notes": "⚠️ 肉餡與豬源未確認，先問肉種、豬油、調味料和共用炸油，無法確認就略過。街道上的甜點與小吃店 17:30 前都會打烊。",
  "price": "約 ¥200–600",
  "hours": "09:00–17:30",
  "duration": "20 分",
  "lat": 33.267671,
  "lng": 131.365781,
  "coord_status": "nominatim"
 },
 {
  "name": ".know",
  "name_ja": ".know",
  "category": "餐飲",
  "city": "熊本",
  "area": "熊本市・西阿弥陀寺町",
  "tabelog": "3.84",
  "tabelog_area": "熊本",
  "duration": "1–2 小時",
  "reason": "熊本地區食べログ排行前段（3.84）。",
  "notes": "⚠️ 只查證了分數與所在地區，營業時間、價位、是否需預約都未查證——多為高單價或預約制，去之前請用 popup 的食べログ連結自行確認。座標為區域概略位置，導航用 Google Maps 連結。",
  "lat": 32.7939476,
  "lng": 130.6951576,
  "coord_status": "google",
  "area_center": "熊本",
  "cuisine": "其他",
  "google_maps_uri": "https://maps.google.com/?cid=9431139705054867161&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgBIAA",
  "address": "熊本県熊本市中央区西阿弥陀寺町６−６ 商工クラブ 1F"
 },
 {
  "name": "IL CASINO",
  "name_ja": "IL CASINO",
  "category": "餐飲",
  "city": "熊本",
  "area": "熊本市・手取本町",
  "tabelog": "3.86",
  "tabelog_area": "熊本",
  "duration": "1–2 小時",
  "reason": "熊本地區食べログ排行前段（3.86）。",
  "notes": "⚠️ 只查證了分數與所在地區，營業時間、價位、是否需預約都未查證——多為高單價或預約制，去之前請用 popup 的食べログ連結自行確認。座標為區域概略位置，導航用 Google Maps 連結。",
  "lat": 32.8031143,
  "lng": 130.708716,
  "coord_status": "google",
  "area_center": "熊本",
  "cuisine": "洋食",
  "google_maps_uri": "https://maps.google.com/?cid=51804321841709359&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgBIAA",
  "address": "熊本県熊本市中央区手取本町３−７"
 },
 {
  "name": "むつ五郎",
  "name_zh": "陸奧五郎",
  "name_ja": "むつ五郎",
  "category": "餐飲",
  "city": "熊本",
  "area": "熊本市",
  "cuisine": "鄉土料理",
  "tabelog": "3.68",
  "tabelog_area": "熊本市",
  "tabelog_rank": 20,
  "dishes": [
   "馬肉料理",
   "郷土料理"
  ],
  "reason": "熊本鄉土料理與馬肉。",
  "area_center": "熊本",
  "lat": 32.800789,
  "lng": 130.706014,
  "coord_status": "google"
 },
 {
  "name": "むら上",
  "name_zh": "村上（壽司）",
  "name_ja": "むら上",
  "category": "餐飲",
  "city": "熊本",
  "area": "熊本市",
  "cuisine": "壽司",
  "tabelog": "4.28",
  "tabelog_area": "熊本市",
  "tabelog_rank": 1,
  "reason": "熊本市第 1 名（4.28），壽司。",
  "notes": "⚠️ 極難訂。",
  "area_center": "熊本",
  "lat": 32.800056,
  "lng": 130.700981,
  "coord_status": "google"
 },
 {
  "name": "ステーキハウス バロン",
  "name_zh": "牛排館 Baron",
  "name_ja": "ステーキハウス バロン",
  "category": "餐飲",
  "city": "熊本",
  "area": "熊本市・下通",
  "tabelog": "3.88",
  "tabelog_area": "熊本",
  "duration": "1–2 小時",
  "reason": "熊本地區食べログ排行前段（3.88）。",
  "notes": "⚠️ 只查證了分數與所在地區，營業時間、價位、是否需預約都未查證——多為高單價或預約制，去之前請用 popup 的食べログ連結自行確認。座標為區域概略位置，導航用 Google Maps 連結。",
  "lat": 32.8007336,
  "lng": 130.7073588,
  "coord_status": "google",
  "area_center": "熊本",
  "cuisine": "肉料理",
  "google_maps_uri": "https://maps.google.com/?cid=13206351657385979574&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgBIAA",
  "address": "熊本県熊本市中央区下通１丁目９−４ 宇都宮ビル ２階"
 },
 {
  "name": "五郎八",
  "name_ja": "五郎八",
  "category": "餐飲",
  "city": "熊本",
  "area": "熊本市",
  "cuisine": "鄉土料理",
  "tabelog": "3.73",
  "tabelog_area": "熊本市",
  "tabelog_rank": 10,
  "dishes": [
   "馬刺し",
   "ホルモン"
  ],
  "reason": "熊本馬肉評分最高的店之一，居酒屋形式比菅乃屋 輕鬆。",
  "area_center": "熊本",
  "lat": 32.789849,
  "lng": 130.732885,
  "coord_status": "nominatim"
 },
 {
  "name": "勝烈亭 新市街本店",
  "name_ja": "勝烈亭 新市街本店",
  "category": "餐飲",
  "city": "熊本",
  "area": "熊本市",
  "cuisine": "洋食",
  "tabelog": "3.69",
  "tabelog_area": "熊本市",
  "tabelog_rank": 18,
  "dishes": [
   "ヒレカツ",
   "ロースカツ"
  ],
  "reason": "熊本最有名的炸豬排，就在熊本城下的新市街商店街。",
  "area_center": "熊本",
  "lat": 32.798616,
  "lng": 130.705876,
  "coord_status": "google"
 },
 {
  "name": "洋食の店 橋本",
  "name_zh": "洋食之店 橋本",
  "name_ja": "洋食の店 橋本",
  "category": "餐飲",
  "city": "熊本",
  "area": "熊本市",
  "cuisine": "洋食",
  "tabelog": "3.94",
  "tabelog_area": "熊本市",
  "tabelog_rank": 3,
  "reason": "熊本第 3 名的老派洋食店，3.94 卻是平價路線。",
  "area_center": "熊本",
  "lat": 32.804007,
  "lng": 130.710548,
  "coord_status": "google"
 },
 {
  "name": "熊本ラーメン 黒亭 本店",
  "name_zh": "熊本拉麵 黑亭 本店",
  "name_ja": "熊本ラーメン 黒亭 本店",
  "category": "餐飲",
  "city": "熊本",
  "area": "熊本市",
  "cuisine": "拉麵",
  "tabelog": "3.68",
  "tabelog_area": "熊本市",
  "tabelog_rank": 19,
  "dishes": [
   "熊本拉麵（焦蒜油）"
  ],
  "reason": "熊本拉麵的代表，1957 年創業，焦蒜油（マー油）是熊本與博多豚骨最大的差別。",
  "area_center": "熊本",
  "lat": 32.786146,
  "lng": 130.691736,
  "coord_status": "google"
 },
 {
  "name": "菅乃屋 銀座通り店",
  "name_zh": "菅乃屋 銀座通店（馬肉）",
  "name_ja": "菅乃屋 銀座通り店",
  "category": "餐飲",
  "city": "熊本",
  "area": "熊本市・下通",
  "cuisine": "馬肉",
  "dishes": [
   "馬刺し（霜降り・赤身）",
   "馬肉壽司",
   "馬肉すき焼き"
  ],
  "reason": "⭐ <b>Google 4.5★／1,127 則——熊本馬肉店裡評分與評論數雙高的一家</b>。自家牧場一貫生產的馬肉老舖，熊本第一名物馬刺し且不含豬肉。<br>⭐ <b>最關鍵的是它全週 11:30–14:30 都做午餐</b>，週六沒有例外。⚠️ 不要改去「馬桜 下通り店」：週六 16:00 才開，只做晚餐。",
  "notes": "⚠️ <b>建議先訂位</b>（096-312-3618）。位置在 <b>ダイワロイネットホテル熊本銀座通り PREMIER 2F</b>（下通1-9-1），<b>距櫻之馬場城彩苑約 570 m</b>。<br>⭐ <b>營業時間：全週 11:30–14:30／17:00–22:00</b>。",
  "price": "午 約 ¥2,000–4,000／晚 約 ¥5,000–8,000",
  "duration": "90 分",
  "coord_status": "google",
  "lat": 32.8006975,
  "lng": 130.7071243,
  "hours": "11:30–14:30／17:00–22:00（全週同）"
 },
 {
  "name": "馬桜 下通り店",
  "name_zh": "馬櫻 下通店（馬肉）",
  "name_ja": "馬桜 下通り店",
  "category": "餐飲",
  "city": "熊本",
  "area": "熊本市・下通",
  "cuisine": "馬肉",
  "dishes": [
   "馬刺し",
   "馬肉握壽司",
   "馬肉套餐"
  ],
  "reason": "食べログ 3.52／601 則——馬肉專門店，評論數比同分的菅乃屋厚一倍。熊本第一名物馬刺し，且不含豬肉。",
  "notes": "⚠️⚠️ <b>這家不做午餐</b>：<b>週一～週五 17:00–23:00、週六日 16:00–23:00</b>——<b>週六只做晚餐</b>，熊本白天的午餐請去 <b>菅乃屋 銀座通り店</b>（全週 11:30–14:30 有午餐）。<br>💡 晚餐時段在熊本的話，這家是好選擇（4.1★／894 則），就在下通商店街上。",
  "price": "約 ¥4,000–6,000",
  "duration": "90 分",
  "coord_status": "nominatim",
  "lat": 32.799941,
  "lng": 130.708312,
  "hours": "平日・金 17:00–23:00／土日 16:00–23:00（僅晚餐）"
 },
 {
  "name": "馬桜 銀座通り店",
  "name_zh": "馬櫻 銀座通店（馬肉）",
  "name_ja": "馬桜 銀座通り店",
  "category": "餐飲",
  "city": "熊本",
  "area": "熊本市・銀座通り",
  "cuisine": "馬肉",
  "dishes": [
   "馬刺し六種盛",
   "馬肉握壽司",
   "馬肉すき焼き"
  ],
  "reason": "馬桜 的另一家分店，Google <b>4.2★／757 則</b>。<b>與只做晚餐的下通り店不同，銀座通り店週六日中午 12:00–14:30 有午餐</b>——2/6（週六）想吃馬桜 的話只能來這家。",
  "notes": "⭐ <b>營業時間：週一～週四 17:00–22:00、週五 17:00–23:00、週六 12:00–14:30／17:00–23:00、週日 12:00–14:30／17:00–22:00</b>——<b>平日中午不營業</b>。距城彩苑約 660 m。⚠️ 建議先訂位。",
  "price": "午 約 ¥2,000–4,000／晚 約 ¥4,000–6,000",
  "hours": "週六日 12:00–14:30／17:00–23:00；平日僅晚餐 17:00 起",
  "duration": "90 分",
  "coord_status": "google",
  "lat": 32.8006,
  "lng": 130.7069
 },
 {
  "name": "鮨中村",
  "name_ja": "鮨中村",
  "category": "餐飲",
  "city": "熊本",
  "area": "熊本市・坪井",
  "tabelog": "4.06",
  "tabelog_area": "熊本",
  "duration": "1–2 小時",
  "reason": "熊本地區食べログ排行前段（4.06）。",
  "notes": "⚠️ 只查證了分數與所在地區，營業時間、價位、是否需預約都未查證——多為高單價或預約制，去之前請用 popup 的食べログ連結自行確認。座標為區域概略位置，導航用 Google Maps 連結。",
  "lat": 32.8101972,
  "lng": 130.7101717,
  "coord_status": "google",
  "area_center": "熊本",
  "cuisine": "壽司",
  "google_maps_uri": "https://maps.google.com/?cid=9186417911524372865&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgBIAA",
  "address": "熊本県熊本市中央区坪井１丁目４−２１"
 },
 {
  "name": "Blue Bottle Coffee 福岡天神カフェ",
  "name_zh": "Blue Bottle Coffee 福岡天神咖啡",
  "name_ja": "ブルーボトルコーヒー 福岡天神カフェ",
  "category": "餐飲",
  "city": "福岡",
  "area": "中央區・天神",
  "activities": [
   "藍瓶咖啡",
   "福岡首間街邊店",
   "警固神社旁"
  ],
  "reason": "藍瓶咖啡在福岡的首間街邊門市，就在警固神社旁、天神地下街出口附近。",
  "notes": "逛天神時的休息點。",
  "duration": "30 分",
  "coord_status": "google",
  "lat": 33.587411,
  "lng": 130.39971,
  "source": "PTT Street_Style 板推薦整理",
  "address": "福岡県福岡市中央区天神2-2-20 警固神社社務所ビル 1階⁠",
  "hours": "週一–週日 8:00–20:00",
  "cuisine": "甜點・咖啡"
 },
 {
  "name": "Kafe Toruko",
  "name_ja": "Kafe Toruko",
  "category": "餐飲",
  "city": "福岡",
  "area": "中央區・六本松",
  "cuisine": "清真・中東",
  "halal": true,
  "halal_cert": "ハラール対応",
  "dishes": [
   "ケバブ",
   "トルコ料理"
  ],
  "reason": "六本松的土耳其料理／清真對應餐廳。福岡市內想吃中東・土耳其料理時可作為備選。",
  "notes": "⚠️ 出發前請再確認營業狀況。",
  "area_center": "天神",
  "lat": 33.5806607,
  "lng": 130.379058,
  "coord_status": "google",
  "google_maps_uri": "https://maps.google.com/?cid=17853224437483228901&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgBIAA",
  "address": "福岡県福岡市中央区六本松１丁目３−１４"
 },
 {
  "name": "LIVING STEREO",
  "name_ja": "LIVING STEREO MUSIC BAR & RECORD STORE",
  "category": "餐飲",
  "city": "福岡",
  "area": "中央區・藥院",
  "activities": [
   "黑膠唱片行",
   "咖啡＋酒吧",
   "Loopwheeler 後方"
  ],
  "reason": "★★★★★ 質感黑膠行兼咖啡酒吧，逛完 Loopwheeler 直接坐下來歇腳。",
  "notes": "白天咖啡、晚上酒吧，時段不同氣氛差很多。",
  "duration": "40–60 分",
  "coord_status": "google",
  "lat": 33.582383,
  "lng": 130.392588,
  "source": "PTT Street_Style 板推薦整理",
  "address": "福岡県福岡市中央区薬院2-18-10 102",
  "hours": "週一–週四 17:00–1:00｜週五 17:00–2:00｜週六 15:00–2:00｜週日休",
  "cuisine": "甜點・咖啡"
 },
 {
  "name": "Liquid Liquid",
  "name_ja": "Liquid Liquid",
  "category": "餐飲",
  "city": "福岡",
  "area": "中央區・大名",
  "activities": [
   "小巧精緻空間",
   "設計別出心裁"
  ],
  "reason": "★★★ 空間小但設計很有想法的咖啡店。",
  "notes": "⚠️ Google 標示「永久歇業」——出發前務必再確認，可能已經收了。　座位少，人多時要等。",
  "duration": "30–40 分",
  "coord_status": "google",
  "lat": 33.587416,
  "lng": 130.393915,
  "source": "PTT Street_Style 板推薦整理",
  "address": "福岡県福岡市中央区大名1-9-1 粋名ビル 1F",
  "business_status": "CLOSED_PERMANENTLY",
  "cuisine": "甜點・咖啡"
 },
 {
  "name": "Restaurant Sola",
  "name_ja": "Restaurant Sola",
  "category": "餐飲",
  "city": "福岡",
  "area": "博多區・中洲",
  "cuisine": "洋食",
  "tabelog": "4.02",
  "tabelog_area": "中洲",
  "tabelog_rank": 1,
  "reason": "中洲第 1 名，法式餐廳，福岡最高評價的餐廳之一。",
  "notes": "⚠️ 高級店，需提前訂位。",
  "area_center": "中洲",
  "lat": 33.604638,
  "lng": 130.399101,
  "coord_status": "google"
 },
 {
  "name": "STAND POINT",
  "name_ja": "STAND POINT",
  "category": "餐飲",
  "city": "福岡",
  "area": "中央區・赤坂",
  "activities": [
   "精品咖啡",
   "位於工藝風向與 visvim 之間"
  ],
  "reason": "★★★ 氛圍咖啡廳，剛好卡在工藝風向與 F.I.L. 中間，是這區的休息點。",
  "duration": "30 分",
  "coord_status": "google",
  "lat": 33.583132,
  "lng": 130.384541,
  "source": "PTT Street_Style 板推薦整理",
  "address": "福岡県福岡市中央区赤坂3-4-37 2F",
  "hours": "週一–週日 11:00–17:00",
  "cuisine": "甜點・咖啡"
 },
 {
  "name": "Shin-Shin 天神本店",
  "name_ja": "博多らーめん Shin-Shin 天神本店",
  "category": "餐飲",
  "city": "福岡",
  "area": "中央區",
  "cuisine": "拉麵",
  "dishes": [
   "博多細麵豚骨拉麵",
   "替玉",
   "餃子"
  ],
  "reason": "當地人票選前段班的博多拉麵，湯頭清爽不厚重，比觀光店更接近日常口味。",
  "notes": "11:00–翌 03:00、週日休；用餐時段常排 20–30 分。",
  "price": "約 ¥900",
  "hours": "11:00–翌 03:00（週日休）",
  "duration": "40 分",
  "coord_status": "google",
  "lat": 33.59275,
  "lng": 130.396845
 },
 {
  "name": "VALIANT GALLERY.BAR",
  "name_ja": "VALIANT GALLERY.BAR",
  "category": "餐飲",
  "city": "福岡",
  "area": "中央區・今泉",
  "activities": [
   "調酒",
   "藝術展覽",
   "塊根植物 Caudex"
  ],
  "reason": "★★★★★ 藝廊酒吧，調酒＋展覽＋塊根植物，是這份清單裡最特別的夜間行程。",
  "notes": "⚠️ Google 標示「永久歇業」——出發前務必再確認，可能已經收了。　酒吧性質，晚上才開；建議先查當期展覽。",
  "duration": "1–1.5 小時",
  "coord_status": "google",
  "lat": 33.582851,
  "lng": 130.396656,
  "source": "PTT Street_Style 板推薦整理",
  "address": "福岡県福岡市中央区今泉2-3-18",
  "business_status": "CLOSED_PERMANENTLY",
  "cuisine": "酒吧"
 },
 {
  "name": "Vegan Ramen YADOKARI",
  "name_ja": "Vegan Ramen YADOKARI",
  "category": "餐飲",
  "city": "福岡",
  "area": "中央區・平尾",
  "cuisine": "清真・麵食",
  "halal": "友善",
  "halal_cert": "Islamic menu available（福岡縣官方 Vegan Muslim Friendly 收錄）",
  "dishes": [
   "博多風ヴィーガンラーメン",
   "ヴィーガン担々麺",
   "ヴィーガン餃子",
   "季節野菜のお寿司"
  ],
  "reason": "⭐ 福岡縣官方觀光「Vegan Muslim Friendly」收錄，標示 Islamic menu available。100% 植物性博多風拉麵，符合「日式、非印度／中東」的清真友善備選。",
  "notes": "⚠️ 非清真認證店，為 vegan／Islamic menu 對應；出發前請再確認是否仍提供 Islamic menu。營業 10:00–15:00（L.O.14:30），週日休。距藥院／藥院大通站步行約 12 分。",
  "hours": "10:00–15:00（L.O.14:30）；週日休",
  "price": "單品拉麵約 ¥1,400；套餐約 ¥3,800",
  "area_center": "天神",
  "lat": 33.5757391,
  "lng": 130.3993639,
  "coord_status": "google",
  "google_maps_uri": "https://maps.google.com/?cid=10963512356416840276&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgBIAA",
  "address": "福岡県福岡市中央区平尾３丁目２２−３ 平丘ビル 2F",
  "source": "https://www.crossroadfukuoka.jp/en/inbound-shop/16423"
 },
 {
  "name": "bbb haus",
  "name_ja": "bbb haus",
  "category": "餐飲",
  "city": "福岡",
  "area": "糸島市・志摩小金丸",
  "activities": [
   "海景咖啡／下午茶",
   "生活選品",
   "設計感民宿"
  ],
  "reason": "糸島海邊的設計旅宿，附設咖啡與選品，是這條海線上質感最高的一站。",
  "notes": "住宿另計；只喝咖啡也可以進去。",
  "duration": "1 小時",
  "coord_status": "google",
  "lat": 33.594197,
  "lng": 130.148163,
  "source": "PTT Street_Style 板推薦整理",
  "address": "福岡県糸島市志摩小金丸1897",
  "cuisine": "甜點・咖啡"
 },
 {
  "name": "あまおうチーズケーキファクトリー Kingberry（太宰府天滿宮本店）",
  "name_zh": "AMAOU 草莓起司蛋糕工房 Kingberry（太宰府天滿宮本店）",
  "name_ja": "あまおうチーズケーキファクトリー Kingberry 太宰府天満宮本店",
  "category": "餐飲",
  "city": "福岡",
  "area": "太宰府市",
  "cuisine": "洋食・甜點",
  "dishes": [
   "あまおうチーズケーキ",
   "あまおうチーズ大福",
   "ころころあまおう大福串",
   "あまおう生ジュース"
  ],
  "reason": "⭐ 福岡代表性草莓品種「あまおう」的專門甜點店，就在太宰府參道上、距 かさの家 僅 51 m。2 月是あまおう最盛期，這是全趟唯一吃到福岡草莓的機會。あまおうチーズケーキ ¥600、あまおうチーズ大福 ¥350、季節限定的ころころあまおう大福串 ¥550、あまおう生ジュース ¥650（季節限定）。",
  "notes": "先問甜點是否含豬源明膠。⚠️ 季節限定品項（大福串・生ジュース）依產季供應，2 月為あまおう盛期。092-710-3911",
  "lat": 33.5194801,
  "lng": 130.533788,
  "coord_status": "osm",
  "hours": "太宰府天満宮本店09:00–17:00無定休，曾臨休。",
  "sources": [
   {
    "url": "https://dazaifu.org/introduce/shop1546/",
    "checked": "2026-12-16"
   }
  ],
  "review": [
   {
    "id": "R38",
    "visit": "2027-02-07日 12:15",
    "grade": "通",
    "checked": "2026-12-19",
    "evidence": "太宰府天満宮本店09:00–17:00無定休，曾臨休",
    "caution": "12:15查店告，草莓品視庫存，問豬明膠",
    "urls": [
     "https://kingberry.jp/"
    ]
   }
  ]
 },
 {
  "name": "うどん平",
  "name_zh": "烏龍麵 平",
  "name_ja": "うどん平",
  "category": "餐飲",
  "city": "福岡",
  "area": "博多區",
  "cuisine": "麵食",
  "tabelog": "3.67",
  "tabelog_area": "博多",
  "tabelog_rank": 15,
  "dishes": [
   "肉ごぼ天うどん"
  ],
  "reason": "博多烏龍麵的另一家名店，跟葉隠うどん常被拿來比較。",
  "notes": "⚠️ 只開午餐時段、賣完就關，週日休。",
  "price": "約 ¥600–900",
  "area_center": "博多",
  "lat": 33.583126,
  "lng": 130.41604,
  "coord_status": "nominatim"
 },
 {
  "name": "うなぎの原田",
  "name_zh": "原田鰻魚",
  "name_ja": "うなぎの原田",
  "category": "餐飲",
  "city": "福岡",
  "area": "柳川市",
  "cuisine": "鰻魚",
  "tabelog": "3.40",
  "tabelog_area": "柳川・大川周辺",
  "tabelog_rank": 9,
  "reason": "柳川鰻魚的第四選擇。",
  "area_center": "柳川",
  "lat": 33.127404,
  "lng": 130.432991,
  "coord_status": "nominatim"
 },
 {
  "name": "うなぎ処 川よし",
  "name_zh": "鰻魚處 川吉",
  "name_ja": "うなぎ処 川よし",
  "category": "餐飲",
  "city": "福岡",
  "area": "柳川市",
  "cuisine": "鰻魚",
  "tabelog": "3.56",
  "tabelog_area": "柳川・大川周辺",
  "tabelog_rank": 5,
  "dishes": [
   "せいろ蒸し"
  ],
  "reason": "柳川鰻魚三強之一（本吉屋 3.68、若松屋 3.56、川よし 3.56），排隊通常比前兩家短。",
  "area_center": "柳川",
  "lat": 33.163634,
  "lng": 130.414201,
  "coord_status": "nominatim"
 },
 {
  "name": "かさの家（梅ヶ枝餅）",
  "name_zh": "笠之家（梅枝餅）",
  "name_ja": "かさの家",
  "category": "餐飲",
  "city": "福岡",
  "area": "太宰府市・宰府",
  "cuisine": "甜點・咖啡",
  "dishes": [
   "梅ヶ枝餅",
   "抹茶套餐"
  ],
  "reason": "太宰府參道上的百年梅ヶ枝餅名店，現烤紅豆餡麻糬餅。",
  "notes": "宰府 2-7-24，先問正餐供應和餅餡成分。參道甜品擇一，每月 17 日另有艾草口味。",
  "price": "約 ¥130／個",
  "hours": "宰府2-7-24かさの家09:00–18:00無休。3-2-41笠乃家另有餐時。",
  "duration": "20 分",
  "coord_status": "google",
  "lat": 33.5194547,
  "lng": 130.5334317,
  "tabelog": "3.65",
  "tabelog_area": "太宰府・大野城周辺",
  "tabelog_rank": 5,
  "google_maps_uri": "https://maps.google.com/?cid=16637148433084021916&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgBIAA",
  "address": "福岡県太宰府市宰府２丁目７−２４",
  "review": [
   {
    "id": "R37",
    "visit": "2027-02-07日 11:20",
    "grade": "通",
    "checked": "2026-12-19",
    "evidence": "宰府2-7-24かさの家09:00–18:00無休。3-2-41笠乃家另有餐時",
    "caution": "11:20先核正餐供應，勿借用別店末單。問豬骨湯、油、共炸及餅餡",
    "urls": [
     "https://www.crossroadfukuoka.jp/spot/10574",
     "https://dazaifu.org/introduce/shop357/"
    ]
   }
  ]
 },
 {
  "name": "かろのうろん",
  "name_zh": "Karo no Uron（角之烏龍麵）",
  "name_ja": "かろのうろん",
  "category": "餐飲",
  "city": "福岡",
  "area": "博多區",
  "cuisine": "麵食",
  "tabelog": "3.68",
  "tabelog_area": "中洲",
  "tabelog_rank": 13,
  "dishes": [
   "ごぼう天うどん",
   "丸天うどん"
  ],
  "reason": "1882 年創業，博多最老的烏龍麵店之一，就在櫛田神社步行圈——2/3 節分那天順路。",
  "notes": "⚠️ <b>定休是週二，不是週三</b>（HotPepper 與官方資訊：月・水・木・金・土・日 11:00–19:00，火曜休、遇假日營業）——本行程 2/3（週三）有開。⚠️ 麵售完就提早結束；店面小要排隊。1882（明治 15）年創業，博多最老的烏龍麵店之一。",
  "price": "約 ¥600–900",
  "area_center": "中洲",
  "lat": 33.592431,
  "lng": 130.411035,
  "coord_status": "google",
  "hours": "11:00–19:00（⚠️ 麵售完提早關，常 17 點左右就收）"
 },
 {
  "name": "すみ劇場 むさし坐",
  "name_zh": "炭火劇場 武藏座",
  "name_ja": "すみ劇場 むさし坐",
  "category": "餐飲",
  "city": "福岡",
  "area": "中央區・渡邊通",
  "activities": [
   "爐端燒",
   "炭火串燒",
   "喜多郎同集團"
  ],
  "reason": "喜多郎壽司同集團的超人氣爐端燒／串燒居酒屋。",
  "notes": "人氣店，建議預約。",
  "duration": "1.5–2 小時",
  "coord_status": "google",
  "lat": 33.58779,
  "lng": 130.403946,
  "source": "PTT Street_Style 板推薦整理",
  "address": "福岡県福岡市中央区渡辺通5-5-12",
  "hours": "渡辺通店食べログ店家更新，祝日12至翌00不定休，可能限席2至2.5小時。",
  "cuisine": "燒鳥",
  "review": [
   {
    "id": "R66",
    "visit": "2027-02-11四祝 19:15",
    "grade": "通",
    "checked": "2026-12-19",
    "evidence": "渡辺通店食べログ店家更新，祝日12至翌00不定休，可能限席2至2.5小時",
    "caution": "2/11祝19:15待訂，勿用週四16時。核末單、烤網與醬汁豬源",
    "urls": [
     "https://tabelog.com/fukuoka/A4001/A400103/40051308/?cid=faq_business_hours",
     "https://tabelog.com/fukuoka/A4001/A400103/40051308/"
    ]
   }
  ]
 },
 {
  "name": "せいもん払い",
  "name_zh": "誠文拂（せいもん払い・海鮮）",
  "name_ja": "せいもん払い",
  "category": "餐飲",
  "city": "福岡",
  "area": "博多區・中洲",
  "cuisine": "海鮮",
  "tabelog": "3.77",
  "tabelog_area": "中洲",
  "tabelog_rank": 8,
  "dishes": [
   "玄界灘海鮮",
   "日本料理"
  ],
  "reason": "中洲的居酒屋兼海鮮料理，評分高但比割烹好進去，適合想吃玄界灘漁獲又不想太正式時。",
  "notes": "⚠️ <b>只做晚餐（17:00 起）、週日休</b>——午餐去不了。櫛田神社旁川端商店街上的居酒屋，產地直送魚介，招牌是活花枝。",
  "area_center": "中洲",
  "lat": 33.592747,
  "lng": 130.410069,
  "coord_status": "google",
  "hours": "17:00–23:45（L.O.23:00）；⚠️ 週日休"
 },
 {
  "name": "たんか 本店（清川）",
  "name_zh": "Tanka 本店（清川・燒肉）",
  "name_ja": "たんか 清川本店",
  "category": "餐飲",
  "city": "福岡",
  "area": "中央區・清川",
  "cuisine": "燒肉",
  "tabelog": "3.69",
  "dishes": [
   "牛タン串（招牌）",
   "タン刺",
   "牛タンしゃぶ"
  ],
  "reason": "⭐ <b>食べログ「焼肉 WEST 百名店 2025」入選店</b>，3.69 分卻只要 ¥4,000–8,000，是這批裡<b>百名店等級 CP 值最好的一家</b>。主打牛舌串燒。",
  "notes": "⚠️ 兩點先確認：①<b>它的主力是牛舌（牛タン）串燒與涮牛舌，不是傳統烤盤燒肉</b>，想要「自己烤五花」的體驗要另外選；②<b>18:00 才開</b>。清川 2-19-28，地鐵渡辺通站或西鐵巴士柳橋一帶下車較近。Google 4.1★／462 則。百名店建議訂位。",
  "price": "約 ¥4,000–8,000",
  "hours": "18:00 起",
  "coord_status": "google",
  "lat": 33.5796031,
  "lng": 130.4092956
 },
 {
  "name": "つきよし",
  "name_zh": "月吉（居酒屋）",
  "name_ja": "つきよし",
  "category": "餐飲",
  "city": "福岡",
  "area": "博多區・中洲",
  "cuisine": "居酒屋",
  "tabelog": "3.73",
  "tabelog_area": "中洲",
  "tabelog_rank": 9,
  "reason": "居酒屋兼烏龍麵，中洲的在地口袋名單。",
  "area_center": "中洲",
  "lat": 33.596493,
  "lng": 130.403936,
  "coord_status": "google"
 },
 {
  "name": "とり田 博多本店",
  "name_zh": "雞田（とり田）博多本店",
  "name_ja": "とり田 博多本店",
  "category": "餐飲",
  "city": "福岡",
  "area": "博多區",
  "cuisine": "鄉土料理",
  "winter": true,
  "dishes": [
   "水炊き（雞白湯鍋）",
   "博多雞肉丸",
   "雜炊"
  ],
  "reason": "博多水炊き名店，先喝一碗雞白湯再下料，是福岡冬天的另一個代表鍋物。",
  "notes": "⚠️ 需訂位。定休日為不定休；平日午晚餐之間 16:00–17:00 休息。",
  "price": "約 ¥4,000／人",
  "hours": "平日 11:30–16:00（L.O.15:00）／17:00–23:00（L.O.22:00）；週末假日 11:30–23:00",
  "duration": "1.5–2 小時",
  "coord_status": "google",
  "lat": 33.596036,
  "lng": 130.405893,
  "tabelog": "3.66",
  "tabelog_area": "中洲",
  "tabelog_rank": 17
 },
 {
  "name": "にぎり塚本鮮魚店",
  "name_zh": "握壽司 塚本鮮魚店",
  "name_ja": "にぎり塚本鮮魚店",
  "category": "餐飲",
  "city": "福岡",
  "area": "糸島市",
  "cuisine": "海鮮",
  "tabelog": "3.59",
  "tabelog_area": "前原・志摩・二丈",
  "tabelog_rank": 5,
  "dishes": [
   "握壽司",
   "海鮮丼"
  ],
  "reason": "魚店直營的壽司，糸島最好入手的高分店之一。",
  "area_center": "糸島",
  "lat": 33.546601,
  "lng": 130.165311,
  "coord_status": "google"
 },
 {
  "name": "にしむら（西村）",
  "name_zh": "西村（壽司）",
  "name_ja": "にしむら",
  "category": "餐飲",
  "city": "福岡",
  "area": "博多區・博多站",
  "cuisine": "壽司",
  "tabelog": "4.07",
  "tabelog_area": "博多",
  "tabelog_rank": 1,
  "reason": "博多地區食べログ第 1 名的壽司店。",
  "notes": "⚠️ <b>完全預約制</b>，2024/1 開業，主廚出身自 鮨さかい。高級店，需提前很久訂位，人均可能上萬日圓。⚠️ 午餐是 12:00 全員同時開始，遲到會影響整場。",
  "area_center": "博多",
  "lat": 33.586153,
  "lng": 130.412449,
  "coord_status": "google",
  "hours": "午 12:00–14:00（全員 12:00 同時開始）／晚 18:00 與 20:30 兩輪；⚠️ 週一午餐不營業"
 },
 {
  "name": "またいちの塩 製塩所 工房とったん",
  "name_zh": "又一之鹽 製鹽所 工房Tottan",
  "name_ja": "またいちの塩 製塩所 工房とったん",
  "category": "餐飲",
  "city": "福岡",
  "area": "糸島市・志摩芥屋",
  "activities": [
   "花鹽布丁",
   "海景製鹽所",
   "鹽味甜點"
  ],
  "reason": "絕美海景製鹽所，招牌「花鹽布丁」配海景是糸島的經典畫面。",
  "notes": "⚠️ 位置偏、路窄，沒車幾乎到不了；營業日與時間季節性調整，出發前查官網。",
  "duration": "40–60 分",
  "coord_status": "google",
  "lat": 33.577182,
  "lng": 130.08974,
  "source": "PTT Street_Style 板推薦整理",
  "address": "福岡県糸島市志摩芥屋3757",
  "hours": "週一–週日 10:00–17:00",
  "cuisine": "甜點・咖啡"
 },
 {
  "name": "もつ鍋 極味や 福岡赤坂店",
  "name_zh": "牛腸鍋 極味屋 福岡赤坂店",
  "name_ja": "もつ鍋 極味や 福岡赤坂店",
  "category": "餐飲",
  "city": "福岡",
  "area": "中央區・赤坂",
  "cuisine": "清真・和食",
  "halal": "友善",
  "winter": true,
  "dishes": [
   "ハラールもつ鍋",
   "ハラール和牛ステーキ"
  ],
  "reason": "指定清真對應牛腸鍋，訂位時核對菜單。",
  "notes": "訂位指明赤坂店清真對應鍋，確認無豬及豬源萃取物。",
  "area_center": "天神",
  "lat": 33.586928,
  "lng": 130.391028,
  "coord_status": "google",
  "hours": "平日 17:00–22:30（末單 22:00），週末及假日 17:00–23:00（末單 22:30），不定休",
  "sources": [
   {
    "url": "https://kiwamiya.com/brand/",
    "checked": "2026-12-18"
   },
   {
    "url": "https://wahhahha.co.jp/brand/",
    "checked": "2026-12-16"
   },
   {
    "url": "https://kiwamiya.com/support_halal/",
    "checked": "2026-12-16"
   }
  ],
  "address": "福岡市中央区赤坂1-6-22 赤坂野田ビル1F",
  "verification": {
   "url": "https://kiwamiya.com/brand/",
   "checked": "2026-12-18",
   "weekdayDescriptions": [
    "月曜日: 17:00–22:30",
    "火曜日: 17:00–22:30",
    "水曜日: 17:00–22:30",
    "木曜日: 17:00–22:30",
    "金曜日: 17:00–22:30",
    "土曜日: 17:00–23:00",
    "日曜日: 17:00–23:00"
   ]
  }
 },
 {
  "name": "やきとり五二六",
  "name_zh": "烤雞串 五二六",
  "name_ja": "やきとり五二六",
  "category": "餐飲",
  "city": "福岡",
  "area": "中央區・渡邊通",
  "activities": [
   "炭火串燒",
   "警固一帶"
  ],
  "reason": "警固的人氣炭火串燒專賣店。",
  "notes": "座位少，建議預約。",
  "duration": "1.5 小時",
  "coord_status": "google",
  "lat": 33.588523,
  "lng": 130.403718,
  "source": "PTT Street_Style 板推薦整理",
  "address": "福岡県福岡市中央区渡辺通5-3-23-1",
  "hours": "週一–週六 17:00–0:00｜週日 17:00–23:00",
  "cuisine": "燒鳥"
 },
 {
  "name": "やきとり六三四",
  "name_zh": "烤雞串 六三四",
  "name_ja": "やきとり六三四",
  "category": "餐飲",
  "city": "福岡",
  "area": "中央區・渡邊通",
  "activities": [
   "炭火串燒",
   "豚バラ",
   "福岡風燒鳥"
  ],
  "reason": "經典福岡炭火串燒居酒屋。福岡燒鳥的招牌是豬五花（豚バラ），和東京不一樣。",
  "duration": "1.5 小時",
  "coord_status": "google",
  "lat": 33.588481,
  "lng": 130.403784,
  "source": "PTT Street_Style 板推薦整理",
  "address": "福岡県福岡市中央区渡辺通5-3-23-1 プロスペリタ天神1 Ⅱ 1F",
  "hours": "週一–週五 17:00–0:00｜週六 16:00–0:00｜週日 16:00–23:00",
  "cuisine": "燒鳥"
 },
 {
  "name": "やす武",
  "name_zh": "安武（やす武・蕎麥麵）",
  "name_ja": "やす武",
  "category": "餐飲",
  "city": "福岡",
  "area": "太宰府市",
  "cuisine": "甜點・咖啡",
  "tabelog": "3.59",
  "tabelog_area": "太宰府・大野城周辺",
  "tabelog_rank": 9,
  "dishes": [
   "梅ヶ枝餅"
  ],
  "reason": "太宰府參道上的梅ヶ枝餅名店，分數比かさの家 略低但常被說更好吃，可以兩家都買來比。",
  "area_center": "太宰府",
  "lat": 33.519358,
  "lng": 130.532767,
  "coord_status": "nominatim"
 },
 {
  "name": "やま中（もつ鍋本店）",
  "name_zh": "山中（牛腸鍋本店）",
  "name_ja": "元祖もつ鍋 楽天地／やま中 本店",
  "category": "餐飲",
  "city": "福岡",
  "area": "中央區・赤坂",
  "cuisine": "鄉土料理",
  "winter": true,
  "dishes": [
   "味噌もつ鍋",
   "醬油もつ鍋",
   "ちゃんぽん麵收尾"
  ],
  "reason": "博多牛腸鍋的另一個代表，味噌鍋底是這家發揚出來的；本地人常把它排在おおやま之前。",
  "notes": "⚠️ 需訂位，人均約 ¥4,000–5,000。",
  "price": "約 ¥4,000–5,000",
  "hours": "17:00–23:00",
  "duration": "2 小時",
  "coord_status": "google",
  "lat": 33.591909,
  "lng": 130.402613
 },
 {
  "name": "クッカーニャ",
  "name_zh": "Cuccagna 義式餐廳",
  "name_ja": "クッカーニャ",
  "category": "餐飲",
  "city": "福岡",
  "area": "中央區・春吉",
  "tabelog": "4.04",
  "tabelog_area": "天神",
  "duration": "1–2 小時",
  "reason": "天神地區食べログ排行前段（4.04）。",
  "notes": "⚠️ 只查證了分數與所在地區，營業時間、價位、是否需預約都未查證——多為高單價或預約制，去之前請用 popup 的食べログ連結自行確認。座標為區域概略位置，導航用 Google Maps 連結。",
  "lat": 33.5879966,
  "lng": 130.4058931,
  "coord_status": "google",
  "area_center": "天神",
  "cuisine": "洋食",
  "google_maps_uri": "https://maps.google.com/?cid=9614876326394383311&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgBIAA",
  "address": "福岡県福岡市中央区春吉３丁目２５−２１"
 },
 {
  "name": "サフラン",
  "name_zh": "Saffron（番紅花西餐廳）",
  "name_ja": "サフラン",
  "category": "餐飲",
  "city": "福岡",
  "area": "柳川市",
  "cuisine": "洋食",
  "tabelog": "3.66",
  "tabelog_area": "柳川・大川周辺",
  "tabelog_rank": 2,
  "dishes": [
   "ハンバーグ"
  ],
  "reason": "柳川第 2 名——在一整排鰻魚店裡殺出來的漢堡排店，不想吃鰻魚時的選擇。",
  "area_center": "柳川",
  "lat": 33.163793,
  "lng": 130.429522,
  "coord_status": "google"
 },
 {
  "name": "ザエカ（Zaika）",
  "name_zh": "Zaika 印度料理",
  "name_ja": "ザエカ 福岡",
  "category": "餐飲",
  "city": "福岡",
  "area": "中央區",
  "cuisine": "清真・南亞",
  "halal": true,
  "halal_cert": "ハラール対応",
  "dishes": [
   "巴基斯坦咖哩",
   "ビリヤニ",
   "ナン"
  ],
  "reason": "福岡在地穆斯林社群常去的巴基斯坦料理店，Yelp 福岡清真榜前段班。",
  "notes": "⚠️ 供餐內容可能異動，建議先致電確認。",
  "area_center": "天神",
  "lat": 33.591625,
  "lng": 130.393516,
  "coord_status": "google"
 },
 {
  "name": "ステーキハウス ミディアムレア",
  "name_zh": "牛排館 Medium Rare",
  "name_ja": "ステーキハウス ミディアムレア",
  "category": "餐飲",
  "city": "福岡",
  "area": "東區・西戶崎",
  "cuisine": "牛排・鐵板燒",
  "tabelog": "3.52",
  "dishes": [
   "鐵板牛排午間套餐",
   "和牛鐵板燒"
  ],
  "reason": "⭐ 度假飯店 <b>THE LUIGANS Spa & Resort</b> 館內的鐵板牛排館，<b>JR 香椎線 海之中道站步行 3 分</b>——跟マリンワールド、海之中道海濱公園同一個站，相島停航時可考慮。食べログ 3.52。玄界灘旁的度假地段，跟市區的餐廳氣氛完全不同。",
  "notes": "⭐ <b>營業時間：全週 12:00–15:00／17:00–22:00</b>。<br>⚠️⚠️ <b>有兩家同名店，導航務必看清楚</b>：要去的是 <b>東區西戶崎 18-25「THE LUIGANS Spa & Resort」1F</b>（Google 4.3★／48 則）；<b>博多站南 with the style FUKUOKA 1F 有另一家同名店</b>（4.5★／547 則），搜尋常把後者排在第一筆，離正確的店 10 公里。<br>⚠️ <b>不定休</b>，出發前打電話或看官網（luigans.com/restaurant/mediumrare/）確認。💡 晚餐帶跳到 ¥10,000–14,999，午餐 ¥3,000–3,999 是最划算的時段。",
  "price": "午 ¥3,000–3,999／晚 ¥10,000–14,999",
  "hours": "12:00–15:00／17:00–22:00（全週同）",
  "duration": "1–1.5 小時",
  "coord_status": "google",
  "lat": 33.663045,
  "lng": 130.364853
 },
 {
  "name": "チョコレートショップ 博多の石畳",
  "name_zh": "巧克力店 博多石疊",
  "name_ja": "チョコレートショップ 博多の石畳",
  "category": "餐飲",
  "city": "福岡",
  "area": "博多區",
  "cuisine": "甜點・咖啡",
  "tabelog": "3.69",
  "tabelog_area": "博多",
  "tabelog_rank": 13,
  "dishes": [
   "石畳（巧克力蛋糕）"
  ],
  "reason": "博多老字號巧克力店，招牌「博多の石畳」是伴手禮與下午茶的常勝軍。",
  "area_center": "博多",
  "lat": 33.590458,
  "lng": 130.420013,
  "coord_status": "google"
 },
 {
  "name": "ドゥワンチャン",
  "name_zh": "Duang Chan（泰式料理）",
  "name_ja": "ドゥワンチャン",
  "category": "餐飲",
  "city": "福岡",
  "area": "糸島市",
  "cuisine": "洋食",
  "tabelog": "3.65",
  "tabelog_area": "前原・志摩・二丈",
  "tabelog_rank": 1,
  "reason": "糸島第 1 名，泰式料理——在海鮮為主的糸島是意外的第一名。",
  "area_center": "糸島",
  "lat": 33.512141,
  "lng": 130.129343,
  "coord_status": "google"
 },
 {
  "name": "ハラールフードマルハバ",
  "name_zh": "Marhaba 清真餐廳",
  "name_ja": "ハラールフードマルハバ",
  "category": "餐飲",
  "city": "福岡",
  "area": "東區・箱崎",
  "cuisine": "清真・南亞",
  "halal": true,
  "halal_cert": "ハラール対応",
  "dishes": [
   "巴基斯坦料理",
   "清真食材"
  ],
  "reason": "箱崎的巴基斯坦料理店兼清真食材店，九州大學留學生社群的老據點。",
  "notes": "⚠️ 位於東區箱崎，離博多站約 15 分（地鐵箱崎線）。",
  "area_center": "博多",
  "lat": 33.624209,
  "lng": 130.428907,
  "coord_status": "google"
 },
 {
  "name": "ハート・ストリングス",
  "name_zh": "Heart Strings（酒吧）",
  "name_ja": "ハート・ストリングス",
  "category": "餐飲",
  "city": "福岡",
  "area": "博多區・中洲",
  "tabelog": "3.83",
  "tabelog_area": "中洲",
  "duration": "1–2 小時",
  "reason": "中洲地區食べログ排行前段（3.83）。",
  "notes": "⚠️ 只查證了分數與所在地區，營業時間、價位、是否需預約都未查證——多為高單價或預約制，去之前請用 popup 的食べログ連結自行確認。座標為區域概略位置，導航用 Google Maps 連結。",
  "lat": 33.5926751,
  "lng": 130.4076676,
  "coord_status": "google",
  "area_center": "中洲",
  "cuisine": "酒吧",
  "google_maps_uri": "https://maps.google.com/?cid=4927485409273480114&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgBIAA",
  "address": "福岡県福岡市博多区中洲３丁目２−１２ 5階"
 },
 {
  "name": "ミスターケバブ（Mr. Kebab）",
  "name_zh": "Mr. Kebab 沙威瑪",
  "name_ja": "ミスターケバブ 福岡",
  "category": "餐飲",
  "city": "福岡",
  "area": "中央區",
  "cuisine": "清真・中東",
  "halal": true,
  "halal_cert": "ハラール認証",
  "dishes": [
   "ケバブ",
   "トルコ料理"
  ],
  "reason": "福岡少數持有正式「ハラール認証」的餐廳，土耳其料理。",
  "notes": "⚠️ 認證與供餐內容可能異動，出發前請上店家或 Halal Gourmet Japan 再確認。",
  "area_center": "天神",
  "lat": 33.657121,
  "lng": 130.429953,
  "coord_status": "google"
 },
 {
  "name": "ミニヨン 博多店",
  "name_zh": "Mignon 迷你可頌 博多店",
  "name_ja": "ミニヨン 博多店",
  "category": "餐飲",
  "city": "福岡",
  "area": "博多區・博多站",
  "cuisine": "麵包・甜點",
  "dishes": [
   "現烤迷你可頌"
  ],
  "reason": "博多站內的人氣現烤迷你可頌，Google 4.2★／1,693 則；營業時間長且零繞路。",
  "notes": "不吃豬者選原味或甜口味，特殊口味與油脂來源現場確認。",
  "hours": "07:00–23:00",
  "duration": "10–15 分",
  "lat": 33.5902265,
  "lng": 130.420495,
  "coord_status": "google"
 },
 {
  "name": "ルアン HOTEL CULTIA 太宰府",
  "name_zh": "Luang HOTEL CULTIA 太宰府",
  "name_ja": "ルアン HOTEL CULTIA 太宰府",
  "category": "餐飲",
  "city": "福岡",
  "area": "太宰府市",
  "cuisine": "洋食",
  "tabelog": "3.54",
  "tabelog_area": "太宰府・大野城周辺",
  "tabelog_rank": 16,
  "reason": "古民家改建旅館裡的法式餐廳，太宰府少見的正式用餐選擇。",
  "notes": "⚠️ 需訂位。",
  "area_center": "太宰府",
  "lat": 33.520947,
  "lng": 130.533756,
  "coord_status": "google"
 },
 {
  "name": "レストラン アレナ",
  "name_zh": "Restaurant Arena",
  "name_ja": "レストラン アレナ",
  "category": "餐飲",
  "city": "福岡",
  "area": "博多區・中洲",
  "tabelog": "4.16",
  "tabelog_area": "天神",
  "duration": "1–2 小時",
  "reason": "天神地區食べログ排行前段（4.16）。",
  "notes": "⚠️ 只查證了分數與所在地區，營業時間、價位、是否需預約都未查證——多為高單價或預約制，去之前請用 popup 的食べログ連結自行確認。座標為區域概略位置，導航用 Google Maps 連結。",
  "lat": 33.5901228,
  "lng": 130.4046807,
  "coord_status": "google",
  "area_center": "天神",
  "cuisine": "洋食",
  "google_maps_uri": "https://maps.google.com/?cid=3305205894113988311&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgBIAA",
  "address": "福岡県福岡市中央区西中洲１０−３ Nビル 1F"
 },
 {
  "name": "レストランエッサンス",
  "name_zh": "Restaurant Essence",
  "name_ja": "レストランエッサンス",
  "category": "餐飲",
  "city": "福岡",
  "area": "太宰府市",
  "cuisine": "洋食",
  "tabelog": "3.53",
  "tabelog_area": "太宰府・大野城周辺",
  "tabelog_rank": 20,
  "reason": "太宰府市內的法式餐廳，午間套餐較好入手。",
  "area_center": "太宰府",
  "lat": 33.517918,
  "lng": 130.535593,
  "coord_status": "google"
 },
 {
  "name": "一幸舍（博多本店）",
  "name_ja": "博多一幸舎 博多本店",
  "category": "餐飲",
  "city": "福岡",
  "area": "博多區",
  "cuisine": "拉麵",
  "dishes": [
   "豚骨拉麵（泡系）",
   "替玉",
   "叉燒飯"
  ],
  "reason": "博多「泡系」豚骨的代表，湯頭表面浮著細泡、濃度高但不腥，在拉麵迷之間評價比觀光名店高。",
  "notes": "約 ¥900–1,200；運河城拉麵競技場也有分店。",
  "price": "約 ¥900–1,200",
  "hours": "11:00–23:00",
  "duration": "30 分",
  "coord_status": "nominatim",
  "lat": 33.588244,
  "lng": 130.417078
 },
 {
  "name": "一蘭本社總店",
  "name_ja": "一蘭 本社総本店",
  "category": "餐飲",
  "city": "福岡",
  "area": "博多區・中洲",
  "cuisine": "拉麵",
  "dishes": [
   "天然豚骨拉麵",
   "釜醬拉麵（重箱）"
  ],
  "reason": "一蘭發源地，只有本社總店吃得到「釜醬拉麵」重箱版本，24 小時營業。",
  "notes": "位於中洲；深夜與凌晨反而不用排隊。",
  "price": "約 ¥1,000–1,500",
  "hours": "24 小時",
  "duration": "40 分",
  "coord_status": "google",
  "lat": 33.5932405,
  "lng": 130.4045974,
  "google_maps_uri": "https://maps.google.com/?cid=7524611293723795643&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgBIAA",
  "address": "福岡県福岡市博多区中洲５丁目３−２"
 },
 {
  "name": "三原豆腐店",
  "name_ja": "三原豆腐店",
  "category": "餐飲",
  "city": "福岡",
  "area": "中央區・天神",
  "cuisine": "鄉土料理",
  "tabelog": "3.78",
  "tabelog_area": "天神",
  "tabelog_rank": 17,
  "dishes": [
   "豆腐料理"
  ],
  "reason": "豆腐料理專門店，在以肉與海鮮為主的福岡是很特別的一家。",
  "notes": "⚠️ <b>西中洲本店只做晚餐</b>；想吃午餐要去渡邊通的別館。豆腐料理專門店，在以肉與海鮮為主的福岡是很特別的一家。",
  "area_center": "天神",
  "lat": 33.591151,
  "lng": 130.405746,
  "coord_status": "google",
  "hours": "本店（西中洲）17:30–01:00、⚠️ 週日休／別館（渡邊通）午 11:00–15:00・晚 16:30–22:00、週日休"
 },
 {
  "name": "中洲 松",
  "name_ja": "中洲 松",
  "category": "餐飲",
  "city": "福岡",
  "area": "博多區・中洲",
  "tabelog": "3.92",
  "tabelog_area": "中洲",
  "duration": "1–2 小時",
  "reason": "中洲地區食べログ排行前段（3.92）。",
  "notes": "⚠️ 只查證了分數與所在地區，營業時間、價位、是否需預約都未查證——多為高單價或預約制，去之前請用 popup 的食べログ連結自行確認。座標為區域概略位置，導航用 Google Maps 連結。",
  "lat": 33.5935797,
  "lng": 130.4038291,
  "coord_status": "google",
  "area_center": "中洲",
  "cuisine": "其他",
  "google_maps_uri": "https://maps.google.com/?cid=3872452049694717136&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgBIAA",
  "address": "福岡県福岡市博多区中洲５丁目４−６ 2F"
 },
 {
  "name": "中洲屋台 紀文",
  "name_ja": "中洲屋台 紀文",
  "category": "餐飲",
  "city": "福岡",
  "area": "博多區・中洲",
  "cuisine": "屋台・居酒屋",
  "tabelog": "3.72",
  "tabelog_area": "博多",
  "tabelog_rank": 10,
  "winter": true,
  "reason": "中洲屋台裡評分最高的一攤——視天候出攤，先確認湯底與烤網。",
  "notes": "⚠️ 露天、現金、無廁所；2 月很冷要穿夠。位置每天在那珂川岸邊。",
  "area_center": "中洲",
  "lat": 33.590478,
  "lng": 130.4082,
  "coord_status": "nominatim"
 },
 {
  "name": "中洲屋台街",
  "name_ja": "中洲屋台",
  "category": "餐飲",
  "city": "福岡",
  "area": "博多區",
  "cuisine": "屋台・居酒屋",
  "winter": true,
  "dishes": [
   "豚骨拉麵",
   "明太子玉子燒",
   "餃子",
   "關東煮",
   "燒鳥"
  ],
  "reason": "那珂川岸邊的路邊攤群是福岡最有代表性的夜生活，冬天邊喝邊吃暖鍋最有氣氛。",
  "notes": "約 18:00 開到深夜，週一與雨天多休；多為現金、無廁所、每攤約 ¥2,000–3,000。冬天露天很冷務必保暖。",
  "price": "約 ¥2,000–3,000／人",
  "hours": "約 18:00–24:00",
  "duration": "1–1.5 小時",
  "coord_status": "google",
  "lat": 33.589941,
  "lng": 130.40894
 },
 {
  "name": "串揚げはやし",
  "name_zh": "串炸 林（はやし）",
  "name_ja": "串揚げはやし",
  "category": "餐飲",
  "city": "福岡",
  "area": "博多區・博多站",
  "cuisine": "串炸",
  "tabelog": "3.99",
  "tabelog_area": "博多",
  "tabelog_rank": 2,
  "reason": "博多第 2 名，炸串專門店，一串一串上桌的職人式吃法。",
  "notes": "⚠️ <b>只有 ¥9,680 的おまかせコース、席數少、必須預約（前一天前更保險）</b>——不是能臨時走進去的午餐店。吧檯座為主，四年連續食べログ銅賞。",
  "area_center": "博多",
  "lat": 33.591034,
  "lng": 130.410112,
  "coord_status": "google"
 },
 {
  "name": "人形町今半 JR博多シティ店",
  "name_zh": "人形町今半 JR博多City店（壽喜燒）",
  "name_ja": "人形町今半 ＪＲ博多シティ店",
  "category": "餐飲",
  "city": "福岡",
  "area": "博多區・博多站",
  "cuisine": "壽喜燒",
  "tabelog": "3.66",
  "dishes": [
   "今半膳（午間套餐）",
   "黑毛和牛壽喜燒（仲居代烤）",
   "和牛涮涮鍋"
  ],
  "reason": "⭐ 1895 年創業於東京人形町的壽喜燒老舖，<b>食べログ すき焼き 百名店 2024</b>、3.66 分——這是它在九州唯一的店。位置在 <b>JR博多シティ（AMU PLAZA 博多）9F「くうてん」</b>，博多站直通，2/7 看完鋼彈演出後回博多吃晚餐。仲居會到桌邊幫你煎第一片肉。",
  "notes": "2/7 19:00 晚餐待訂。<b>全時段加收 12% 服務費</b>。訂位時請確認兩人都避開豬肉、豬油、豬骨高湯與豬源萃取物。今半膳為午間套餐，晚餐可選壽喜燒或涮涮鍋。網訂限一個月內。預見遲到先聯絡，未聯絡滿 15 分視為爽約。訂位頁列前日取消免費，當日或爽約收料理費全額，僅訂席取消每人 ¥11,000。預約前確認適用條款。",
  "price": "午 ¥5,000–5,999／晚 ¥10,000–14,999（另加 12% 服務費）",
  "hours": "11:00–16:00／17:00–22:00（LO 20:30），元旦休，另有店休日",
  "duration": "1–1.5 小時",
  "coord_status": "google",
  "lat": 33.590002,
  "lng": 130.41973,
  "verification": {
   "url": "https://restaurant.imahan.com/hakata/",
   "menu_source": "https://restaurant.imahan.com/menu-hakata/",
   "checked": "2026-12-19",
   "daily_window": [
    "17:00",
    "22:00"
   ],
   "last_order": "20:30",
   "schedule_scope": "晚餐，另查店休日"
  },
  "review": [
   {
    "id": "R42",
    "visit": "2027-02-07日 19:00",
    "grade": "通",
    "checked": "2026-12-19",
    "evidence": "JR博多シティ 9F午11–16晚17:00–22:00末單20:30，元旦及店休日，查得休告只涵蓋1月。網訂一個月內",
    "caution": "網訂限一個月內。預見遲到先聯絡，未聯絡滿 15 分視為爽約。訂位頁列前日取消免費，當日或爽約收料理費全額，僅訂席取消每人 ¥11,000。預約前確認適用條款。",
    "urls": [
     "https://restaurant.imahan.com/hakata/",
     "https://restaurant.imahan.com/post_kyoutuu/jr%E5%8D%9A%E5%A4%9A%E3%82%B7%E3%83%86%E3%82%A3%E5%BA%978%E6%9C%88%E5%BA%97%E4%BC%91%E6%97%A5%E3%81%AE%E3%81%8A%E7%9F%A5%E3%82%89%E3%81%9B/",
     "https://www.tablecheck.com/ja/shops/imahanhakata/reserve"
    ]
   }
  ]
 },
 {
  "name": "伊都きんぐ 博多いっぴん通り店",
  "name_zh": "伊都King 博多一品通店（草莓大福）",
  "name_ja": "伊都きんぐ 博多いっぴん通り店",
  "category": "餐飲",
  "city": "福岡",
  "area": "博多區・博多站",
  "cuisine": "草莓甜點・伴手禮",
  "dishes": [
   "あまおう草莓甜點",
   "草莓包裝甜品"
  ],
  "reason": "博多站內的福岡あまおう甜品店，Google 4.0★／173 則。",
  "notes": "🔁 D7 已吃太宰府 Kingberry 的あまおう；這裡只補限定包裝或跳過，不必重複大量購買。",
  "hours": "博多デイトス1Fいっぴん通り店08–21無定休。",
  "duration": "10–15 分",
  "lat": 33.5897806,
  "lng": 130.420972,
  "coord_status": "google",
  "review": [
   {
    "id": "R68",
    "visit": "2027-02-12五 10:55",
    "grade": "通",
    "checked": "2026-12-19",
    "evidence": "博多デイトス1Fいっぴん通り店08–21無定休",
    "caution": "10:55勿套マイング店，核冬季品、明膠來源",
    "urls": [
     "https://www.itoking.jp/info.html"
    ]
   }
  ]
 },
 {
  "name": "元祖もつ鍋楽天地 福岡空港國際線美食廣場店",
  "name_zh": "元祖牛腸鍋 樂天地 福岡機場國際線美食廣場店",
  "name_ja": "元祖もつ鍋楽天地 福岡空港国際線フードコート店",
  "category": "餐飲",
  "city": "福岡",
  "area": "博多區・福岡空港國際線",
  "cuisine": "和食",
  "dishes": [
   "もつ鍋"
  ],
  "reason": "福岡空港國際線航廈內的牛腸鍋店。用餐前先確認湯底、配料和用油是否無豬。",
  "notes": "⚠️ 航廈內店家，非清真。營業時間依航班時段調整，出發前確認。",
  "price": "未查證",
  "hours": "未查證（出發前確認）",
  "duration": "40 分",
  "lat": 33.5868798,
  "lng": 130.4434678,
  "coord_status": "google",
  "google_maps_uri": "https://maps.google.com/?cid=1390673363679043061&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgBIAA",
  "address": "福岡県福岡市博多区青木７３９ 国際線旅客ターミナルビル 3階 福岡空港 ゲートラウンジエリア"
 },
 {
  "name": "元祖本吉屋 沖端店（鰻魚蒸籠飯）",
  "name_ja": "元祖 本吉屋 沖端店",
  "category": "餐飲",
  "city": "福岡",
  "area": "柳川市・沖端町",
  "cuisine": "鰻魚",
  "dishes": [
   "うなぎのせいろ蒸し"
  ],
  "reason": "1681 年創業、蒸籠飯的元祖店，柳川鰻魚的源頭。",
  "notes": "約 ¥4,000 起；本店離市中心稍遠，動線上可選沖端店。",
  "price": "約 ¥4,000 起",
  "hours": "11:00–15:00（只做午餐；週一、週二定休）",
  "duration": "1 小時",
  "coord_status": "google",
  "lat": 33.158448,
  "lng": 130.39702,
  "tabelog": "3.68",
  "tabelog_area": "柳川・大川周辺",
  "tabelog_rank": 1
 },
 {
  "name": "元祖長濱屋",
  "name_ja": "元祖長浜屋",
  "category": "餐飲",
  "city": "福岡",
  "area": "中央區",
  "cuisine": "拉麵",
  "dishes": [
   "長濱拉麵",
   "替玉",
   "生蒜"
  ],
  "reason": "長濱拉麵的原點，只賣一種拉麵、¥600 上下，坐下就上，最粗獷的博多體驗。",
  "notes": "現金為主、翻桌極快；點法：麵硬度（かた／なま）與替玉要先講。",
  "price": "約 ¥600",
  "hours": "06:00–20:45",
  "duration": "25 分",
  "coord_status": "google",
  "lat": 33.591746,
  "lng": 130.385294
 },
 {
  "name": "力飯店",
  "name_ja": "力飯店",
  "category": "餐飲",
  "city": "福岡",
  "area": "中央區・西中洲",
  "cuisine": "燒肉",
  "tabelog": "3.67",
  "dishes": [
   "上ロース",
   "特選カルビ"
  ],
  "reason": "食べログ 3.67，是天神／中洲一帶除了焼肉すどう 以外分數最高的燒肉。位置在西中洲——<b>天神步行 5 分、中洲屋台街步行 6 分，正好卡在兩個行程點中間</b>。Google 4.4★。",
  "notes": "中央區西中洲 12-21。⚠️ 17:00 開，人均超過 ¥10,000（食べログ帶 ¥10,000–14,999），需訂位。西中洲是福岡的高級餐飲區，同一條街上都是熟客制的店。",
  "price": "人均 ¥10,000 以上",
  "hours": "17:00 起",
  "coord_status": "google",
  "lat": 33.5911972,
  "lng": 130.4037901
 },
 {
  "name": "博多 喜多郎寿し",
  "name_zh": "博多 喜多郎壽司",
  "name_ja": "博多 喜多郎寿し",
  "category": "餐飲",
  "city": "福岡",
  "area": "中央區・渡邊通",
  "activities": [
   "鯖魚",
   "黑喉（のどぐろ）",
   "壽司居酒屋"
  ],
  "reason": "壽司居酒屋，板友點名必吃鯖魚與黑喉；同集團還有すみ劇場 むさし坐。",
  "notes": "晚餐時段建議預約。",
  "duration": "1.5–2 小時",
  "coord_status": "google",
  "lat": 33.588463,
  "lng": 130.403512,
  "source": "PTT Street_Style 板推薦整理",
  "address": "福岡県福岡市中央区渡辺通5-2-9 1F",
  "hours": "週一–週六 17:00–0:00｜週日 17:00–23:00",
  "cuisine": "壽司"
 },
 {
  "name": "博多 魚蔵（都ホテル博多）",
  "name_zh": "博多 魚藏（都飯店博多）",
  "name_ja": "博多 魚蔵 都ホテル博多",
  "category": "餐飲",
  "city": "福岡",
  "area": "博多區・博多站",
  "cuisine": "穆斯林友善・和食",
  "halal": "友善",
  "dishes": [
   "黑毛和牛",
   "刺身",
   "唐揚"
  ],
  "reason": "穆斯林友善，指定餐點可對應，非全店清真認證。",
  "notes": "訂位時請店家確認無豬餐點、湯底與調味。",
  "area_center": "博多",
  "lat": 33.5897,
  "lng": 130.422761,
  "coord_status": "google",
  "hours": "都ホテル店11–15末單14，17–23末單22，縣旅列全年營業及部分對應品。",
  "sources": [
   {
    "url": "https://yokanavi.com/spots/268054",
    "checked": "2026-12-18"
   },
   {
    "url": "https://uokura-hakata.com/",
    "checked": "2026-12-16"
   },
   {
    "url": "https://www.crossroadfukuoka.jp/inbound-shop/16202",
    "checked": "2026-12-16"
   }
  ],
  "review": [
   {
    "id": "R45",
    "visit": "2027-02-08一 17:40",
    "grade": "通",
    "checked": "2026-12-19",
    "evidence": "都ホテル店11–15末單14，17–23末單22，縣旅列全年營業及部分對應品",
    "caution": "2F 17:40待訂，先核菜單預約及豬源共器，活物看進貨，不推全店",
    "urls": [
     "https://uokura-hakata.com/",
     "https://www.crossroadfukuoka.jp/vegetarian-muslim/16792"
    ]
   }
  ]
 },
 {
  "name": "博多めんたいやまや食堂 MARK IS 福岡ももち店",
  "name_zh": "博多明太子 山屋食堂 MARK IS 福岡百道店",
  "name_ja": "博多めんたいやまや食堂 MARK IS 福岡ももち店",
  "category": "餐飲",
  "city": "福岡",
  "area": "中央區・地行濱",
  "cuisine": "定食・明太子",
  "dishes": [
   "168 小時熟成明太子（免費續）",
   "炊きたてご飯（免費續）",
   "からし高菜（免費續）",
   "魚或肉主菜＋小鉢的定食"
  ],
  "reason": "⭐ 明太子大廠「やまや」直營的定食食堂，<b>2025/6/23 才開幕的九州第一家</b>。<b>168 小時熟成的明太子、現炊白飯、辣高菜三樣全部免費續</b>，主菜是當地漁獲或肉類的定食，約 15 種配菜。⭐ 這補上了整趟唯一缺的一塊——<b>把明太子當「一餐」吃</b>，而不是只買回家當伴手禮。位置在 MARK IS 福岡ももち 3F，<b>距三麗鷗角色夢幻樂園只有 306 m、步行 4 分</b>。",
  "notes": "品牌定食列豚汁（豬肉湯），選魚或雞也要先問能否撤換。確認豬源萃取、用油、醬汁、配菜與共炸，無法確認就換餐。⚠️ <b>店休日不定，跟著 MARK IS 福岡ももち 走</b>——出發前查商場公告。11:00–22:00（L.O.21:00），64 席，TEL 092-836-8000。⚠️ 2025/6 才開的新店，食べログ 評分樣本還少。💡 同一棟 3F 是餐廳樓層，真的客滿也有其他選擇。",
  "price": "定食約 ¥1,500–2,500",
  "hours": "MARK IS 3F 11:00–22:00末單21:00隨館休，品牌定食列豚汁。",
  "duration": "1 小時",
  "coord_status": "google",
  "lat": 33.593237,
  "lng": 130.363043,
  "review": [
   {
    "id": "R53",
    "visit": "2027-02-10三 14:15",
    "grade": "通",
    "checked": "2026-12-19",
    "evidence": "MARK IS 3F 11:00–22:00末單21:00隨館休，品牌定食列豚汁",
    "caution": "品牌定食列豚汁（豬肉湯），選魚或雞也要先問能否撤換。確認豬源萃取、用油、醬汁、配菜與共炸，無法確認就換餐。",
    "urls": [
     "https://restaurant-yamaya.com/brand/mentai-shokudo/restaurant/markismomochi",
     "https://www.restaurant-yamaya.com/brand/mentai-shokudo/"
    ]
   }
  ]
 },
 {
  "name": "博多もつ鍋 おおやま",
  "name_zh": "博多牛腸鍋 大山",
  "name_ja": "博多もつ鍋おおやま",
  "category": "餐飲",
  "city": "福岡",
  "area": "博多區",
  "cuisine": "鄉土料理",
  "winter": true,
  "dishes": [
   "味噌もつ鍋",
   "醬油もつ鍋",
   "明太子玉子燒"
  ],
  "reason": "博多牛腸鍋的代表店之一，味噌鍋底濃厚，冬天暖身首選。",
  "notes": "⚠️ 需訂位。<b>本店只做晚餐（16:00 才開）</b>，中午去會吃到閉門羹；只休 12/31・1/1（另有不定休）。KITTE 博多等分店時間不同、中午有開。",
  "price": "約 ¥3,000–4,000／人",
  "hours": "本店 16:00–23:00（L.O.22:00）",
  "duration": "1.5 小時",
  "coord_status": "google",
  "lat": 33.588847,
  "lng": 130.419729
 },
 {
  "name": "博多もつ鍋 徳永屋 総本店",
  "name_zh": "博多牛腸鍋 德永屋 總本店",
  "name_ja": "博多もつ鍋 徳永屋 総本店",
  "category": "餐飲",
  "city": "福岡",
  "area": "博多區",
  "cuisine": "鄉土料理",
  "tabelog": "3.73",
  "tabelog_area": "博多",
  "tabelog_rank": 6,
  "winter": true,
  "dishes": [
   "もつ鍋",
   "明太子"
  ],
  "reason": "博多牛腸鍋在 Tabelog 排最前面的一家（比おおやま、やま中都高），冬天首選。",
  "notes": "⚠️ 需訂位。",
  "area_center": "博多",
  "lat": 33.594423,
  "lng": 130.41141,
  "coord_status": "google"
 },
 {
  "name": "博多一双 博多駅東本店",
  "name_ja": "博多一双 博多駅東本店",
  "category": "餐飲",
  "city": "福岡",
  "area": "博多區",
  "cuisine": "拉麵",
  "tabelog": "3.72",
  "tabelog_area": "博多",
  "tabelog_rank": 8,
  "dishes": [
   "豚骨拉麵（泡系）",
   "替玉"
  ],
  "reason": "博多站附近評分最高的拉麵，泡系豚骨的代表；湯頭表面浮著細密泡沫。",
  "notes": "博多站筑紫口步行約 5 分；用餐時段排隊。",
  "price": "約 ¥900",
  "area_center": "博多",
  "lat": 33.586378,
  "lng": 130.4251,
  "coord_status": "google"
 },
 {
  "name": "博多名代 吉塚うなぎ屋",
  "name_zh": "博多名代 吉塚鰻魚屋",
  "name_ja": "博多名代 吉塚うなぎ屋",
  "category": "餐飲",
  "city": "福岡",
  "area": "博多區・中洲",
  "cuisine": "鰻魚",
  "tabelog": "3.71",
  "tabelog_area": "中洲",
  "tabelog_rank": 12,
  "dishes": [
   "せいろ蒸し",
   "うな重"
  ],
  "reason": "1873 年創業的博多鰻魚老店，中洲河畔。若 2/11 柳川的鰻魚沒吃夠，這裡是市區版本。",
  "notes": "⚠️ <b>定休：每週三＋第 2・4 週二</b>——本行程 2/3 是週三，<b>吃不到</b>。1873（明治 6）年創業。⚠️ 只接受電話訂位；用餐時段排隊，價位約 ¥4,000 起。",
  "price": "約 ¥4,000 起",
  "area_center": "中洲",
  "lat": 33.592607,
  "lng": 130.408956,
  "coord_status": "google",
  "hours": "10:30–21:00（O.S. 20:15，號碼牌 10:00 起發）"
 },
 {
  "name": "博多焼肉こうし",
  "name_zh": "博多燒肉 KOUSHI（こうし）",
  "name_ja": "博多焼肉こうし",
  "category": "餐飲",
  "city": "福岡",
  "area": "博多區・中洲川端",
  "cuisine": "燒肉",
  "tabelog": "3.59",
  "dishes": [
   "熟成ヒレ",
   "和牛盛り合わせ"
  ],
  "reason": "<b>中洲川端站出來 61 公尺</b>，是這批裡離車站最近的一家。招牌是和牛與熟成菲力，食べログ 3.59、Google 4.5★。價位帶比西中洲那幾家友善。",
  "notes": "⚠️ <b>午餐做到 15:00、L.O.14:30</b>，比大東園寬 30 分。上川端町 11-8、<b>中洲川端站步行 1 分</b>。<b>精肉店直營、自社牧場一貫生產的熟成肉</b>，午餐招牌是「200g 焼肉重」，午餐帶 ¥3,000–3,999。Google 4.5★。",
  "price": "晚 ¥6,000–9,000／午 ¥3,000–3,999",
  "hours": "午 11:30–15:00（L.O.14:30）／晚 17:00–24:00（L.O.23:00）；無定休",
  "coord_status": "google",
  "lat": 33.5942851,
  "lng": 130.406696
 },
 {
  "name": "叙々苑 KITTE博多店",
  "name_ja": "叙々苑 KITTE博多店",
  "category": "餐飲",
  "city": "福岡",
  "area": "博多區・博多站",
  "cuisine": "燒肉",
  "tabelog": "3.54",
  "dishes": [
   "特選牛タン塩",
   "特選カルビ",
   "叙々苑サラダ"
  ],
  "reason": "KITTE 博多 10F——⭐ 2/8 排的寶可夢中心（博多マルイ 2F）在<b>同一棟樓</b>，逛完想吃燒肉這家動線最無腦。",
  "notes": "全國連鎖但博多店評價很穩（Google 4.3★／597 則）。⚠️ 開到 23:00，晚場也吃得到；晚餐約 ¥8,000–9,999、午餐約 ¥3,000–3,999，建議先訂位。連鎖店的好處是外國人多、有圖片菜單、不會雞同鴨講。",
  "price": "晚 ¥8,000–9,999／午 ¥3,000–3,999",
  "hours": "至 23:00",
  "coord_status": "google",
  "lat": 33.5890614,
  "lng": 130.4194858
 },
 {
  "name": "古材の森（旧西原邸）",
  "name_zh": "古材之森（舊西原宅邸）",
  "name_ja": "古材の森",
  "category": "餐飲",
  "city": "福岡",
  "area": "糸島市・前原中央",
  "activities": [
   "明治古民家",
   "可參觀 2F",
   "古民家下午茶"
  ],
  "reason": "明治時期古民宅改的喫茶，可以上 2 樓參觀再坐下來喝茶。",
  "notes": "🗓 定休：週三、週四　有公休日，出發前查；午餐時段人多。",
  "duration": "1 小時",
  "coord_status": "google",
  "lat": 33.560251,
  "lng": 130.201472,
  "source": "PTT Street_Style 板推薦整理",
  "address": "福岡県糸島市前原中央3-18-15",
  "hours": "週一–週二 11:30–17:00｜週五–週日 11:30–17:00｜週三、週四休",
  "cuisine": "甜點・咖啡"
 },
 {
  "name": "因幡烏龍麵（博多站前店）",
  "name_ja": "因幡うどん 博多デイトス店",
  "category": "餐飲",
  "city": "福岡",
  "area": "博多區",
  "cuisine": "麵食",
  "dishes": [
   "肉ごぼう天うどん",
   "丸天うどん",
   "かしわおにぎり"
  ],
  "reason": "福岡其實是烏龍麵之鄉，湯頭清、麵體軟，跟讚岐的彈牙路線完全不同。牛蒡天婦羅烏龍麵是本地標準點法。",
  "notes": "一碗約 ¥600–800，翻桌快不用排太久。博多站內的分店官方名是「博多デイトス店」（博多站デイトス內，另有博多 1 番街店）；11:00 開門，比原以為的早餐時段晚，抵達日午餐時段沒問題。",
  "price": "約 ¥600–800",
  "hours": "11:00–22:30",
  "duration": "25 分",
  "lat": 33.59059,
  "lng": 130.421134,
  "coord_status": "google"
 },
 {
  "name": "在掌",
  "name_ja": "在掌",
  "category": "餐飲",
  "city": "福岡",
  "area": "博多區・中洲",
  "tabelog": "4.03",
  "tabelog_area": "天神",
  "duration": "1–2 小時",
  "reason": "天神地區食べログ排行前段（4.03）。",
  "notes": "⚠️ 只查證了分數與所在地區，營業時間、價位、是否需預約都未查證——多為高單價或預約制，去之前請用 popup 的食べログ連結自行確認。座標為區域概略位置，導航用 Google Maps 連結。",
  "lat": 33.5908336,
  "lng": 130.4055671,
  "coord_status": "google",
  "area_center": "天神",
  "cuisine": "其他",
  "google_maps_uri": "https://maps.google.com/?cid=2892760705338515902&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgBIAA",
  "address": "福岡県福岡市中央区西中洲３−２０ 連ラウンドビル 2F"
 },
 {
  "name": "夜明茶屋",
  "name_ja": "夜明茶屋",
  "category": "餐飲",
  "city": "福岡",
  "area": "柳川市",
  "cuisine": "海鮮",
  "tabelog": "3.43",
  "tabelog_area": "柳川・大川周辺",
  "tabelog_rank": 7,
  "dishes": [
   "有明海珍味",
   "ムツゴロウ"
  ],
  "reason": "有明海的鄉土料理，吃得到彈塗魚（ムツゴロウ）等別處沒有的食材——柳川不只有鰻魚。",
  "area_center": "柳川",
  "lat": 33.159716,
  "lng": 130.394908,
  "coord_status": "nominatim"
 },
 {
  "name": "天山 本店",
  "name_ja": "天山 本店",
  "category": "餐飲",
  "city": "福岡",
  "area": "太宰府市",
  "cuisine": "甜點・咖啡",
  "tabelog": "3.57",
  "tabelog_area": "太宰府・大野城周辺",
  "tabelog_rank": 10,
  "dishes": [
   "梅ヶ枝餅",
   "和菓子"
  ],
  "reason": "太宰府的和菓子老店，參道上的第三個梅ヶ枝餅選項。",
  "area_center": "太宰府",
  "lat": 33.51949,
  "lng": 130.532403,
  "coord_status": "nominatim"
 },
 {
  "name": "天麩羅処 ひらお本店",
  "hours": "10:30–20:00，出發前查臨時休業",
  "verification": {
   "url": "https://www.hirao-foods.net/open-hour/open-hour-783/",
   "checked": "2026-12-16",
   "daily_window": [
    "10:30",
    "20:00"
   ]
  },
  "name_zh": "天婦羅處 平尾（ひらお）本店",
  "name_ja": "天麩羅処ひらお 本店",
  "category": "餐飲",
  "city": "福岡",
  "area": "博多區・空港周邊",
  "cuisine": "洋食",
  "dishes": [
   "定食（現炸天婦羅一道一道上）",
   "免費吃到飽的醃魷魚（塩辛）"
  ],
  "reason": "機場附近的天婦羅專門店，位於航廈外，前往國際線需另留交通時間。",
  "notes": "2/12 直接到國際線航廈辦理退稅、託運及用餐。",
  "price": "約 ¥800–1,200",
  "duration": "45 分",
  "lat": 33.583858,
  "lng": 130.4565642,
  "coord_status": "ok",
  "sources": [
   {
    "url": "https://www.hirao-foods.net/open-hour/open-hour-783/",
    "checked": "2026-12-16"
   }
  ]
 },
 {
  "name": "天麩羅処 ひらお（天神店）",
  "name_zh": "天婦羅處 平尾（天神店）",
  "name_ja": "天麩羅処ひらお",
  "category": "餐飲",
  "city": "福岡",
  "area": "中央區・天神",
  "cuisine": "洋食",
  "dishes": [
   "定食（現炸天婦羅一道一道上）",
   "免費的醃魷魚辛子明太子"
  ],
  "reason": "福岡人吃天婦羅的首選，一份定食約 ¥800–1,200，現炸一道一道上桌，桌上還有免費吃到飽的醃魷魚。",
  "notes": "CP 值極高所以永遠有人排；本店在機場附近，天神／博多的分店比較好排。",
  "price": "約 ¥800–1,200",
  "hours": "10:30–21:00",
  "duration": "45 分",
  "lat": 33.588839,
  "lng": 130.394289,
  "coord_status": "google"
 },
 {
  "name": "寿司・活魚料理 玄海",
  "name_zh": "壽司・活魚料理 玄海",
  "name_ja": "寿司・活魚料理 玄海",
  "category": "餐飲",
  "city": "福岡",
  "area": "糸島市",
  "cuisine": "海鮮",
  "tabelog": "3.56",
  "tabelog_area": "前原・志摩・二丈",
  "tabelog_rank": 9,
  "reason": "糸島的壽司與活魚料理，玄界灘漁獲。",
  "area_center": "糸島",
  "lat": 33.565052,
  "lng": 130.223465,
  "coord_status": "google"
 },
 {
  "name": "岐志漁港 牡蠣小屋",
  "name_ja": "岐志漁港 牡蠣小屋",
  "category": "餐飲",
  "city": "福岡",
  "area": "糸島市",
  "cuisine": "牡蠣・海鮮",
  "winter": true,
  "dishes": [
   "炭烤牡蠣",
   "牡蠣飯",
   "烤扇貝",
   "魷魚"
  ],
  "reason": "糸島規模最大的牡蠣小屋聚落，十幾間並排、自己在炭火上烤。10 月到 4 月為季節，2 月最肥。",
  "notes": "糸島規模最大的牡蠣小屋聚落（糸島 6 個漁港共 20 幾家，岐志最集中）；距筑前前原駅需搭計程車約 15 分（無便利公車），一籃約 ¥1,000。會期約 10 月底–3 月底。⚠️ 各家都是不定休，臨時去有風險，先打電話。油煙重，別穿好衣服。",
  "price": "牡蠣一籃約 ¥1,000",
  "hours": "09:00–17:00（烤牡蠣 10:00 起）",
  "duration": "1.5 小時",
  "coord_status": "google",
  "lat": 33.574626,
  "lng": 130.120647
 },
 {
  "name": "川端ぜんざい広場",
  "name_zh": "川端紅豆湯廣場",
  "name_ja": "川端ぜんざい広場",
  "category": "餐飲",
  "city": "福岡",
  "area": "博多區・川端商店街",
  "cuisine": "甜品・和菓子",
  "dishes": [
   "川端ぜんざい"
  ],
  "reason": "川端商店街內的博多地方甜品與飾山展示，Google 4.1★／597 則；2/12 週五正好是開放日。",
  "notes": "只在週五、六、日營業；午餐後順吃 15–20 分，不另拉一段動線。 2/12 午餐須在 13:00 前結束，二選一，13:35 離開。",
  "hours": "通常週五至週日 11:00–18:00，假日與臨休另核。",
  "duration": "15–20 分",
  "lat": 33.5938493,
  "lng": 130.407746,
  "coord_status": "google",
  "sources": [
   {
    "url": "https://hakata.or.jp/shop_list/1451/",
    "checked": "2026-12-19"
   },
   {
    "url": "https://hakata.or.jp/zenzaihiroba/",
    "checked": "2026-12-19"
   }
  ]
 },
 {
  "name": "我逢人",
  "name_ja": "我逢人",
  "category": "餐飲",
  "city": "福岡",
  "area": "博多區・中洲",
  "tabelog": "4.14",
  "tabelog_area": "天神",
  "duration": "1–2 小時",
  "reason": "天神地區食べログ排行前段（4.14）。",
  "notes": "⚠️ 只查證了分數與所在地區，營業時間、價位、是否需預約都未查證——多為高單價或預約制，去之前請用 popup 的食べログ連結自行確認。座標為區域概略位置，導航用 Google Maps 連結。",
  "lat": 33.5910418,
  "lng": 130.4054942,
  "coord_status": "google",
  "area_center": "天神",
  "cuisine": "其他",
  "google_maps_uri": "https://maps.google.com/?cid=7893160212842065212&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgBIAA",
  "address": "福岡県福岡市中央区西中洲３−２０ 連ラウンドビル 3F"
 },
 {
  "name": "椛島氷菓",
  "name_ja": "椛島氷菓",
  "category": "餐飲",
  "city": "福岡",
  "area": "柳川市",
  "cuisine": "甜點・咖啡",
  "tabelog": "3.38",
  "tabelog_area": "柳川・大川周辺",
  "tabelog_rank": 12,
  "dishes": [
   "ジェラート"
  ],
  "reason": "柳川的義式冰淇淋，遊船後散步順路。",
  "area_center": "柳川",
  "lat": 33.159313,
  "lng": 130.398964,
  "coord_status": "nominatim",
  "review": [
   {
    "id": "P360",
    "visit": "2027-02-11四祝備",
    "grade": "通",
    "checked": "2026-12-19",
    "evidence": "柳川本城町椛島氷菓11–16週三休",
    "caution": "2/11週四國定假日核冬季臨休及品項，無末單證據，問豬明膠，接駁優先",
    "urls": [
     "https://kabajirushi.com/",
     "https://www.crossroadfukuoka.jp/spot/16084"
    ]
   }
  ],
  "hours": "柳川本城町椛島氷菓11–16週三休。"
 },
 {
  "name": "極味や（福岡 PARCO 店）",
  "name_zh": "極味屋（福岡PARCO店）",
  "name_ja": "極味や 福岡パルコ店",
  "category": "餐飲",
  "city": "福岡",
  "area": "中央區・天神",
  "cuisine": "洋食",
  "dishes": [
   "自己煎的漢堡排（極味や燒）",
   "佐賀牛漢堡排"
  ],
  "reason": "福岡最會排隊的漢堡排店。肉排半生上桌，自己在熱鐵板上煎到喜歡的熟度，一份約 ¥1,500 起。",
  "notes": "⚠️ 常排 40–60 分，開店（約 11:00）前 20 分去最快；福岡 PARCO 新館 B1。",
  "price": "約 ¥1,500–2,500",
  "hours": "11:00–21:00",
  "duration": "1 小時",
  "coord_status": "google",
  "lat": 33.590618,
  "lng": 130.398678
 },
 {
  "name": "河太郎 中洲本店",
  "name_ja": "河太郎 中洲本店",
  "category": "餐飲",
  "city": "福岡",
  "area": "博多區",
  "cuisine": "海鮮",
  "dishes": [
   "活花枝生魚片",
   "花枝天婦羅",
   "魷魚燒賣"
  ],
  "reason": "活花枝（イカ活き造り）的發源店，從呼子直送，透明花枝上桌後再把剩下的部分做成天婦羅。",
  "notes": "約 ¥4,000–6,000；需訂位，花枝有時售完。定休日只有お盆與年末年始；晚餐 17:30 開始（食物 L.O. 21:00）。",
  "price": "約 ¥4,000–6,000",
  "hours": "午 11:45–14:00／晚 17:30–22:00（週日假日 17:00–21:30）",
  "duration": "1.5 小時",
  "coord_status": "google",
  "lat": 33.590066,
  "lng": 130.409375,
  "tabelog": "3.72",
  "tabelog_area": "中洲",
  "tabelog_rank": 10
 },
 {
  "name": "河太郎 博多駅店",
  "name_ja": "河太郎 博多駅店",
  "category": "餐飲",
  "city": "福岡",
  "area": "博多區・博多站",
  "cuisine": "海鮮",
  "dishes": [
   "活花枝生魚片",
   "花枝天婦羅"
  ],
  "reason": "活花枝（イカ活き造り）發源店的博多站分店，從呼子直送，位在博多站中央街 1F。",
  "notes": "午餐只接受 12:00 訂位，座位 90 分鐘。活魷魚依漁獲，先確認替代料理。",
  "hours": "博多駅店午12–13:30末單13，預約僅12時90分，不定休，可能早停收。",
  "duration": "1 小時",
  "lat": 33.588234,
  "lng": 130.41936,
  "coord_status": "google",
  "tabelog": "3.69",
  "tabelog_area": "博多",
  "sources": [
   {
    "url": "https://www.kawataro.jp/hakata/",
    "checked": "2026-12-16"
   },
   {
    "url": "https://booking.ebica.jp/webrsv/search/e021009401/28202",
    "checked": "2026-12-16"
   }
  ],
  "review": [
   {
    "id": "R69",
    "visit": "2027-02-12五 12:00",
    "grade": "通",
    "checked": "2026-12-19",
    "evidence": "博多駅店午12–13:30末單13，預約僅12時90分，不定休，可能早停收",
    "caution": "活魷缺貨套餐換刺身。預約頁當日取消減人100%，先核條款。問豬骨湯、油、醬及共炸，含替代品",
    "urls": [
     "https://www.kawataro.jp/hakata/",
     "https://booking.ebica.jp/webrsv/search/e021009401/28202?affiid=sms-ai-reception&isfixshop=true"
    ]
   }
  ]
 },
 {
  "name": "油 ヒトツキ",
  "name_zh": "油 Hitotsuki（一月）",
  "name_ja": "油 ヒトツキ",
  "category": "餐飲",
  "city": "福岡",
  "area": "博多區・博多站南",
  "tabelog": "3.73",
  "tabelog_area": "博多",
  "duration": "1–2 小時",
  "reason": "博多地區食べログ排行前段（3.73）。",
  "notes": "⚠️ 只查證了分數與所在地區，營業時間、價位、是否需預約都未查證——多為高單價或預約制，去之前請用 popup 的食べログ連結自行確認。座標為區域概略位置，導航用 Google Maps 連結。",
  "lat": 33.5811733,
  "lng": 130.4277402,
  "coord_status": "google",
  "area_center": "博多",
  "cuisine": "其他",
  "google_maps_uri": "https://maps.google.com/?cid=509286681780742512&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgBIAA",
  "address": "福岡県福岡市博多区博多駅南４丁目１２−３０ 1F"
 },
 {
  "name": "炭とおがわ",
  "name_zh": "炭與小川（炭火燒鳥）",
  "name_ja": "炭とおがわ",
  "category": "餐飲",
  "city": "福岡",
  "area": "博多區・中洲",
  "tabelog": "3.92",
  "tabelog_area": "中洲",
  "duration": "1–2 小時",
  "reason": "中洲地區食べログ排行前段（3.92）。",
  "notes": "⚠️ 只查證了分數與所在地區，營業時間、價位、是否需預約都未查證——多為高單價或預約制，去之前請用 popup 的食べログ連結自行確認。座標為區域概略位置，導航用 Google Maps 連結。",
  "lat": 33.5934522,
  "lng": 130.4048048,
  "coord_status": "google",
  "area_center": "中洲",
  "cuisine": "燒鳥",
  "google_maps_uri": "https://maps.google.com/?cid=11666363415124724149&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgBIAA",
  "address": "福岡県福岡市博多区中洲５丁目２−５３ ３Ｆ"
 },
 {
  "name": "炭焼地鶏 山蔵",
  "name_ja": "炭焼地鶏 山蔵",
  "category": "餐飲",
  "city": "福岡",
  "area": "太宰府市",
  "cuisine": "燒鳥",
  "tabelog": "3.74",
  "tabelog_area": "太宰府・大野城周辺",
  "tabelog_rank": 4,
  "reason": "太宰府市內評分最高的餐廳（3.74），炭火地雞。",
  "notes": "⚠️ 需訂位；離參道有一段距離。",
  "area_center": "太宰府",
  "lat": 33.525797,
  "lng": 130.551415,
  "coord_status": "google"
 },
 {
  "name": "焼き鳥 こと",
  "name_zh": "烤雞串 琴（こと）",
  "name_ja": "焼き鳥 こと",
  "category": "餐飲",
  "city": "福岡",
  "area": "中央區・天神",
  "cuisine": "燒鳥",
  "tabelog": "4.17",
  "tabelog_area": "天神",
  "tabelog_rank": 2,
  "reason": "天神第 2 名的燒鳥，4.17 在燒鳥類是全國前段班。",
  "notes": "⚠️ 需提前訂位。",
  "area_center": "天神",
  "lat": 33.588369,
  "lng": 130.403433,
  "coord_status": "google"
 },
 {
  "name": "焼き鳥 松元 西中洲店",
  "name_zh": "烤雞串 松元 西中洲店",
  "name_ja": "焼き鳥 松元 西中洲店",
  "category": "餐飲",
  "city": "福岡",
  "area": "博多區・西中洲",
  "cuisine": "燒鳥",
  "tabelog": "3.67",
  "tabelog_area": "中洲",
  "tabelog_rank": 15,
  "dishes": [
   "焼き鳥",
   "水炊き"
  ],
  "reason": "西中洲的高評價燒鳥，也做水炊き，是「想吃燒鳥又想喝一杯」的選擇。",
  "notes": "⚠️ 需訂位。",
  "area_center": "中洲",
  "lat": 33.590885,
  "lng": 130.405251,
  "coord_status": "google"
 },
 {
  "name": "焼とりの八兵衛 Bekkan",
  "name_zh": "烤雞串 八兵衛 別館",
  "name_ja": "焼とりの八兵衛 Bekkan",
  "category": "餐飲",
  "city": "福岡",
  "area": "博多區・住吉",
  "cuisine": "焼き鳥",
  "dishes": [
   "博多串燒",
   "雞皮串",
   "野菜卷"
  ],
  "reason": "福岡串燒名店八兵衛的別館，住吉一丁目，距博多運河城步行 2 分（119 m）。",
  "notes": "⚠️ 五家分店評分差距大：Bekkan 4.5★／596 則為最高，博多站 JRJP 店只 3.6★。⚠️ 人氣店建議訂位。",
  "hours": "17:00–23:00（全週同）",
  "duration": "1.5 小時",
  "lat": 33.589067,
  "lng": 130.412333,
  "coord_status": "google"
 },
 {
  "name": "焼肉 多牛 博多駅南店",
  "name_ja": "焼肉 多牛 博多駅南店",
  "category": "餐飲",
  "city": "福岡",
  "area": "博多區・博多站",
  "cuisine": "燒肉",
  "tabelog": "3.66",
  "dishes": [
   "上カルビ",
   "壺漬けハラミ",
   "壽喜燒另在 2F，勿混用訂位"
  ],
  "reason": "⭐ 博多站周邊食べログ分數最高的燒肉（3.66）。價位親民、份量實在，Google 1,278 則評論 3.8★。",
  "notes": "博多駅南 1-5-3。食べログ列週一休、週三 17:30–23:00，未獲店方確認。食べログ價位帶 ¥5,000–5,999，Google 使用者回報平均 ¥2,000–6,000。2F 壽喜燒訂位不適用 1F 燒肉，登記時間依現場。",
  "price": "約 ¥3,000–6,000",
  "hours": "駅南店 1F 燒肉，食べログ列週二至日 17:30–23:00，末單 22:30，週一休。店方當日時間查不到，出發前自行確認。",
  "coord_status": "google",
  "lat": 33.5856452,
  "lng": 130.4237455,
  "review": [
   {
    "id": "R15",
    "visit": "2027-02-03三 17:30",
    "grade": "未",
    "checked": "2026-12-19",
    "evidence": "板付 FC 連結食べログ 40002803，博多駅南1-5-3 西園ビル 1F。平台列週二至日 17:30–23:00，末單 22:30，週一休，店方當日時間未證",
    "caution": "1/27 及當日看店告。17:15 問 1F 燒肉名簿，平台列不可訂，2F 壽喜燒另計。17:30 僅目標，估到 18:15 仍無席就改博多站已核成分餐，保留 19:45 返程。",
    "urls": [
     "https://itazuke-fc.com/yakinikutagyu/",
     "https://tabelog.com/fukuoka/A4001/A400101/40002803/",
     "https://tabelog.com/fukuoka/A4001/A400101/40002803/dtlrvwlst/B534617301/"
    ],
    "scope": "當日未證"
   }
  ]
 },
 {
  "name": "焼肉 宮中 別邸",
  "name_ja": "焼肉 宮中 別邸",
  "category": "餐飲",
  "city": "福岡",
  "area": "博多區・中洲",
  "cuisine": "燒肉",
  "tabelog": "3.64",
  "dishes": [
   "和牛コース",
   "特選盛り合わせ"
  ],
  "reason": "中洲的和牛燒肉，食べログ 3.64、Google 4.4★。就在中洲 3-6-7，<b>中洲屋台街步行約 5 分</b>——在中洲想吃燒肉時，這家是高分選項。",
  "notes": "博多區中洲 3-6-7 1F。⚠️ 17:00 開，人均超過 ¥10,000，需訂位。Google 評論只有 43 則（店小、客數少），分數高但樣本不大。同集團在櫛田神社前另有「焼肉 宮中」本店（食べログ 3.60）。",
  "price": "人均 ¥10,000 以上",
  "hours": "17:00 起",
  "coord_status": "google",
  "lat": 33.5932944,
  "lng": 130.4072522
 },
 {
  "name": "焼肉すどう 春吉",
  "name_zh": "燒肉 須藤 春吉店",
  "name_ja": "焼肉すどう 春吉",
  "category": "餐飲",
  "city": "福岡",
  "area": "中央區・春吉",
  "cuisine": "燒肉",
  "tabelog": "3.92",
  "tabelog_area": "天神",
  "tabelog_rank": 9,
  "reason": "福岡評價最高的燒肉系列店之一，春吉在天神與中洲之間。",
  "notes": "⚠️ 需訂位。",
  "area_center": "天神",
  "lat": 33.589672,
  "lng": 130.406139,
  "coord_status": "google"
 },
 {
  "name": "焼肉ホルモン山翔",
  "name_zh": "燒肉內臟 山翔",
  "name_ja": "焼肉ホルモン山翔",
  "category": "餐飲",
  "city": "福岡",
  "area": "中央區・大名",
  "cuisine": "肉料理",
  "dishes": [
   "焼肉",
   "ホルモン"
  ],
  "reason": "大名一帶的燒肉／內臟店，距 HUES 與 KAPITAL 都在 400 m 內，大名選貨店掃街時順路午餐。",
  "notes": "⚠️ 營業時間、定休日與是否供應午餐皆未查證，出發前務必確認（午間不營業的燒肉店不少）。⚠️ OSM 上的正式店名為「焼肉ホルモン山翔」。",
  "price": "未查證",
  "hours": "未查證（出發前確認）",
  "duration": "50 分",
  "lat": 33.5910105,
  "lng": 130.3930641,
  "coord_status": "ok"
 },
 {
  "name": "焼肉・冷麺 大東園 本店",
  "name_zh": "燒肉・冷麵 大東園 本店",
  "name_ja": "焼肉・冷麺 大東園本店",
  "category": "餐飲",
  "city": "福岡",
  "area": "博多區・中洲川端",
  "cuisine": "燒肉",
  "tabelog": "3.65",
  "dishes": [
   "上カルビ",
   "冷麵（招牌）",
   "ホルモン"
  ],
  "reason": "⭐ <b>CP 值與順路兼顧的一家</b>：博多老字號燒肉，Google 4.3★／1,948 則（這批裡評論數最多），<b>16:00 就開</b>、午餐帶只要 ¥1,000–1,999。位置在上川端町，中洲屋台街步行約 5 分、博多運河城步行圈內。",
  "notes": "⚠️ <b>平日午餐 11:30–14:30 但 L.O. 只到 14:00</b>。上川端町 1-1-1，就在川端商店街入口、中洲川端站旁。<b>無定休</b>。招牌是燒肉配冷麵，午餐帶只要 ¥1,000–1,999。Google 4.3★／1,948 則，是這批燒肉裡評論數最多的。",
  "price": "晚 ¥6,000–7,999／午 ¥1,000–1,999",
  "hours": "平日 午 11:30–14:30（L.O.14:00）／晚 16:00–23:00（L.O.22:30）；週末假日 11:30–23:00；無定休",
  "coord_status": "google",
  "lat": 33.592771,
  "lng": 130.411436
 },
 {
  "name": "田中田式海鮮食堂 魚忠",
  "name_ja": "田中田式海鮮食堂 魚忠",
  "category": "餐飲",
  "city": "福岡",
  "area": "中央區・天神",
  "cuisine": "海鮮",
  "tabelog": "3.76",
  "tabelog_area": "天神",
  "tabelog_rank": 19,
  "dishes": [
   "海鮮定食",
   "刺身"
  ],
  "reason": "評分 3.76 但走食堂路線，午餐定食平價——是這份清單裡少數「高分又好進去」的店。",
  "price": "午餐約 ¥1,000–2,000",
  "area_center": "天神",
  "lat": 33.585405,
  "lng": 130.397749,
  "coord_status": "google"
 },
 {
  "name": "磯ぎよし（天神本店）",
  "name_zh": "磯清（天神本店）",
  "name_ja": "磯ぎよし 天神本店",
  "category": "餐飲",
  "city": "福岡",
  "area": "中央區・天神",
  "cuisine": "海鮮",
  "dishes": [
   "玄界灘生魚片",
   "鯖魚生魚片",
   "糸島蔬菜"
  ],
  "reason": "福岡最有名的海鮮居酒屋之一，玄界灘當日漁獲，能吃到台灣少見的生鯖魚（生さば）。",
  "notes": "⚠️ 務必訂位，人均約 ¥5,000–8,000。冬天是鯖魚與河豚的季節。",
  "price": "約 ¥5,000–8,000",
  "hours": "17:00–23:00",
  "duration": "2 小時",
  "coord_status": "google",
  "lat": 33.592277,
  "lng": 130.394411
 },
 {
  "name": "福吉漁港 牡蠣小屋",
  "name_ja": "福吉漁港 牡蠣小屋",
  "category": "餐飲",
  "city": "福岡",
  "area": "糸島市",
  "cuisine": "牡蠣・海鮮",
  "winter": true,
  "dishes": [
   "炭烤牡蠣",
   "烤魚",
   "海鮮飯"
  ],
  "reason": "JR 筑肥線福吉駅步行約 15 分就到，是少數不用開車也能去的牡蠣小屋，適合 JR 為主的行程。",
  "notes": "店家數比岐志少但免轉車；博多搭筑肥線約 70 分（部分班次需在姪濱轉車）。會期約 10 月底–3 月底，2 月正季。⚠️ 定休為「不定休」，出發前一定要打電話確認當天有開。🎁 平日＋搭電車來店多半有一杯免費飲料（生啤小杯或軟性飲料）的優惠。油煙重，別穿好衣服。",
  "price": "牡蠣一籃約 ¥1,000",
  "hours": "09:00–17:00（烤牡蠣 10:00 起）",
  "duration": "1.5 小時",
  "coord_status": "google",
  "lat": 33.505236,
  "lng": 130.084537
 },
 {
  "name": "立花うどん",
  "name_zh": "立花烏龍麵",
  "name_ja": "立花うどん",
  "category": "餐飲",
  "city": "福岡",
  "area": "柳川市",
  "cuisine": "麵食",
  "tabelog": "3.56",
  "tabelog_area": "柳川・大川周辺",
  "tabelog_rank": 4,
  "dishes": [
   "ごぼう天うどん"
  ],
  "reason": "柳川的烏龍麵名店，鰻魚吃不下或預算有限時的選擇。",
  "price": "約 ¥500–900",
  "area_center": "柳川",
  "lat": 33.168283,
  "lng": 130.417042,
  "coord_status": "nominatim"
 },
 {
  "name": "糸島ほたる",
  "name_zh": "糸島螢（海鮮）",
  "name_ja": "糸島ほたる",
  "category": "餐飲",
  "city": "福岡",
  "area": "糸島市",
  "cuisine": "海鮮",
  "tabelog": "3.61",
  "tabelog_area": "前原・志摩・二丈",
  "tabelog_rank": 4,
  "reason": "糸島的居酒屋兼海鮮食堂，當地評價高。",
  "area_center": "糸島",
  "lat": 33.584572,
  "lng": 130.214324,
  "coord_status": "google"
 },
 {
  "name": "糸島食堂 本店",
  "name_ja": "糸島食堂 本店",
  "category": "餐飲",
  "city": "福岡",
  "area": "糸島市",
  "cuisine": "海鮮",
  "tabelog": "3.53",
  "tabelog_area": "前原・志摩・二丈",
  "tabelog_rank": 15,
  "dishes": [
   "海鮮丼"
  ],
  "reason": "海鮮丼專門店，糸島兜風路線上的定番午餐。",
  "area_center": "糸島",
  "lat": 33.546476,
  "lng": 130.171987,
  "coord_status": "google"
 },
 {
  "name": "肉の雷橋",
  "name_zh": "肉之雷橋（燒肉）",
  "name_ja": "肉の雷橋",
  "category": "餐飲",
  "city": "福岡",
  "area": "中央區・天神南",
  "cuisine": "燒肉",
  "tabelog": "3.64",
  "dishes": [
   "爐端燒風味的燒肉",
   "和牛拼盤"
  ],
  "reason": "⭐ <b>天神最近、也最不傷荷包的高分選擇</b>：天神地下街步行約 4 分（天神南站 79m），食べログ 3.64、Google 4.5★。走爐端燒×燒肉的混合路線，氣氛比正統燒肉店輕鬆。",
  "notes": "中央區渡辺通 5-24-37。⚠️ 17:00 開。價位兩邊資料有落差：食べログ帶 ¥3,000–3,999、Google 使用者回報 ¥4,000–10,000——點法決定，先看菜單再點。座位不多，建議訂位。",
  "price": "約 ¥4,000–8,000（點法差異大）",
  "hours": "17:00 起",
  "coord_status": "google",
  "lat": 33.5885076,
  "lng": 130.4025495
 },
 {
  "name": "若松屋（鰻魚蒸籠飯）",
  "name_ja": "柳川 若松屋",
  "category": "餐飲",
  "city": "福岡",
  "area": "柳川市",
  "cuisine": "鰻魚",
  "dishes": [
   "うなぎのせいろ蒸し",
   "鰻魚肝湯"
  ],
  "reason": "創業於 1860 年代的柳川鰻魚老店，せいろ蒸し（蒸籠飯）是柳川鄉土料理的代表。",
  "notes": "週末及假日不接受預約，下船後先取號，可能提早額滿。",
  "price": "約 ¥3,500–5,000",
  "hours": "週三及第1、3週二休。午約10時登記11時開14:30停收15:30關，可提前。假日及當日不預約。",
  "duration": "1 小時",
  "coord_status": "nominatim",
  "lat": 33.158438,
  "lng": 130.396033,
  "tabelog": "3.56",
  "tabelog_area": "柳川・大川周辺",
  "tabelog_rank": 3,
  "sources": [
   {
    "url": "https://wakamatuya.com/access/",
    "checked": "2026-12-16"
   },
   {
    "url": "https://wakamatuya.com/information/1954/",
    "checked": "2026-12-16"
   }
  ],
  "review": [
   {
    "id": "R58",
    "visit": "2027-02-11四祝 12:05",
    "grade": "通",
    "checked": "2026-12-19",
    "evidence": "週三及第1、3週二休。午約10時登記11時開14:30停收15:30關，可提前。假日及當日不預約",
    "caution": "2/11祝12:05只取號，繁忙可等約1小時，滿即換，久等略過後段。晚市採現頁17–19:45末單19，舊公告至20",
    "urls": [
     "https://wakamatuya.com/access/",
     "https://wakamatuya.com/information/1954/",
     "https://wakamatuya.com/"
    ]
   }
  ]
 },
 {
  "name": "茶房きくち",
  "name_zh": "茶房 菊池",
  "name_ja": "茶房きくち",
  "category": "餐飲",
  "city": "福岡",
  "area": "太宰府市・宰府",
  "cuisine": "甜點・咖啡",
  "tabelog": "3.57",
  "tabelog_area": "太宰府・大野城周辺",
  "tabelog_rank": 12,
  "dishes": [
   "梅ヶ枝餅",
   "抹茶套餐"
  ],
  "reason": "參道上可以坐下來吃現烤梅ヶ枝餅配抹茶的茶房。",
  "area_center": "太宰府",
  "lat": 33.5194878,
  "lng": 130.5337426,
  "coord_status": "google",
  "google_maps_uri": "https://maps.google.com/?cid=13517668316196102746&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgBIAA",
  "address": "福岡県太宰府市宰府２丁目７−２８"
 },
 {
  "name": "葉隠うどん",
  "name_zh": "葉隱烏龍麵",
  "name_ja": "葉隠うどん",
  "category": "餐飲",
  "city": "福岡",
  "area": "博多區",
  "cuisine": "麵食",
  "tabelog": "3.74",
  "tabelog_area": "博多",
  "tabelog_rank": 5,
  "dishes": [
   "ごぼう天うどん",
   "肉うどん"
  ],
  "reason": "博多烏龍麵的代表老店，牛蒡天婦羅烏龍麵是必點。一碗 ¥500 上下卻排到第 5 名。",
  "notes": "博多站南側，步行約 12 分；賣完就關。",
  "price": "約 ¥500–800",
  "area_center": "博多",
  "lat": 33.583609,
  "lng": 130.424652,
  "coord_status": "nominatim"
 },
 {
  "name": "赤身焼肉 USHIO 本店",
  "name_ja": "赤身焼肉 USHIO",
  "category": "餐飲",
  "city": "福岡",
  "area": "博多區・博多站",
  "cuisine": "燒肉",
  "tabelog": "3.65",
  "dishes": [
   "赤身和牛盛り",
   "熟成赤身",
   "和牛握壽司"
  ],
  "reason": "博多發跡、已經開到倫敦的赤身（瘦肉）專門燒肉。Google <b>4.6★（283 則）——這批裡 Google 評價最高的一家</b>，走精緻路線而非吃到飽。",
  "notes": "博多駅南 2-11-13。⚠️ <b>17:30 才開，人均超過 ¥10,000</b>（食べログ帶 ¥10,000–14,999），需訂位。想吃「和牛但不要一直油」的話這家最對；反之想大口吃五花就選多牛。",
  "price": "人均 ¥10,000 以上",
  "hours": "17:30 起",
  "coord_status": "google",
  "lat": 33.582703,
  "lng": 130.4221946
 },
 {
  "name": "郷土料理 嗣味",
  "name_ja": "郷土料理 嗣味",
  "category": "餐飲",
  "city": "福岡",
  "area": "中央區・天神",
  "cuisine": "鄉土料理",
  "tabelog": "3.96",
  "tabelog_area": "天神",
  "tabelog_rank": 7,
  "reason": "想「一次吃到福岡鄉土料理」又要品質的話，這家評分最高（3.96）。",
  "notes": "⚠️ 需訂位。",
  "area_center": "天神",
  "lat": 33.580607,
  "lng": 130.406553,
  "coord_status": "google"
 },
 {
  "name": "釜喜利烏龍麵 福岡空港國際線航廈店",
  "name_ja": "釜喜利うどん 福岡空港国際線ターミナル店",
  "category": "餐飲",
  "city": "福岡",
  "area": "博多區・福岡空港國際線",
  "cuisine": "うどん・そば",
  "dishes": [
   "烏龍麵"
  ],
  "reason": "福岡空港國際線航廈內的烏龍麵店，回程日最省時的備選（機場官網餐廳清單確認在店）。",
  "notes": "⚠️ 航廈內店家。營業時間依航班時段調整，出發前確認。",
  "price": "未查證",
  "hours": "未查證（出發前確認）",
  "duration": "30 分",
  "lat": 33.5868798,
  "lng": 130.4434678,
  "coord_status": "google",
  "address": "福岡県福岡市博多区青木739 福岡空港 国際線旅客ターミナルビル 3階 フードホール",
  "google_maps_uri": "https://www.google.com/maps/search/?api=1&query=33.5868798,130.4434678"
 },
 {
  "name": "鈴懸 福岡天神岩田屋店",
  "name_ja": "鈴懸 福岡天神岩田屋店",
  "category": "餐飲",
  "city": "福岡",
  "area": "中央區・天神",
  "cuisine": "和菓子・伴手禮",
  "dishes": [
   "季節和菓子",
   "草莓大福",
   "盒裝甜品"
  ],
  "reason": "岩田屋地下食品樓內的人氣和菓子店，Google 4.4★／113 則；不必繞去中洲本店。",
  "notes": "🔁 太宰府已吃和菓子與草莓甜品；這裡以當季限定或正式送禮品為主，注意保存期限。",
  "hours": "10:00–20:00",
  "duration": "10–15 分",
  "lat": 33.5890699,
  "lng": 130.3979186,
  "coord_status": "google"
 },
 {
  "name": "食事処マルタ活魚",
  "name_zh": "食事處 丸太活魚",
  "name_ja": "食事処マルタ活魚",
  "category": "餐飲",
  "city": "福岡",
  "area": "糸島市",
  "cuisine": "海鮮",
  "tabelog": "3.62",
  "tabelog_area": "前原・志摩・二丈",
  "tabelog_rank": 3,
  "dishes": [
   "活魚料理",
   "海鮮定食"
  ],
  "reason": "糸島活魚料理的代表。",
  "area_center": "糸島",
  "lat": 33.549498,
  "lng": 130.164079,
  "coord_status": "google"
 },
 {
  "name": "馳走なかむら",
  "name_zh": "馳走 中村",
  "name_ja": "馳走なかむら",
  "category": "餐飲",
  "city": "福岡",
  "area": "博多區・中洲",
  "tabelog": "3.87",
  "tabelog_area": "中洲",
  "duration": "1–2 小時",
  "reason": "中洲地區食べログ排行前段（3.87）。",
  "notes": "⚠️ 只查證了分數與所在地區，營業時間、價位、是否需預約都未查證——多為高單價或預約制，去之前請用 popup 的食べログ連結自行確認。座標為區域概略位置，導航用 Google Maps 連結。",
  "lat": 33.5987482,
  "lng": 130.4021042,
  "coord_status": "google",
  "area_center": "中洲",
  "cuisine": "其他",
  "google_maps_uri": "https://maps.google.com/?cid=15803700576720004769&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgBIAA",
  "address": "福岡県福岡市博多区対馬小路２−１０"
 },
 {
  "name": "鮨 さかい",
  "name_zh": "鮨 堺（さかい）",
  "name_ja": "鮨 さかい",
  "category": "餐飲",
  "city": "福岡",
  "area": "中央區・天神",
  "cuisine": "壽司",
  "tabelog": "4.53",
  "tabelog_area": "天神",
  "tabelog_rank": 1,
  "reason": "天神第 1 名，也是九州分數最高的壽司店之一（4.53）。",
  "notes": "⚠️ 極難訂，通常要透過飯店禮賓或熟客介紹，人均數萬日圓。列在這裡是給你知道天花板在哪。",
  "area_center": "天神",
  "lat": 33.591059,
  "lng": 130.405508,
  "coord_status": "google"
 },
 {
  "name": "鮨 そえ島",
  "name_zh": "鮨 添島",
  "name_ja": "鮨 そえ島",
  "category": "餐飲",
  "city": "福岡",
  "area": "博多區・美野島",
  "tabelog": "3.92",
  "tabelog_area": "博多",
  "duration": "1–2 小時",
  "reason": "博多地區食べログ排行前段（3.92）。",
  "notes": "⚠️ 只查證了分數與所在地區，營業時間、價位、是否需預約都未查證——多為高單價或預約制，去之前請用 popup 的食べログ連結自行確認。座標為區域概略位置，導航用 Google Maps 連結。",
  "lat": 33.5801391,
  "lng": 130.4187496,
  "coord_status": "google",
  "area_center": "博多",
  "cuisine": "壽司",
  "google_maps_uri": "https://maps.google.com/?cid=8769074137211731050&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgBIAA",
  "address": "福岡県福岡市博多区美野島２丁目６−３４ 早川ビル"
 },
 {
  "name": "鮨 安吉",
  "name_ja": "鮨 安吉",
  "category": "餐飲",
  "city": "福岡",
  "area": "博多區・博多站前",
  "tabelog": "3.89",
  "tabelog_area": "博多",
  "duration": "1–2 小時",
  "reason": "博多地區食べログ排行前段（3.89）。",
  "notes": "⚠️ 只查證了分數與所在地區，營業時間、價位、是否需預約都未查證——多為高單價或預約制，去之前請用 popup 的食べログ連結自行確認。座標為區域概略位置，導航用 Google Maps 連結。",
  "lat": 33.5859243,
  "lng": 130.4168082,
  "coord_status": "google",
  "area_center": "博多",
  "cuisine": "壽司",
  "google_maps_uri": "https://maps.google.com/?cid=9370919548574684556&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgBIAA",
  "address": "福岡県福岡市博多区博多駅前４丁目３−１１"
 },
 {
  "name": "鮨 菜とい",
  "name_zh": "鮨 菜問（菜とい）",
  "name_ja": "鮨 菜とい",
  "category": "餐飲",
  "city": "福岡",
  "area": "西區・周船寺",
  "activities": [
   "無菜單握壽司",
   "糸島在地漁獲"
  ],
  "reason": "JR 周船寺站附近，大量使用糸島在地漁獲的無菜單壽司。",
  "notes": "⚠️ 需事前預約，熱門日期要提早很久——想吃請在行前就訂。",
  "duration": "1.5–2 小時",
  "coord_status": "google",
  "lat": 33.571674,
  "lng": 130.243792,
  "source": "PTT Street_Style 板推薦整理",
  "address": "福岡県福岡市西区周船寺1-6-9",
  "hours": "週一–週日 12:00–14:30, 18:00–22:30",
  "cuisine": "壽司"
 },
 {
  "name": "鮨しま",
  "name_zh": "鮨島（清真壽司）",
  "name_ja": "鮨しま 福岡",
  "category": "餐飲",
  "city": "福岡",
  "area": "中央區",
  "cuisine": "清真・和食",
  "halal": "友善",
  "halal_cert": "ムスリムフレンドリー",
  "dishes": [
   "寿司"
  ],
  "reason": "Halal Gourmet Japan 收錄的穆斯林友善壽司店——清真旅客想吃壽司時的選項。",
  "notes": "⚠️ 為「友善」而非認證，需自行向店家確認食材與調味料（味醂與料理酒是壽司店常見的酒精來源）。",
  "area_center": "天神",
  "lat": 33.593826,
  "lng": 130.379218,
  "coord_status": "google"
 },
 {
  "name": "かにや 本店",
  "name_zh": "螃蟹屋（かにや）本店",
  "name_ja": "かにや 本店",
  "category": "餐飲",
  "city": "長崎",
  "area": "長崎市・銅座",
  "cuisine": "鄉土料理",
  "tabelog": "3.66",
  "tabelog_area": "長崎市",
  "tabelog_rank": 12,
  "dishes": [
   "おにぎり",
   "おでん"
  ],
  "reason": "深夜營業的飯糰與關東煮老店，長崎的宵夜代表——看完燈會回程順路。",
  "price": "約 ¥500–1,500",
  "area_center": "長崎",
  "lat": 32.742597,
  "lng": 129.877419,
  "coord_status": "google"
 },
 {
  "name": "アサクラ",
  "name_zh": "Asakura（洋食）",
  "name_ja": "アサクラ 佐世保",
  "category": "餐飲",
  "city": "長崎",
  "area": "佐世保市",
  "cuisine": "洋食",
  "tabelog": "3.69",
  "tabelog_area": "佐世保",
  "tabelog_rank": 2,
  "dishes": [
   "牛排",
   "洋食"
  ],
  "reason": "佐世保第 2 名，牛排與洋食老店。",
  "area_center": "佐世保",
  "lat": 33.167014,
  "lng": 129.723066,
  "coord_status": "google"
 },
 {
  "name": "ガーデンテラス 花のれん",
  "name_zh": "Garden Terrace 花暖簾",
  "name_ja": "ガーデンテラス 花のれん",
  "category": "餐飲",
  "city": "長崎",
  "area": "佐世保市",
  "cuisine": "海鮮",
  "tabelog": "3.60",
  "tabelog_area": "佐世保",
  "tabelog_rank": 7,
  "reason": "佐世保的日本料理與海鮮，比漢堡正式的選擇。",
  "area_center": "佐世保",
  "lat": 33.16611,
  "lng": 129.72667,
  "coord_status": "google"
 },
 {
  "name": "タンテ・アニー",
  "name_zh": "Tante Annie（荷蘭風車鬆餅）",
  "name_ja": "タンテ・アニー",
  "category": "餐飲",
  "city": "長崎",
  "area": "佐世保市・豪斯登堡",
  "cuisine": "起司蛋糕・甜點",
  "dishes": [
   "起司蛋糕",
   "包裝甜品"
  ],
  "reason": "豪斯登堡園內甜品店，Google 4.0★／38 則；想吃園區甜品時可順買。",
  "notes": "冷藏蛋糕只適合當晚食用；帶回台灣優先選有清楚保存標示的常溫包裝品。",
  "hours": "週二 10:00–20:00",
  "duration": "10–15 分",
  "lat": 33.0847703,
  "lng": 129.7876683,
  "coord_status": "google"
 },
 {
  "name": "ツル茶ん",
  "name_zh": "Tsuru 茶館（土耳其飯・什錦麵）",
  "name_ja": "ツル茶ん",
  "category": "餐飲",
  "city": "長崎",
  "area": "長崎市・思案橋",
  "cuisine": "洋食",
  "dishes": [
   "土耳其飯（トルコライス）",
   "長崎風珍珠奶昔（ミルクセーキ）"
  ],
  "reason": "1925 年創業、九州最古老的喫茶店。長崎名物「土耳其飯」（豬排＋咖哩飯＋義大利麵一盤）與吃得到的冰沙狀奶昔都是這裡的元祖。",
  "notes": "約 ¥1,200–1,800；思案橋一帶，離濱町商店街步行 5 分。",
  "price": "約 ¥1,200–1,800",
  "hours": "09:00–21:00",
  "duration": "1 小時",
  "lat": 32.743167,
  "lng": 129.880696,
  "coord_status": "nominatim",
  "tabelog": "3.63",
  "tabelog_area": "長崎市",
  "tabelog_rank": 16
 },
 {
  "name": "ニッキー・アースティン 長崎駅前店",
  "name_zh": "Nicky Austin 長崎站前店（土耳其飯）",
  "name_ja": "ニッキー・アースティン 長崎駅前店",
  "category": "餐飲",
  "city": "長崎",
  "area": "長崎市・長崎駅",
  "cuisine": "洋食",
  "tabelog": "3.47",
  "tabelog_area": "長崎駅前",
  "dishes": [
   "トルコライス",
   "洋食"
  ],
  "duration": "1–1.5 小時",
  "reason": "長崎名物「土耳其飯」的代表店之一（食べログ 3.47），長崎駅前分店。一盤裡有豬排＋咖哩飯＋義大利麵。",
  "notes": "⚠️ 土耳其飯含豬排，穆斯林旅客請避開。 距 Coruscant Hotel 長崎駅Ⅰ（已選定的那間）約 321m／步行約 4 分。座標是「長崎駅」街區概略位置（店家不在 OSM），導航請用 popup 的 Google Maps 連結。",
  "lat": 32.7531832,
  "lng": 129.8686562,
  "coord_status": "google",
  "area_center": "長崎駅前",
  "google_maps_uri": "https://maps.google.com/?cid=2325570491430466601&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgBIAA",
  "address": "長崎県長崎市尾上町１−６７ 長崎街道かもめ市場"
 },
 {
  "name": "バーガーショップ あいかわ",
  "name_zh": "漢堡店 Aikawa（あいかわ）",
  "name_ja": "バーガーショップ あいかわ",
  "category": "餐飲",
  "city": "長崎",
  "area": "佐世保市",
  "cuisine": "洋食",
  "tabelog": "3.56",
  "tabelog_area": "佐世保",
  "tabelog_rank": 11,
  "dishes": [
   "佐世保漢堡"
  ],
  "reason": "佐世保漢堡的另一家高分店，與 BigMan、ヒカリ 並列。",
  "area_center": "佐世保",
  "lat": 33.12685,
  "lng": 129.789695,
  "coord_status": "google"
 },
 {
  "name": "ビスヌ ココウォーク長崎店",
  "name_zh": "Bisnu 印度料理 Cocowalk 長崎店",
  "name_ja": "ビスヌ みらい長崎ココウォーク店",
  "category": "餐飲",
  "city": "長崎",
  "area": "長崎市・茂里町",
  "cuisine": "清真・南亞",
  "halal": "友善",
  "halal_cert": "ハラール対応（肉・調味料）",
  "dishes": [
   "印度咖哩",
   "ナン",
   "素食選項"
  ],
  "reason": "⭐ 長崎清真選項極少，這是其中最好找的一家——就在「みらい長崎ココウォーク」商場內，有素食選項。",
  "notes": "⚠️ 長崎市的清真餐廳屈指可數，且多為印度／土耳其料理；長崎名物（強棒麵、角煮饅頭）幾乎都含豬肉與豬骨湯，清真旅客要有心理準備。建議出發前用 Halal Gourmet Japan 再查一次。",
  "area_center": "長崎",
  "lat": 32.763986,
  "lng": 129.865011,
  "coord_status": "google"
 },
 {
  "name": "ミサロッソ",
  "name_zh": "Misa Rosso（佐世保漢堡）",
  "name_ja": "ミサロッソ",
  "category": "餐飲",
  "city": "長崎",
  "area": "佐世保市",
  "cuisine": "洋食",
  "tabelog": "3.72",
  "tabelog_area": "佐世保",
  "tabelog_rank": 1,
  "dishes": [
   "佐世保漢堡",
   "披薩"
  ],
  "reason": "佐世保第 1 名。佐世保是日本漢堡的發源地（美軍基地帶來的），這家是評分最高的一間。",
  "area_center": "佐世保",
  "lat": 33.181696,
  "lng": 129.714765,
  "coord_status": "nominatim"
 },
 {
  "name": "ミラン 大波止店",
  "name_zh": "Milan 印度料理 大波止店",
  "name_ja": "ミラン 大波止店",
  "category": "餐飲",
  "city": "長崎",
  "area": "長崎市・大波止",
  "cuisine": "清真・南亞",
  "halal": "友善",
  "halal_cert": "ハラール対応（肉・調味料）",
  "dishes": [
   "印度咖哩",
   "ナン"
  ],
  "reason": "大波止一帶的印度料理，就在軍艦島船碼頭附近——等船或下船後的清真選項。",
  "notes": "⚠️ 為「對應」而非認證，請自行向店家確認。",
  "area_center": "長崎",
  "lat": 32.74699,
  "lng": 129.872546,
  "coord_status": "google"
 },
 {
  "name": "下町の洋食 時代屋",
  "name_zh": "下町洋食 時代屋",
  "name_ja": "下町の洋食 時代屋",
  "category": "餐飲",
  "city": "長崎",
  "area": "佐世保市",
  "cuisine": "洋食",
  "tabelog": "3.59",
  "tabelog_area": "佐世保",
  "tabelog_rank": 8,
  "reason": "佐世保的老派洋食店，牛排與洋食。",
  "area_center": "佐世保",
  "lat": 33.164744,
  "lng": 129.835838,
  "coord_status": "google"
 },
 {
  "name": "中華 大八 駅前店",
  "name_ja": "中華 大八 駅前店",
  "category": "餐飲",
  "city": "長崎",
  "area": "長崎市・長崎站",
  "cuisine": "長崎中華",
  "tabelog": "3.65",
  "tabelog_area": "長崎市",
  "tabelog_rank": 13,
  "dishes": [
   "ちゃんぽん",
   "皿うどん"
  ],
  "reason": "長崎站前的強棒麵名店——你住 Coruscant（車站一帶），這家就在步行圈內。",
  "area_center": "長崎",
  "lat": 32.75249,
  "lng": 129.872902,
  "coord_status": "google"
 },
 {
  "name": "亜紗 本店",
  "name_ja": "亜紗 本店",
  "category": "餐飲",
  "city": "長崎",
  "area": "長崎市",
  "cuisine": "海鮮",
  "tabelog": "3.68",
  "tabelog_area": "長崎市",
  "tabelog_rank": 6,
  "reason": "長崎的居酒屋兼創作料理，海鮮評價高。",
  "notes": "⚠️ 建議訂位。",
  "area_center": "長崎",
  "lat": 32.750477,
  "lng": 129.876207,
  "coord_status": "google"
 },
 {
  "name": "佐世保バーガー BigMan 京町本店",
  "name_zh": "佐世保漢堡 BigMan 京町本店",
  "name_ja": "佐世保バーガー BigMan 京町本店",
  "category": "餐飲",
  "city": "長崎",
  "area": "佐世保市",
  "cuisine": "洋食",
  "tabelog": "3.66",
  "tabelog_area": "佐世保",
  "tabelog_rank": 4,
  "dishes": [
   "佐世保漢堡",
   "培根蛋漢堡"
  ],
  "reason": "佐世保漢堡最有名的一家，培根蛋漢堡是招牌——「佐世保バーガー」這個名號就是這類店打出來的。",
  "price": "約 ¥700–1,200",
  "area_center": "佐世保",
  "lat": 33.16972,
  "lng": 129.721739,
  "coord_status": "google"
 },
 {
  "name": "共楽園",
  "name_ja": "共楽園",
  "category": "餐飲",
  "city": "長崎",
  "area": "長崎市・新地",
  "cuisine": "長崎中華",
  "dishes": [
   "皿烏龍麵",
   "強棒麵",
   "春捲"
  ],
  "reason": "中華街裡當地人比觀光客多的一家，皿烏龍麵（炸細麵淋芡汁）的評價常被排在第一。",
  "notes": "約 ¥1,000–1,800；店面不大，用餐時段要等。",
  "price": "約 ¥1,000–1,800",
  "hours": "11:00–20:00",
  "duration": "1 小時",
  "coord_status": "google",
  "lat": 32.754869,
  "lng": 129.862229
 },
 {
  "name": "割烹 とし",
  "name_zh": "割烹 敏（とし）",
  "name_ja": "割烹とし",
  "category": "餐飲",
  "city": "長崎",
  "area": "長崎市・中町",
  "cuisine": "鄉土料理",
  "tabelog": "3.20",
  "tabelog_area": "長崎駅前",
  "dishes": [
   "卓袱料理（しっぽく）",
   "日替わり定食",
   "とりごうれん（長崎風炸雞）",
   "自製ポン酢「龍の涙」",
   "A5 長崎和牛・島原豬"
  ],
  "duration": "1–1.5 小時",
  "reason": "⭐ 用午餐價吃到長崎的<b>卓袱料理</b>：把和・華・蘭三種飲食文化揉在一起的長崎鄉土會席，一般料亭動輒上萬日圓，這家午餐只要 ¥1,000–1,999（長崎新聞形容為「吃得到料亭味的日替定食」）。距 Coruscant Hotel 長崎駅Ⅰ 只有 137m／步行 2 分，長崎駅前電停 178m。",
  "notes": "⚠️ <b>午餐只有週一・二・四・五</b>（11:30–13:30，L.O. 13:00）——週三・週六・假日只做晚餐，週日與假日全休。晚餐 18:00–22:00（L.O. 21:00）、價位跳到 ¥8,000–9,999。⚠️ 食べログ 3.20（21 則，樣本少）但 Google 4.1★（66 則），評價落差大；建議先訂位（095-825-4452 或 kappoutoshi.owst.jp）。⚠️ 人多會被帶到 2F 包廂，包廂另收 15% 服務費。💡 招牌是自製柚子系ポン酢「龍の涙」與長崎限定柑橘ゆうこう、長崎風炸雞「とりごうれん」、角煮、海鮮丼。",
  "price": "午 ¥1,000–1,999／晚 ¥8,000–9,999",
  "hours": "午 11:30–13:30（僅一・二・四・五，L.O.13:00）／晚 18:00–22:00（週日・假日休）",
  "lat": 32.7522837,
  "lng": 129.8737704,
  "coord_status": "google",
  "area_center": "長崎駅前"
 },
 {
  "name": "吉宗 本店",
  "name_ja": "吉宗 本店",
  "category": "餐飲",
  "city": "長崎",
  "area": "長崎市・浜町",
  "cuisine": "鄉土料理",
  "dishes": [
   "茶碗蒸（大碗）",
   "蒸壽司",
   "夫婦蒸"
  ],
  "reason": "1866 年創業，長崎名物大碗茶碗蒸，配蒸壽司的「夫婦蒸」是經典組合。",
  "notes": "約 ¥1,500–2,500；濱町商店街附近，木造町家建築。",
  "price": "約 ¥1,500–2,500",
  "hours": "11:00–21:00",
  "duration": "1 小時",
  "coord_status": "google",
  "lat": 32.7445064,
  "lng": 129.8787748,
  "google_maps_uri": "https://maps.google.com/?cid=10315780853087379114&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgBIAA",
  "address": "長崎県長崎市浜町８−９"
 },
 {
  "name": "四海樓",
  "name_ja": "四海樓",
  "category": "餐飲",
  "city": "長崎",
  "area": "長崎市",
  "cuisine": "長崎中華",
  "dishes": [
   "強棒麵（ちゃんぽん）",
   "皿烏龍麵"
  ],
  "reason": "強棒麵的發源店，1899 年創業；2F 有強棒麵博物館；5F 餐廳窗景看長崎港。",
  "notes": "約 ¥1,300 起；用餐時段排隊。就在大浦天主堂下方。",
  "price": "約 ¥1,300–2,500",
  "hours": "11:30–20:00",
  "duration": "1 小時",
  "coord_status": "nominatim",
  "lat": 32.73648,
  "lng": 129.869759
 },
 {
  "name": "坂本屋（五島町）",
  "name_ja": "坂本屋",
  "category": "餐飲",
  "city": "長崎",
  "area": "長崎市・五島町",
  "cuisine": "鄉土料理",
  "tabelog": "3.60",
  "tabelog_area": "長崎駅前",
  "dishes": [
   "卓袱料理",
   "長崎鄉土料理"
  ],
  "duration": "1–1.5 小時",
  "reason": "食べログ 3.60、旅館步行圈內分數最高的一家，做長崎鄉土（卓袱）料理的老舖。",
  "notes": "⚠️ 鄉土料理老舖多為預約制、價位較高，務必先訂位並確認地址（長崎有同名店家）。 距 Coruscant Hotel 長崎駅Ⅰ（已選定的那間）約 328m／步行約 4 分。座標是「五島町」街區概略位置（店家不在 OSM），導航請用 popup 的 Google Maps 連結。",
  "lat": 32.748121,
  "lng": 129.874367,
  "coord_status": "google",
  "area_center": "長崎駅前"
 },
 {
  "name": "大阪屋 浜町店",
  "name_ja": "大阪屋 浜町店",
  "category": "餐飲",
  "city": "長崎",
  "area": "長崎市・濱町",
  "cuisine": "燒肉",
  "tabelog": "3.85",
  "tabelog_area": "長崎市",
  "tabelog_rank": 1,
  "reason": "⭐ 長崎市第 1 名的燒肉（食べログ 3.85），「焼肉百名店」4 年連續入選——長崎市食べログ 3.4 以上的燒肉只有這一家。長崎和牛專門，自己烤；Google 4.5★／450 則。就在濱町商店街裡，燈會逛完走 2 分就到。",
  "notes": "⚠️ ①<b>務必先網路訂位</b>（osakaya29.com），燈會期間更要；②人均超過 ¥10,000；③菜單幾乎全是高級和牛、<b>不含白飯</b>，記得加點白飯與蔬菜，不然份量會覺得少；④17:00 開店。濱町 11-11 和田ビル 1F，觀光通電停步行 2 分。",
  "area_center": "長崎",
  "lat": 32.743551,
  "lng": 129.880504,
  "coord_status": "google",
  "dishes": [
   "シャトーブリアン（夏多布里昂）",
   "ハラミ",
   "牛タン",
   "長崎和牛盛り合わせ"
  ],
  "price": "人均 ¥10,000 以上",
  "hours": "17:00 起"
 },
 {
  "name": "大阪屋 長崎駅店",
  "name_ja": "大阪屋 長崎駅店",
  "category": "餐飲",
  "city": "長崎",
  "area": "長崎市・長崎駅",
  "cuisine": "牛料理・燒肉",
  "tabelog": "3.41",
  "tabelog_area": "長崎駅前",
  "dishes": [
   "和牛",
   "ホルモン"
  ],
  "duration": "1–1.5 小時",
  "reason": "食べログ 3.41 的牛料理・燒肉店，長崎駅店。想吃肉時最近的高分選擇。",
  "notes": "⚠️ 與濱町的「大阪屋 浜町店」（3.85）是同系列不同店，訂位注意分店。 距 Coruscant Hotel 長崎駅Ⅰ（已選定的那間）約 274m／步行約 3 分。座標是「長崎駅」街區概略位置（店家不在 OSM），導航請用 popup 的 Google Maps 連結。",
  "lat": 32.753257,
  "lng": 129.869112,
  "coord_status": "google",
  "area_center": "長崎駅前"
 },
 {
  "name": "岩崎本舖（角煮饅頭）",
  "name_ja": "岩崎本舗",
  "category": "餐飲",
  "city": "長崎",
  "area": "長崎市",
  "cuisine": "甜點・咖啡",
  "dishes": [
   "角煮饅頭",
   "豚角煮"
  ],
  "reason": "長崎名物角煮饅頭（東坡肉包）的代表店，中華街與各觀光點都有。",
  "notes": "一個約 ¥450；可買冷凍包帶回台灣。",
  "price": "約 ¥450／個",
  "duration": "15 分",
  "coord_status": "google",
  "lat": 32.742308,
  "lng": 129.875961
 },
 {
  "name": "康楽",
  "name_ja": "康楽",
  "category": "餐飲",
  "city": "長崎",
  "area": "長崎市",
  "cuisine": "長崎中華",
  "tabelog": "3.69",
  "tabelog_area": "長崎市",
  "tabelog_rank": 5,
  "dishes": [
   "ちゃんぽん",
   "皿うどん"
  ],
  "reason": "長崎強棒麵評分最高的一家（3.69，比四海樓與江山樓都高），當地人的口袋名單。",
  "notes": "⚠️ 店面小、營業時間短，賣完就關。",
  "area_center": "長崎",
  "lat": 32.742663,
  "lng": 129.879484,
  "coord_status": "google"
 },
 {
  "name": "思案橋ラーメン",
  "name_zh": "思案橋拉麵",
  "name_ja": "思案橋ラーメン",
  "category": "餐飲",
  "city": "長崎",
  "area": "長崎市・思案橋",
  "cuisine": "拉麵",
  "tabelog": "3.60",
  "tabelog_area": "長崎市",
  "tabelog_rank": 18,
  "dishes": [
   "ちゃんぽん",
   "おでん"
  ],
  "reason": "思案橋的深夜食堂，喝完一輪後的收尾。",
  "area_center": "長崎",
  "lat": 32.743125,
  "lng": 129.879104,
  "coord_status": "nominatim"
 },
 {
  "name": "桃若",
  "name_ja": "桃若",
  "category": "餐飲",
  "city": "長崎",
  "area": "長崎市",
  "cuisine": "鄉土料理",
  "tabelog": "3.71",
  "tabelog_area": "長崎市",
  "tabelog_rank": 4,
  "winter": true,
  "dishes": [
   "おでん"
  ],
  "reason": "關東煮專門店排到長崎第 4 名——2 月的長崎夜裡最適合。",
  "area_center": "長崎",
  "lat": 32.742657,
  "lng": 129.878801,
  "coord_status": "google"
 },
 {
  "name": "江山樓 中華街本店",
  "name_ja": "江山楼 中華街本店",
  "category": "餐飲",
  "city": "長崎",
  "area": "長崎市",
  "cuisine": "長崎中華",
  "dishes": [
   "特製強棒麵",
   "皿烏龍麵",
   "東坡肉"
  ],
  "reason": "中華街裡的老字號，特製強棒麵用料最豪華（魚翅、干貝）。",
  "notes": "約 ¥1,500–3,000；燈會期間非常擠。",
  "price": "約 ¥1,500–3,000",
  "hours": "11:00–20:00",
  "duration": "1 小時",
  "coord_status": "google",
  "lat": 32.741218,
  "lng": 129.875803,
  "tabelog": "3.67",
  "tabelog_area": "長崎市",
  "tabelog_rank": 10
 },
 {
  "name": "老李 台湾居酒屋 駅前店",
  "name_ja": "老李 台湾居酒屋 駅前店",
  "category": "餐飲",
  "city": "長崎",
  "area": "長崎市・長崎駅",
  "cuisine": "台灣料理・居酒屋",
  "tabelog": "3.31",
  "tabelog_area": "長崎駅前",
  "dishes": [
   "台湾料理",
   "餃子"
  ],
  "duration": "1–1.5 小時",
  "reason": "長崎駅前的台灣料理居酒屋（食べログ 3.31）。連續吃了幾天日式後想換口味時很實用。",
  "notes": "⚠️ 與中華街的「老李 中華街店」是不同店。 距 Coruscant Hotel 長崎駅Ⅰ（已選定的那間）約 390m／步行約 5 分。座標是「長崎駅」街區概略位置（店家不在 OSM），導航請用 popup 的 Google Maps 連結。",
  "lat": 32.750324,
  "lng": 129.872741,
  "coord_status": "google",
  "area_center": "長崎駅前"
 },
 {
  "name": "豪斯登堡 園內美食",
  "name_ja": "ハウステンボス 園内レストラン",
  "category": "餐飲",
  "city": "長崎",
  "area": "佐世保市",
  "cuisine": "洋食",
  "lat": 33.084782,
  "lng": 129.78627,
  "coord_status": "google",
  "dishes": [],
  "reason": "園內安排午餐與晚餐，可先找海鮮料理，點餐時確認湯底、配料和用油。",
  "notes": "午餐牡蠣為候選。午間先確認晚餐店是否 17:00 開、能否無豬，16:50 先候位。原則禁帶外食，飲食限制例外先問園方。園內選可確認無豬的餐點，19:30 決定是否立即離園搭 20:12 備案。",
  "price": "約 ¥1,500–3,000",
  "duration": "1 小時",
  "sources": [
   {
    "url": "https://www.huistenbosch.co.jp/rule/",
    "checked": "2026-12-18"
   },
   {
    "url": "https://www.huistenbosch.co.jp/event/tastekyushu/winter/",
    "checked": "2026-12-16"
   },
   {
    "url": "https://www.huistenbosch.co.jp/opentime/",
    "checked": "2026-12-19"
   },
   {
    "url": "https://www.huistenbosch.co.jp/gourmet/",
    "checked": "2026-12-19"
   }
  ],
  "verification": {
   "url": "https://www.huistenbosch.co.jp/opentime/",
   "checked": "2026-12-19",
   "schedule_scope": "分店",
   "visits": [
    {
     "date": "2/9",
     "time": "13:00",
     "announced": "2/9 園區 10:00–21:00，20:00 最後入園，21:30 前退園。",
     "usual": "各餐廳營業及末單各異",
     "pending": "店別、供應、末單與無豬"
    },
    {
     "date": "2/9",
     "time": "16:50",
     "announced": "2/9 園區 10:00–21:00，20:00 最後入園，21:30 前退園。",
     "usual": "各餐廳營業及末單各異",
     "pending": "午間確認 17:00 是否開店、末單與無豬"
    }
   ]
  },
  "hours": "2/9 園區 10:00–21:00，20:00 最後入園，21:30 前退園。個店時段與末單查不到，出發前自行確認。"
 },
 {
  "name": "長崎ぶたまん 桃太呂 長崎駅店",
  "name_zh": "長崎肉包 桃太呂 長崎站店",
  "name_ja": "長崎ぶたまん 桃太呂 長崎駅店",
  "category": "餐飲",
  "city": "長崎",
  "area": "長崎市・長崎駅",
  "cuisine": "肉包",
  "tabelog": "3.31",
  "tabelog_area": "長崎駅前",
  "dishes": [
   "長崎ぶたまん"
  ],
  "duration": "1–1.5 小時",
  "reason": "長崎名物「豚まん」老舖桃太呂的長崎駅店（食べログ 3.31）。一個一口大、便宜，適合當宵夜或早餐。",
  "notes": "⚠️ 只賣豚まん類，不是正餐；含豬肉。 距 Coruscant Hotel 長崎駅Ⅰ（已選定的那間）約 261m／步行約 3 分。座標是「長崎駅」街區概略位置（店家不在 OSM），導航請用 popup 的 Google Maps 連結。",
  "lat": 32.752977,
  "lng": 129.8691672,
  "coord_status": "google",
  "area_center": "長崎駅前",
  "google_maps_uri": "https://maps.google.com/?cid=5712240243836316291&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgBIAA",
  "address": "長崎県長崎市尾上町１−６７"
 },
 {
  "name": "雲龍亭 銅座店",
  "name_ja": "雲龍亭 銅座店",
  "category": "餐飲",
  "city": "長崎",
  "area": "長崎市・銅座",
  "cuisine": "長崎中華",
  "tabelog": "3.72",
  "tabelog_area": "長崎市",
  "tabelog_rank": 3,
  "dishes": [
   "一口餃子"
  ],
  "reason": "長崎名物「一口餃子」的代表店，第 3 名。銅座就在思案橋旁，宵夜時段最熱鬧。",
  "price": "約 ¥1,000",
  "area_center": "長崎",
  "lat": 32.742549,
  "lng": 129.8777119,
  "coord_status": "google",
  "google_maps_uri": "https://maps.google.com/?cid=11241182924587756239&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgBIAA",
  "address": "長崎県長崎市銅座町１３−１０"
 },
 {
  "name": "香蘭",
  "name_ja": "香蘭 佐世保",
  "category": "餐飲",
  "city": "長崎",
  "area": "佐世保市",
  "cuisine": "長崎中華",
  "tabelog": "3.65",
  "tabelog_area": "佐世保",
  "tabelog_rank": 5,
  "dishes": [
   "ちゃんぽん"
  ],
  "reason": "佐世保的強棒麵名店——長崎縣內強棒麵不是只有長崎市，佐世保這家分數也很高。",
  "area_center": "佐世保",
  "lat": 33.16349,
  "lng": 129.72658,
  "coord_status": "google"
 },
 {
  "name": "魚店亜紗（大黑町）",
  "name_ja": "魚店亜紗",
  "category": "餐飲",
  "city": "長崎",
  "area": "長崎市・大黒町",
  "cuisine": "海鮮・居酒屋",
  "tabelog": "3.56",
  "tabelog_area": "長崎駅前",
  "dishes": [
   "刺身盛合",
   "長崎的地魚料理"
  ],
  "duration": "1–1.5 小時",
  "reason": "長崎駅一帶評價最高的海鮮居酒屋（食べログ 3.56）。亜紗系列以魚料理見長，離旅館只 400m。",
  "notes": "⚠️ 居酒屋型態，晚餐建議訂位。 距 Coruscant Hotel 長崎駅Ⅰ（已選定的那間）約 25m／步行約 1 分。座標是「大黒町」街區概略位置（店家不在 OSM），導航請用 popup 的 Google Maps 連結。",
  "lat": 32.7517041,
  "lng": 129.8725897,
  "coord_status": "google",
  "area_center": "長崎駅前",
  "google_maps_uri": "https://maps.google.com/?cid=5497377980254618956&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgBIAA",
  "address": "長崎県長崎市大黒町１０−２ フィールド大黒町ビル １Ｆ"
 },
 {
  "name": "鮨 重兵衛",
  "name_ja": "鮨 重兵衛",
  "category": "餐飲",
  "city": "長崎",
  "area": "佐世保市",
  "cuisine": "壽司",
  "tabelog": "3.69",
  "tabelog_area": "佐世保",
  "tabelog_rank": 3,
  "reason": "佐世保評分最高的壽司店。",
  "notes": "⚠️ 需訂位。",
  "area_center": "佐世保",
  "lat": 33.173689,
  "lng": 129.71961,
  "coord_status": "google"
 },
 {
  "name": "ゆふいん七色の風",
  "name_zh": "由布院 七色之風",
  "name_ja": "ゆふいん七色の風",
  "category": "住宿",
  "city": "大分",
  "area": "由布市",
  "winter": true,
  "activities": [
   "全客室附露天風呂",
   "正對由布岳的景觀",
   "一泊二食・豐後牛"
  ],
  "reason": "⭐ 由布院首選，最符合你「房間可以泡溫泉」的條件。全部客室都附露天風呂，而且正對由布岳——由布院是山中盆地，看不到海，這裡的「由布岳雪冠＋房內露天」就是它的等價風景。價位帶約 ¥20,000–30,000／人（一泊二食），落在你的預算內。",
  "notes": "房價與房型依旅館公告。",
  "price": "約 ¥20,000–30,000／人・晚（一泊二食）",
  "duration": "備選",
  "coord_status": "nominatim",
  "lat": 33.26008,
  "lng": 131.378393
 },
 {
  "name": "亀の井別荘",
  "name_zh": "龜之井別莊",
  "name_ja": "亀の井別荘",
  "category": "住宿",
  "city": "大分",
  "area": "由布市",
  "tabelog": "3.93",
  "tabelog_area": "湯布院",
  "tabelog_rank": 1,
  "winter": true,
  "activities": [
   "由布院御三家",
   "湯の岳庵・天井棧敷"
  ],
  "reason": "湯布院食べログ第 1 名（3.93，以料理旅館身分）。由布院御三家之一，也是「由布院式旅館」的開創者。",
  "notes": "⚠️ 不住也能去——館內的「湯の岳庵」（3.74）與「茶房 天井棧敷」（3.66）對外開放。",
  "area_center": "湯布院",
  "lat": 33.265743,
  "lng": 131.367421,
  "coord_status": "google"
 },
 {
  "name": "山莊無量塔",
  "name_ja": "山荘無量塔",
  "category": "住宿",
  "city": "大分",
  "area": "由布市",
  "winter": true,
  "activities": [
   "古民家移築的獨棟客室",
   "全室附風呂",
   "Theomurata 巧克力・アルテジオ美術館"
  ],
  "reason": "由布院御三家之一，也是日本最有名的旅館之一。古民家移築的獨棟客室、極高的私密性。⚠️ 價位約 ¥60,000 以上／人（一泊二食），遠超 ¥20,000——如果預算是台幣 2 萬（約 ¥95,000），這家與 亀の井別荘、玉の湯、束ノ間 屬於同一級距。",
  "notes": "⚠️ 需極早訂（半年以上），房價需自行查。同集團經營 B-speak 與空想之森アルテジオ。",
  "price": "約 ¥60,000 以上／人・晚（一泊二食）",
  "duration": "若預算是台幣 2 萬等級",
  "lat": 33.275779,
  "lng": 131.369751,
  "coord_status": "nominatim",
  "tabelog": "3.89",
  "tabelog_area": "湯布院",
  "tabelog_rank": 2
 },
 {
  "name": "柚富の郷 彩岳館",
  "name_zh": "柚富之鄉 彩岳館",
  "name_ja": "柚富の郷 彩岳館",
  "category": "住宿",
  "city": "大分",
  "area": "由布市",
  "winter": true,
  "activities": [
   "由布岳正面的展望露天風呂",
   "部分客室附露天風呂",
   "一泊二食"
  ],
  "reason": "由布院 CP 值最常被提到的一家。大浴場的展望露天風呂正對由布岳，視野是全由布院前段班；價位約 ¥20,000–30,000／人。",
  "notes": "⚠️ 不是全部房型都有客室露天風呂——訂房時務必選「露天風呂付き」的房型，否則只有大浴場。位置在金鱗湖以東的山手，旅館有接送。",
  "price": "約 ¥20,000–30,000／人・晚（一泊二食）",
  "duration": "由布院的替代選擇",
  "coord_status": "google",
  "lat": 33.254775,
  "lng": 131.364113,
  "tabelog": "3.55",
  "tabelog_area": "湯布院",
  "tabelog_rank": 18
 },
 {
  "name": "由布の彩 YADOYA おおはし",
  "name_zh": "由布之彩 YADOYA 大橋",
  "name_ja": "由布の彩 YADOYA おおはし",
  "category": "住宿",
  "city": "大分",
  "area": "由布市",
  "winter": true,
  "activities": [
   "客室附露天風呂",
   "由布院站步行圈",
   "貸切風呂"
  ],
  "reason": "離由布院站較近、走得到湯之坪街道的一家，客室露天房型齊，適合不想每次進出都靠接送的人。",
  "notes": "⚠️ 同樣要指定「露天風呂付き」房型；房價需自行查。",
  "price": "約 ¥20,000–30,000／人・晚（一泊二食）",
  "duration": "由布院的替代選擇",
  "coord_status": "google",
  "lat": 33.260621,
  "lng": 131.34188
 },
 {
  "name": "草庵秋櫻",
  "name_ja": "草庵秋桜",
  "category": "住宿",
  "city": "大分",
  "area": "由布市",
  "winter": true,
  "activities": [
   "和室與離れ客室",
   "客室露天／半露天風呂",
   "懷石料理"
  ],
  "reason": "由布院中上級的老牌旅館，料理評價高，客室露天／半露天房型多。價位比七色の風高一階（約 ¥25,000–35,000／人），若想再往上升一級可以看這家。",
  "notes": "⚠️ 需確認房型是否含客室露天；房價需自行查。",
  "price": "約 ¥25,000–35,000／人・晚（一泊二食）",
  "duration": "預算再往上一階時",
  "coord_status": "google",
  "lat": 33.266681,
  "lng": 131.366257
 },
 {
  "name": "Grand Hyatt Fukuoka",
  "name_ja": "グランド ハイアット 福岡",
  "category": "住宿",
  "city": "福岡",
  "area": "博多區・住吉",
  "activities": [
   "博多運河城直結",
   "室內泳池與健身房",
   "博多站步行約 10 分"
  ],
  "reason": "⭐ 購物最方便的選擇。與博多運河城（キャナルシティ）直接連通，出房門就是商場與拉麵競技場；走到中洲屋台、川端商店街都在 10 分內。",
  "notes": "⚠️ 價位比商務飯店高一階；博多站要走約 10 分或搭一站地鐵，帶大行李時略不便。",
  "duration": "購物優先時的替代",
  "coord_status": "nominatim",
  "lat": 33.589846,
  "lng": 130.410386
 },
 {
  "name": "THE BLOSSOM HAKATA Premier",
  "name_ja": "THE BLOSSOM HAKATA Premier",
  "category": "住宿",
  "city": "福岡",
  "area": "博多區・博多站",
  "activities": [
   "博多站筑紫口步行約 4 分",
   "男女分開的大浴場",
   "JR 九州直營"
  ],
  "reason": "（備選）JR 九州自己開的飯店，博多站步行 4 分、有大浴場（泡完一天的車程很舒服），房間也比同價位的商務飯店大。地鐵 5 分到機場，回程日最省事。",
  "notes": "房價與房型依旅館公告。",
  "duration": "備選",
  "lat": 33.590247,
  "lng": 130.414007,
  "coord_status": "nominatim"
 },
 {
  "name": "ソラリア西鉄ホテル福岡",
  "name_zh": "Solaria 西鐵飯店 福岡",
  "name_ja": "ソラリア西鉄ホテル福岡",
  "category": "住宿",
  "city": "福岡",
  "area": "中央區・天神",
  "activities": [
   "西鐵福岡（天神）站直結",
   "天神百貨圈中心",
   "太宰府與柳川的西鐵起點"
  ],
  "reason": "⭐ 天神商圈最方便。與西鐵福岡（天神）站直結——而你的太宰府（2/7）與柳川（2/11）都是搭西鐵，住這裡早上直接下樓上車；岩田屋、三越、PARCO、大丸全在步行 5 分內。",
  "notes": "⚠️ 缺點是離博多站與機場遠一階（地鐵 5 分＋轉乘），JR 特急要先到博多站。若你把購物看得比 JR 方便更重，這是最佳解。",
  "duration": "天神派的首選",
  "coord_status": "nominatim",
  "lat": 33.589255,
  "lng": 130.399422
 },
 {
  "name": "ホテル日航福岡",
  "name_zh": "日航飯店 福岡",
  "name_ja": "ホテル日航福岡",
  "category": "住宿",
  "city": "福岡",
  "area": "博多區・博多站",
  "activities": [
   "博多站博多口步行約 3 分",
   "老牌全服務型飯店",
   "房間坪數大"
  ],
  "reason": "博多站正對面的老牌大飯店，房間比商務飯店寬敞、服務穩定，適合想住舒服一點但不到 Hyatt 價位的人。",
  "notes": "⚠️ 建築較舊（近年有整修部分樓層），訂房時注意選整修過的房型。",
  "duration": "博多站派的替代",
  "lat": 33.591509,
  "lng": 130.417192,
  "coord_status": "nominatim"
 },
 {
  "name": "リッチモンドホテル福岡天神",
  "name_zh": "Richmond 飯店 福岡天神",
  "name_ja": "リッチモンドホテル福岡天神",
  "category": "住宿",
  "city": "福岡",
  "area": "中央區・天神",
  "activities": [
   "天神商圈步行圈",
   "日本商務飯店滿意度常年前段",
   "中洲步行約 10 分"
  ],
  "reason": "天神一帶的高評價平價選擇，房間乾淨、床好睡，價格通常明顯低於 Solaria。想省住宿預算把錢放到旅館與吃的，選這個。",
  "notes": "⚠️ 無大浴場、房間偏小。",
  "duration": "預算型選擇",
  "lat": 33.589323,
  "lng": 130.396575,
  "coord_status": "google"
 },
 {
  "name": "Coruscant Hotel 長崎駅Ⅰ",
  "name_ja": "コルサントホテル 長崎駅Ⅰ",
  "category": "住宿",
  "city": "長崎",
  "area": "長崎市・大黒町",
  "lat": 32.752201,
  "lng": 129.872314,
  "coord_status": "manual",
  "activities": [
   "JR 長崎駅 徒步約 6 分（三館最近）",
   "車站前商業街區、便利商店最多",
   "公寓式客室（廚房・洗衣機）"
  ],
  "reason": "（備選）三館中<b>離 JR 長崎駅最近（徒步 6 分）</b>，大黒町是車站正前方街區，便利商店與餐廳最多。公寓式客室有廚房與洗衣機。長崎整段未排入行程，此條目僅作為日後加入長崎時的參考。",
  "notes": "⚠️ 三館其實彼此只差 55–160 公尺（實測座標），官方標的 6／8／9 分主要是繞路差異而非距離差異，所以選哪館的實際落差比帳面小。<br>⚠️ <b>共同的代價</b>：三館都在車站一帶、不在燈會會場旁——每晚看完燈（22:00）要搭電車回來（長崎駅前電停，末班約 23:00）。若想「看完燈直接走回房間」，要改住濱町的 Forza／JAL City。",
  "duration": "備選",
  "address": "長崎県長崎市大黒町7番15号",
  "winter": true
 },
 {
  "name": "Coruscant Hotel 長崎駅Ⅱ",
  "name_ja": "コルサントホテル 長崎駅Ⅱ",
  "category": "住宿",
  "city": "長崎",
  "area": "長崎市・大黒町",
  "lat": 32.753094,
  "lng": 129.872681,
  "coord_status": "manual",
  "activities": [
   "長崎駅 徒步約 8 分",
   "公寓式客室"
  ],
  "reason": "與 Ⅰ 同一街區，官方標示徒步 8 分，是三館中最遠的一館。",
  "notes": "⚠️ 位置上沒有勝過另兩館之處。",
  "duration": "備選",
  "address": "長崎県長崎市大黒町5番10号"
 },
 {
  "name": "Coruscant Hotel 長崎駅Ⅲ",
  "name_ja": "コルサントホテル 長崎駅Ⅲ",
  "category": "住宿",
  "city": "長崎",
  "area": "長崎市・筑後町",
  "winter": true,
  "lat": 32.753513,
  "lng": 129.873001,
  "coord_status": "manual",
  "activities": [
   "長崎駅前電停 徒步約 5 分",
   "縣營巴士總站 徒步約 3 分",
   "公寓式客室（廚房・洗衣機）"
  ],
  "reason": "（備選）到路面電車「長崎駅前」電停徒步 5 分、縣營巴士總站徒步 3 分（上稻佐山的接駁在這裡發車），是三館中電車動線最好的一館，也是最新的（2020 年 7 月開業）。若更在意每天搭電車的便利勝過拖行李，選這館優於 Ⅰ 館。",
  "notes": "⚠️ 離 JR 長崎駅東口約 9 分，抵達與出發要拖行李走這段。",
  "duration": "備選",
  "address": "長崎県長崎市筑後町1番1号"
 },
 {
  "name": "ダイワロイネットホテル長崎",
  "name_zh": "大和 Roynet 飯店 長崎",
  "name_ja": "ダイワロイネットホテル長崎",
  "category": "住宿",
  "city": "長崎",
  "area": "長崎市・濱町",
  "winter": true,
  "activities": [
   "濱町商店街旁",
   "房間坪數比同級大",
   "燈會會場步行圈"
  ],
  "reason": "與 Forza 同一區、同樣走路到燈會與商店街，房間普遍比一般商務飯店大一些。兩家二選一，看哪家先有房。",
  "notes": "⚠️ 同上，燈會期間要極早訂。",
  "duration": "長崎的替代選擇",
  "coord_status": "google",
  "lat": 32.757479,
  "lng": 129.868415
 },
 {
  "name": "ホテルJALシティ長崎",
  "name_zh": "JAL City 飯店 長崎",
  "name_ja": "ホテルJALシティ長崎",
  "category": "住宿",
  "city": "長崎",
  "area": "長崎市・思案橋",
  "winter": true,
  "activities": [
   "思案橋・濱町步行圈",
   "長崎最熱鬧的飲食街旁",
   "燈會會場步行約 10 分"
  ],
  "reason": "位在思案橋——長崎最密集的居酒屋與飲食街，晚上想再喝一杯或吃宵夜最方便；到燈會與商店街同樣是走路距離。",
  "notes": "⚠️ 飲食街旁邊，週末夜間可能較吵，怕吵的選高樓層。",
  "duration": "想吃喝方便時的選擇",
  "lat": 32.74158,
  "lng": 129.87588,
  "coord_status": "nominatim"
 },
 {
  "name": "ホテルフォルツァ長崎",
  "name_zh": "Forza 飯店 長崎",
  "name_ja": "ホテルフォルツァ長崎",
  "category": "住宿",
  "city": "長崎",
  "area": "長崎市・濱町",
  "winter": true,
  "activities": [
   "濱町商店街／觀光通步行圈",
   "燈會主會場步行約 8 分",
   "路面電車觀光通站旁"
  ],
  "reason": "（備選，燈會走路距離最近）就在濱町拱廊商店街旁，購物、吃飯、燈會三件事都用走路解決",
  "notes": "房價與房型依旅館公告。",
  "duration": "備選",
  "lat": 32.743896,
  "lng": 129.877897,
  "coord_status": "nominatim"
 },
 {
  "name": "長崎萬豪酒店",
  "name_ja": "長崎マリオットホテル",
  "category": "住宿",
  "city": "長崎",
  "area": "長崎市・長崎站",
  "activities": [
   "2023 開業，長崎最新最高級",
   "AMU PLAZA 長崎直結",
   "高樓層看長崎港與稻佐山"
  ],
  "reason": "⭐ 品質最高的選擇。2023 年開業，就在長崎站上方、與 AMU PLAZA 直結，購物與轉車都在同一棟，房間與夜景水準是長崎最好的。",
  "notes": "⚠️ 唯一缺點：離燈會主會場（湊公園／中華街）要搭路面電車約 10 分——夜間看燈會回程要注意電車時間（約 23:00 收班）。若你更在意飯店品質與車站購物，選這家；更在意燈會走路距離，選 Forza。",
  "duration": "品質優先時的首選",
  "coord_status": "google",
  "lat": 32.751931,
  "lng": 129.869474
 },
 {
  "name": "武雄溫泉站",
  "name_ja": "武雄温泉駅",
  "category": "交通",
  "city": "佐賀",
  "area": "武雄市",
  "activities": [
   "西九州新幹線與接力かもめ 對面換車",
   "武雄溫泉樓門"
  ],
  "reason": "博多往長崎必經的換車站，同一月台對面換車只要 3 分鐘。",
  "notes": "若想停留，站前有國家重要文化財「武雄溫泉樓門」與百年公共浴場，步行約 10 分。",
  "duration": "換車 3 分",
  "coord_status": "overpass",
  "lat": 33.196407,
  "lng": 130.022979
 },
 {
  "name": "京都站（跨區參考）",
  "name_ja": "京都駅",
  "category": "交通",
  "city": "其他",
  "area": "京都府京都市",
  "reason": "新幹線 2.5–2.9 小時，技術上在你的 3 小時圈內，所以列在備選地圖上作為距離參考。",
  "notes": "⚠️ 明確不建議：會吃掉整趟節奏且完全離開九州，也不在 JR 九州 Pass 範圍。",
  "lat": 34.98535,
  "lng": 135.758766,
  "coord_status": "nominatim"
 },
 {
  "name": "大阪站（跨區參考）",
  "name_ja": "大阪駅",
  "category": "交通",
  "city": "其他",
  "area": "大阪府大阪市",
  "reason": "新幹線約 2.5 小時，同樣在 3 小時圈內，列出來當距離參考。",
  "notes": "⚠️ 明確不建議：離開九州太遠，不在 JR 九州 Pass 範圍。",
  "lat": 34.702509,
  "lng": 135.496177,
  "coord_status": "nominatim"
 },
 {
  "name": "廣島站",
  "name_ja": "広島駅",
  "category": "交通",
  "city": "其他",
  "area": "廣島市",
  "activities": [
   "山陽新幹線（博多 1 小時 5 分）",
   "往宮島的 JR 山陽線"
  ],
  "reason": "博多搭のぞみ只要 1 小時 5 分，是「跨出九州」裡最快的大城市。",
  "notes": "⚠️ 山陽新幹線屬 JR 西日本，JR 九州 Pass 不含；單程指定席約 ¥9,540，往返約 ¥19,000。",
  "duration": "轉乘 15 分",
  "coord_status": "nominatim",
  "lat": 34.397826,
  "lng": 132.475577
 },
 {
  "name": "小倉站",
  "name_ja": "小倉駅",
  "category": "交通",
  "city": "北九州",
  "area": "北九州市",
  "activities": [
   "山陽新幹線停靠",
   "往門司港與下關的轉乘點",
   "單軌電車"
  ],
  "reason": "博多搭新幹線只要 17 分；往門司港（15 分）與下關（約 13 分）都從這裡轉普通車。",
  "notes": "下關屬 JR 西日本區間，但 JR 九州 Pass 全九州版包含博多—下關；購買前再確認一次。",
  "duration": "轉乘 10–15 分",
  "coord_status": "nominatim",
  "lat": 33.88676,
  "lng": 130.882184
 },
 {
  "name": "日田站",
  "name_ja": "日田駅",
  "category": "交通",
  "city": "大分",
  "area": "日田市",
  "reason": "由布院搭 JR 久大本線約 1 小時，是由布院當日往返最順的老街目的地。",
  "notes": "⚠️ 久大本線班次少（約 1–2 小時一班），去之前一定要先查回程時刻。",
  "duration": "轉乘 10 分",
  "lat": 33.317109,
  "lng": 130.938717,
  "coord_status": "manual"
 },
 {
  "name": "由布院站",
  "name_ja": "由布院駅",
  "category": "交通",
  "city": "大分",
  "area": "由布市",
  "coord_status": "google",
  "activities": [
   "ゆふいんの森 終點",
   "站內足湯",
   "磯崎新設計的木造站舍"
  ],
  "reason": "觀光列車「ゆふいんの森」的終點，站內就有足湯；由布院所有步行動線都從這裡開始，而且全程平路。",
  "notes": "ゆふいんの森 為全車指定席，乘車日 1 個月前 10:00（JST）開賣，是九州最難訂的觀光列車之一。",
  "duration": "轉乘 10 分",
  "lat": 33.26267,
  "lng": 131.355101
 },
 {
  "name": "熊本站",
  "name_ja": "熊本駅",
  "category": "交通",
  "city": "熊本",
  "area": "熊本市",
  "activities": [
   "九州新幹線（博多 35 分）",
   "市電轉乘"
  ],
  "reason": "博多搭新幹線只要 35 分，是最省時的日歸選項。",
  "notes": "熊本城要從熊本站搭市電約 15 分到「熊本城・市役所前」。",
  "duration": "轉乘 15 分",
  "coord_status": "nominatim",
  "lat": 32.790412,
  "lng": 130.688622
 },
 {
  "name": "博多埠頭",
  "name_ja": "博多ふ頭（ベイサイドプレイス博多）",
  "category": "交通",
  "city": "福岡",
  "area": "福岡市博多區・築港本町",
  "activities": [
   "市營渡輪往海之中道／志賀島",
   "ベイサイドプレイス博多 魚市與大水槽"
  ],
  "reason": "福岡市營渡輪的起點。2/8 風浪大時改搭鐵路到海之中道。",
  "notes": "⚠️ 渡輪班次少、冬季海況不佳會停航；備案為 JR 香椎線。等船時可逛ベイサイドプレイス博多。",
  "duration": "候船 20 分",
  "coord_status": "nominatim",
  "lat": 33.6040735,
  "lng": 130.398747
 },
 {
  "name": "博多巴士總站",
  "name_ja": "博多バスターミナル",
  "category": "交通",
  "city": "福岡",
  "area": "博多區・博多站",
  "lat": 33.591484,
  "lng": 130.41982,
  "coord_status": "google",
  "activities": [
   "3F＝高速巴士乘車處",
   "博多站步行 2 分"
  ],
  "reason": "博多站旁的巴士轉乘設施。",
  "notes": "⚠️ <b>高速巴士在 3 樓</b>，第一次去很容易在 1 樓繞（多位旅客的評論都提到這點）——預留 20 分找乘車處。搭車前查當日月台。",
  "duration": "報到 20 分"
 },
 {
  "name": "博多站",
  "name_ja": "博多駅",
  "category": "交通",
  "city": "福岡",
  "area": "博多區",
  "activities": [
   "JR九州特急與新幹線起點",
   "地鐵空港線 5 分到機場",
   "阪急百貨・AMU PLAZA"
  ],
  "reason": "全趟交通樞紐；地鐵空港線直達機場只要 5 分鐘，是福岡最大的地理優勢。",
  "notes": "JR Pass 兌換與指定席劃位在 1F 綠色窗口（みどりの窓口），早上 8–10 點最擠。",
  "duration": "轉乘 10–20 分",
  "coord_status": "nominatim",
  "lat": 33.590041,
  "lng": 130.419903
 },
 {
  "name": "新宮港",
  "name_ja": "新宮港（町営渡船待合所）",
  "category": "交通",
  "city": "福岡",
  "area": "新宮町・湊",
  "activities": [
   "町營渡船往相島",
   "候船與購票"
  ],
  "reason": "相島渡船的新宮側港口；現行冬季主方案 09:20 去、13:50 自相島回。",
  "notes": "平日第 1 線 福工大前 08:42 → 渡船場 08:53，回第 2 線 渡船場 14:25 → 福工大前 14:36。出發前重查班表與海況。新宮町即時頁若受限，向船方確認。往返未明就不上島，改去海之中道。",
  "duration": "候船 30 分",
  "coord_status": "osm",
  "lat": 33.7178509,
  "lng": 130.4238292,
  "sources": [
   {
    "url": "https://www.town.shingu.fukuoka.jp/material/files/group/7/daihei2.pdf",
    "checked": "2026-12-18"
   },
   {
    "url": "https://www.town.shingu.fukuoka.jp/material/files/group/7/daihei1.pdf",
    "checked": "2026-12-18"
   },
   {
    "url": "https://www.town.shingu.fukuoka.jp/kurashi/doro_kotsuu/2/2/3257.html",
    "checked": "2026-12-19"
   },
   {
    "url": "https://www.town.shingu.fukuoka.jp/kurashi/doro_kotsuu/2/2/9135.html",
    "checked": "2026-12-19"
   }
  ]
 },
 {
  "name": "福岡機場 禮拜室",
  "name_ja": "福岡空港 礼拝スペース",
  "category": "交通",
  "city": "福岡",
  "area": "博多區",
  "halal": "礼拝所",
  "reason": "福岡機場設有禮拜空間——2/1 抵達與 2/12 回程都會經過。",
  "notes": "⚠️ 實際位置與開放時間請在航廈服務台確認。",
  "area_center": "博多",
  "lat": 33.585206,
  "lng": 130.44448,
  "coord_status": "nominatim"
 },
 {
  "name": "福岡機場國際線航廈",
  "name_ja": "福岡空港国際線ターミナル",
  "category": "交通",
  "city": "福岡",
  "area": "博多區",
  "activities": [
   "入境約40分",
   "免費接駁車至國內線轉地鐵"
  ],
  "reason": "國際線沒有地鐵站，往國內線需轉接駁車。",
  "notes": "2/1 向龜之井巴士確認四件行李收載。2/12 優先返機場，直接到國際線，不繞國內線。先帶免稅品及護照辦理海關確認，再託運。",
  "duration": "入境約 40–60 分",
  "coord_status": "google",
  "lat": 33.583849,
  "lng": 130.444176,
  "sources": [
   {
    "url": "https://kamenoibus.com/highway/",
    "checked": "2026-12-18"
   },
   {
    "url": "https://www.fukuoka-airport.jp/shops/hiyoko.html",
    "checked": "2026-12-18"
   }
  ]
 },
 {
  "name": "筑前前原站",
  "name_ja": "筑前前原駅",
  "category": "交通",
  "city": "福岡",
  "area": "糸島市",
  "reason": "糸島的鐵路門戶，往岐志漁港與糸島半島各點都從這裡轉計程車或公車。",
  "notes": "博多搭筑肥線（部分班次姪濱轉車）約 40–50 分。",
  "duration": "轉乘 10 分",
  "coord_status": "nominatim",
  "lat": 33.55714,
  "lng": 130.199293
 },
 {
  "name": "豪斯登堡站",
  "name_ja": "ハウステンボス駅",
  "category": "交通",
  "city": "長崎",
  "area": "佐世保市",
  "lat": 33.091781,
  "lng": 129.796504,
  "coord_status": "google",
  "activities": [
   "特急ハウステンボス 終點",
   "步行過橋約 5 分到入園口"
  ],
  "reason": "JR 特急ハウステンボス終點，出站過橋步行至入園口。",
  "notes": "19:30 決定是否立即離園搭 20:12 備案。正常搭 21:25，早岐及江北轉車分別 26、10 分鐘，23:41 抵博多。",
  "duration": "轉乘 10 分",
  "sources": [
   {
    "url": "https://www.jrkyushu-timetable.jp/sp/2612/0001/00011301.html?d=20261216&t=2854800",
    "checked": "2026-12-16"
   },
   {
    "url": "https://www.jrkyushu-timetable.jp/jr-k_time/2612/0022/00225001.html?c=28547&d=16&ym=202612",
    "checked": "2026-12-16"
   },
   {
    "url": "https://www.jrkyushu-timetable.jp/jr-k_time/2612/0023/00239801.html?c=28423&d=16&ym=202612",
    "checked": "2026-12-16"
   },
   {
    "url": "https://www.jrkyushu-timetable.jp/sp/2612/0009/00091201.html?d=20261216&t=2854800",
    "checked": "2026-12-16"
   },
   {
    "url": "https://www.jrkyushu-timetable.jp/jr-k_time/2612/0023/00239701.html?c=28547&d=16&ym=202612",
    "checked": "2026-12-16"
   }
  ]
 },
 {
  "name": "長崎港 常盤碼頭",
  "name_ja": "常盤ターミナル",
  "category": "交通",
  "city": "長崎",
  "area": "長崎市",
  "reason": "軍艦島登島船的主要出發碼頭之一（依業者而異）。",
  "notes": "報到需提前 30 分；當日海況公告會在此發布。⚠️ 常盤ターミナル是「軍艦島コンシェルジュ」的出港地——若改訂其他業者，碼頭不同（元船棧橋／長崎港ターミナル／旭町棧橋），路面電車下車站也不同，訂完票要回來對一次。",
  "duration": "報到 30 分",
  "coord_status": "approx",
  "lat": 32.7371,
  "lng": 129.8695
 },
 {
  "name": "長崎站",
  "name_ja": "長崎駅",
  "category": "交通",
  "city": "長崎",
  "area": "長崎市",
  "activities": [
   "西九州新幹線終點",
   "路面電車轉乘",
   "AMU PLAZA 長崎"
  ],
  "reason": "2022 年新站啟用，西九州新幹線終點；市內移動主要靠站前的路面電車。",
  "notes": "博多來需在武雄溫泉對面月台換車（接力かもめ→かもめ），全程約 1 小時 20 分。",
  "duration": "轉乘 10 分",
  "coord_status": "google",
  "lat": 32.752303,
  "lng": 129.868948
 },
 {
  "name": "鹿兒島中央站",
  "name_ja": "鹿児島中央駅",
  "category": "交通",
  "city": "鹿兒島",
  "area": "鹿兒島市",
  "activities": [
   "九州新幹線みずほ（博多 1 小時 20 分）",
   "往指宿的觀光列車"
  ],
  "reason": "博多搭みずほ最快 1 小時 20 分；南九州的門戶。",
  "notes": "⚠️ JR 九州 Pass 北部九州版不含鹿兒島，需全九州版。",
  "duration": "轉乘 15 分",
  "coord_status": "nominatim",
  "lat": 31.583713,
  "lng": 130.541791
 }
];

// 日文新字體 → 繁體：搜尋正規化用
const J2T = {"満": "滿", "温": "溫", "図": "圖", "広": "廣", "桜": "櫻", "浜": "濱", "県": "縣", "楼": "樓", "蔵": "藏", "豊": "豐", "鉄": "鐵", "関": "關", "雑": "雜", "静": "靜", "亀": "龜", "竜": "龍", "塩": "鹽", "沢": "澤", "変": "變", "駅": "驛", "円": "圓", "学": "學", "会": "會", "気": "氣", "帰": "歸", "国": "國", "黒": "黑", "参": "參", "実": "實", "写": "寫", "寿": "壽", "従": "從", "焼": "燒", "乗": "乘", "数": "數", "声": "聲", "対": "對", "単": "單", "断": "斷", "点": "點", "転": "轉", "伝": "傳", "灯": "燈", "当": "當", "独": "獨", "読": "讀", "発": "發", "麦": "麥", "宝": "寶", "万": "萬", "麺": "麵", "薬": "藥", "様": "樣", "来": "來", "覧": "覽", "歴": "歷", "湾": "灣", "区": "區", "経": "經", "継": "繼", "芸": "藝", "号": "號", "済": "濟", "斉": "齊", "児": "兒", "辞": "辭", "収": "收", "渋": "澀", "浅": "淺", "双": "雙", "壮": "壯", "総": "總", "荘": "莊", "装": "裝", "属": "屬", "続": "續", "帯": "帶", "択": "擇", "担": "擔", "団": "團", "弾": "彈", "昼": "晝", "庁": "廳", "徴": "徵", "聴": "聽", "党": "黨", "縄": "繩", "覇": "霸", "拝": "拜", "廃": "廢", "抜": "拔", "弁": "辯", "舗": "舖", "毎": "每", "黙": "默", "訳": "譯", "与": "與", "誉": "譽", "謡": "謠", "頼": "賴", "乱": "亂", "涙": "淚", "齢": "齡", "暦": "曆", "恋": "戀", "錬": "鍊", "炉": "爐", "労": "勞", "録": "錄", "厳": "嚴", "験": "驗", "権": "權", "証": "證", "説": "說", "銭": "錢", "険": "險", "隠": "隱", "顔": "顏", "髪": "髮", "亜": "亞", "悪": "惡", "圧": "壓", "囲": "圍", "医": "醫", "栄": "榮", "営": "營", "縁": "緣", "応": "應", "横": "橫", "欧": "歐", "仮": "假", "価": "價", "画": "畫", "壊": "壞", "懐": "懷", "絵": "繪", "覚": "覺", "楽": "樂", "巻": "卷", "観": "觀", "犠": "犧", "旧": "舊", "拠": "據", "挙": "舉", "虚": "虛", "峡": "峽", "狭": "狹", "郷": "鄉", "暁": "曉", "駆": "驅", "撃": "擊", "呉": "吳", "効": "效", "剤": "劑", "湿": "濕", "舎": "舍", "釈": "釋", "獣": "獸", "縦": "縱", "処": "處", "将": "將", "嬢": "孃", "畳": "疊", "譲": "讓", "醸": "釀", "触": "觸", "寝": "寢", "尽": "盡", "粋": "粹", "酔": "醉", "随": "隨", "枢": "樞", "摂": "攝", "繊": "纖", "禅": "禪", "曽": "曾", "捜": "搜", "巣": "巢", "争": "爭", "増": "增", "堕": "墮", "滞": "滯", "滝": "瀧", "胆": "膽", "遅": "遲", "鋳": "鑄", "逓": "遞", "盗": "盜", "稲": "稻", "闘": "鬥", "徳": "德", "悩": "惱", "脳": "腦", "蛮": "蠻", "払": "拂", "仏": "佛", "顕": "顯"};
