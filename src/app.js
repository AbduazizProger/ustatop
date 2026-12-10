import { mountSmeta3d } from './smeta3d/mount';

/* =====================================================================
   DATA MODEL (frontend mock; mirrors the planned backend entities)
   Bozor (BASE) → STROY skladi ichida.  Do‘kon (STORE) bitta bozorda joylashgan.
   Taklif (OFFER) = mahsulot × do‘kon: narx (8% ustama bilan), qoldiq, skladga olib kelish vaqti.
   Mijoz mahsulot → baza tanlaydi → do‘kon tovarni skladga olib keladi → olib ketish yoki yetkazish.
   ===================================================================== */
const BASES = [
  {id:'qoyliq', name:'Qo‘yliq qurilish bozori', short:'Qo‘yliq', addr:'Bektemir tumani, Qo‘yliq bozori, 3-darvoza yonida', hours:'Har kuni 8:00–19:00', x:9, y:-6, stores:42},
  {id:'yangiobod', name:'Yangiobod bozori', short:'Yangiobod', addr:'Yashnobod tumani, Yangiobod bozori, B-blok', hours:'Du–Sha 8:00–18:00', x:10, y:2, stores:36},
  {id:'sergeli', name:'Sergeli qurilish bozori', short:'Sergeli', addr:'Sergeli tumani, Yangi Sergeli ko‘chasi', hours:'Har kuni 8:00–19:00', x:0, y:-10, stores:28},
  {id:'farhod', name:'Farhod bozori', short:'Farhod', addr:'Chilonzor tumani, Farhod bozori, qurilish rastasi', hours:'Du–Sha 9:00–19:00', x:-6, y:-3, stores:24},
];
const STORES = [
  {id:1, name:'Stroydom', base:'qoyliq'}, {id:2, name:'Metall Savdo', base:'qoyliq'},
  {id:3, name:'Yangiobod Qurilish Markazi', base:'yangiobod'}, {id:4, name:'Kafel House', base:'yangiobod'},
  {id:5, name:'Sergeli G‘isht Savdo', base:'sergeli'}, {id:6, name:'Bo‘yoq Olami', base:'sergeli'},
  {id:7, name:'Santex Pro', base:'farhod'}, {id:8, name:'ElektroMarket', base:'farhod'},
];
const DISTRICTS = [
  ['chilonzor','Chilonzor',-5,-2],['yunusobod','Yunusobod',1,8],['mirzo','Mirzo Ulug‘bek',6,5],['yashnobod','Yashnobod',8,1],
  ['sergeli','Sergeli',0,-9],['yakkasaroy','Yakkasaroy',1,-1],['shayx','Shayxontohur',-2,2],['olmazor','Olmazor',-4,5],
  ['uchtepa','Uchtepa',-8,0],['bektemir','Bektemir',11,-6],['mirobod','Mirobod',3,0],['yangihayot','Yangihayot',-3,-11],
].map(([id,name,x,y])=>({id,name,x,y}));
const CATS = [
  {id:'sement', name:'Sement va aralashmalar', short:'Sement', il:'bag:#FFC800'},
  {id:'gisht', name:'G‘isht va bloklar', short:'G‘isht, blok', il:'brick'},
  {id:'boyoq', name:'Bo‘yoq va grunt', short:'Bo‘yoq', il:'bucket:#FFC800'},
  {id:'kafel', name:'Kafel va pol qoplamalari', short:'Kafel, pol', il:'tile'},
  {id:'tom', name:'Tom materiallari', short:'Tom', il:'roof:#8E2B2B'},
  {id:'metall', name:'Armatura va plitalar', short:'Metall', il:'rebar'},
  {id:'yogoch', name:'Yog‘och va OSB', short:'Yog‘och', il:'wood'},
  {id:'izol', name:'Izolyatsiya', short:'Izolyatsiya', il:'roll'},
  {id:'eshik', name:'Eshik va derazalar', short:'Eshik, deraza', il:'window'},
  {id:'santex', name:'Santexnika', short:'Santexnika', il:'faucet'},
  {id:'elektr', name:'Elektr jihozlari', short:'Elektr', il:'cable'},
  {id:'asbob', name:'Asbob-uskunalar', short:'Asboblar', il:'drill'},
  {id:'gkl', name:'Gipsokarton va profil', short:'Gipsokarton', il:'gkl'},
  {id:'oboi', name:'Oboi va plintus', short:'Oboi', il:'rollm:#D9C7E8'},
];
/* p: id, cat, name, spec, price (so‘m, ustama bilan), unit, w (kg/birlik), il, ord (haftalik buyurtma), r, rv, step, flags */
const P = [
  {id:1,cat:'sement',name:'Portlandsement M400 D20',spec:'50 kg qop',price:52000,old:56000,unit:'qop',w:50,il:'bag:#FFC800',ord:1240,r:4.8,rv:312,step:1,sale:1},
  {id:2,cat:'sement',name:'Portlandsement M500 D0',spec:'50 kg qop · tez qotuvchi',price:58000,unit:'qop',w:50,il:'bag:#E8604C',ord:610,r:4.8,rv:140,step:1},
  {id:3,cat:'sement',name:'Qum, yuvilgan',spec:'1 m³ · fraksiya 0–2,5 mm',price:185000,unit:'m³',w:1500,il:'pile:#E3C58E',ord:820,r:4.7,rv:208,step:1},
  {id:4,cat:'sement',name:'Shag‘al 5–20 mm',spec:'1 m³ · granit',price:210000,unit:'m³',w:1450,il:'pile:#A9A59C',ord:540,r:4.7,rv:131,step:1},
  {id:5,cat:'sement',name:'Gipsli shtukaturka, qo‘lda',spec:'30 kg qop · 9 kg/m² (1 sm)',price:68000,unit:'qop',w:30,il:'bag:#A9BCD2',ord:700,r:4.7,rv:189,step:1},
  {id:6,cat:'sement',name:'Shpaklyovka, finish',spec:'20 kg qop · oq',price:72000,unit:'qop',w:20,il:'bag:#EDEFF2',ord:380,r:4.6,rv:96,step:1},
  {id:7,cat:'sement',name:'Kafel kleyi C1',spec:'25 kg qop · 4–5 kg/m²',price:58000,unit:'qop',w:25,il:'bag:#7FB77E',ord:460,r:4.8,rv:120,step:1},
  {id:8,cat:'sement',name:'Gazoblok kleyi',spec:'25 kg qop · 1,1 qop/m³',price:48000,unit:'qop',w:25,il:'bag:#8FA7C9',ord:420,r:4.7,rv:88,step:1},
  {id:9,cat:'sement',name:'Sement shtukaturka',spec:'25 kg qop · nam xonalar uchun',price:46000,unit:'qop',w:25,il:'bag:#E59A4B',ord:210,r:4.6,rv:54,step:1},
  {id:10,cat:'gisht',name:'Pishgan g‘isht M150, qizil',spec:'250×120×65 mm',price:1350,unit:'dona',w:3.6,il:'brick',ord:860,r:4.7,rv:198,step:100,min:500},
  {id:11,cat:'gisht',name:'Gazoblok D500',spec:'600×300×200 mm · 0,036 m³',price:11500,unit:'dona',w:22,il:'block',ord:940,r:4.9,rv:421,step:10,min:50,hit:1},
  {id:12,cat:'gisht',name:'Shlakoblok',spec:'390×190×188 mm',price:4800,unit:'dona',w:18,il:'blockg',ord:300,r:4.5,rv:77,step:10,min:100},
  {id:13,cat:'metall',name:'Armatura A500C Ø12',spec:'11,7 m · ~10,4 kg',price:112000,unit:'dona',w:10.4,il:'rebar',ord:520,r:4.8,rv:276,step:1},
  {id:14,cat:'metall',name:'Ko‘p bo‘shliqli plita PK 60-12',spec:'6,0×1,2 m · kran bilan',price:1650000,unit:'dona',w:2300,il:'slab',ord:40,r:4.6,rv:22,step:1,unconf:1},
  {id:15,cat:'yogoch',name:'Qarag‘ay taxta, quritilgan',spec:'50×150 mm · 1 m³',price:3900000,unit:'m³',w:520,il:'wood',ord:90,r:4.6,rv:41,step:1},
  {id:16,cat:'yogoch',name:'OSB-3 plita, 12 mm',spec:'2500×1250 mm',price:176000,unit:'list',w:22,il:'board',ord:150,r:4.5,rv:73,step:1},
  {id:17,cat:'tom',name:'Metallocherepitsa 0,45 mm',spec:'vino-qizil, RAL 3005',price:98000,unit:'m²',w:4.5,il:'roof:#8E2B2B',ord:210,r:4.7,rv:66,step:1},
  {id:18,cat:'tom',name:'Profnastil S-20, 0,45 mm',spec:'kulrang, RAL 7004',price:82000,unit:'m²',w:4.2,il:'roof:#A3ACB6',ord:160,r:4.6,rv:49,step:1},
  {id:19,cat:'tom',name:'Shifer, 8 to‘lqinli',spec:'1750×1130 mm',price:68000,unit:'dona',w:26,il:'roof:#BDBAB1',ord:120,r:4.4,rv:38,step:1},
  {id:20,cat:'tom',name:'Gidro-bug‘ membranasi',spec:'75 m² rulon',price:290000,unit:'rulon',w:11,il:'rollm:#5B8DB8',ord:80,r:4.6,rv:27,step:1,season:1},
  {id:21,cat:'tom',name:'Krovlya samorezi 4,8×35',spec:'250 dona · rezina shaybali',price:75000,unit:'quti',w:2,il:'screws',ord:140,r:4.7,rv:35,step:1},
  {id:22,cat:'izol',name:'Mineral paxta plita, 50 mm',spec:'8 plita · 5,76 m²',price:214000,unit:'qadoq',w:5,il:'roll',ord:130,r:4.6,rv:58,step:1,season:1},
  {id:23,cat:'izol',name:'Gidroizolyatsiya, rubemast',spec:'10 m² rulon',price:128000,unit:'rulon',w:30,il:'rollm:#2B2F36',ord:110,r:4.5,rv:31,step:1},
  {id:24,cat:'boyoq',name:'Akril bo‘yoq, ichki devor',spec:'10 L · oq mat · ~80 m²',price:385000,old:459000,unit:'chelak',w:13,il:'bucket:#FFC800',ord:330,r:4.8,rv:156,step:1,ad:'Bo‘yoq Olami',sale:1},
  {id:25,cat:'boyoq',name:'Akril bo‘yoq, ekonom',spec:'10 L · oq · ~60 m²',price:265000,unit:'chelak',w:13,il:'bucket:#9FC3E7',ord:210,r:4.4,rv:61,step:1},
  {id:26,cat:'boyoq',name:'Grunt, chuqur singuvchi',spec:'10 L · 0,1–0,2 L/m²',price:115000,unit:'kanistr',w:10,il:'bucket:#7FB77E',ord:260,r:4.7,rv:84,step:1},
  {id:27,cat:'boyoq',name:'Fasad bo‘yog‘i',spec:'15 L · oq · 0,35 L/m²',price:520000,unit:'chelak',w:20,il:'bucket:#E59A4B',ord:70,r:4.7,rv:19,step:1,isnew:1},
  {id:28,cat:'kafel',name:'Keramogranit «Beton», 60×60',spec:'1,44 m² qutida · mat',price:145000,unit:'m²',w:22,il:'tile',ord:290,r:4.9,rv:87,step:1,ad:'Kafel House'},
  {id:29,cat:'kafel',name:'Devor kafeli 25×40, oq',spec:'1,5 m² qutida · glyanes',price:98000,unit:'m²',w:15,il:'tilew',ord:240,r:4.7,rv:66,step:1},
  {id:30,cat:'kafel',name:'Laminat 33-sinf, 8 mm',spec:'eman · 2,13 m² qutida',price:118000,unit:'m²',w:7.5,il:'lam:#C49A6C',ord:310,r:4.8,rv:102,step:1},
  {id:31,cat:'kafel',name:'Laminat 32-sinf, 7 mm',spec:'kulrang eman · 2,4 m² qutida',price:89000,unit:'m²',w:6.8,il:'lam:#A8A39A',ord:190,r:4.5,rv:47,step:1,isnew:1},
  {id:32,cat:'eshik',name:'Plastik deraza 1500×1500',spec:'2 tabaqali · 5 kamerali profil',price:1850000,unit:'dona',w:45,il:'window',ord:85,r:4.7,rv:39,step:1},
  {id:33,cat:'eshik',name:'Metall kirish eshigi',spec:'960×2050 mm · izolyatsiyali',price:3400000,unit:'dona',w:70,il:'door:#4B5563',ord:60,r:4.8,rv:28,step:1},
  {id:34,cat:'eshik',name:'Ichki eshik MDF, komplekt',spec:'800×2000 mm · korobka bilan',price:1250000,unit:'dona',w:25,il:'door:#E7DCCB',ord:110,r:4.6,rv:45,step:1},
  {id:35,cat:'santex',name:'Oshxona aralashtirgichi, xrom',spec:'keramik kartrij · 5 yil kafolat',price:689000,unit:'dona',w:2,il:'faucet',ord:140,r:4.6,rv:64,step:1},
  {id:36,cat:'elektr',name:'Mis kabel VVG-ng 3×2,5',spec:'100 m o‘ram',price:1450000,unit:'o‘ram',w:13,il:'cable',ord:230,r:4.7,rv:233,step:1},
  {id:37,cat:'asbob',name:'Perforator SDS-plus, 800 Vt',spec:'2,8 J · 3 rejim · keys bilan',price:1190000,old:1390000,unit:'dona',w:3,il:'drill',ord:120,r:4.8,rv:142,step:1,sale:1},
  {id:38,cat:'gkl',name:'Gipsokarton 12,5 mm, oddiy',spec:'2500×1200 mm · 3 m²',price:78000,unit:'list',w:25,il:'gkl',ord:380,r:4.7,rv:118,step:1},
  {id:39,cat:'gkl',name:'Profil CD-60, 3 m',spec:'0,55 mm · rux qoplamali',price:28000,unit:'dona',w:1.6,il:'prof',ord:300,r:4.6,rv:74,step:1},
  {id:40,cat:'oboi',name:'Flizelin oboi, bo‘yaladigan',spec:'1,06×10 m rulon · 10,6 m²',price:185000,unit:'rulon',w:2.6,il:'rollm:#D9C7E8',ord:240,r:4.7,rv:92,step:1,isnew:1},
  {id:41,cat:'oboi',name:'Oboi kleyi, flizelin uchun',spec:'300 g · ~35 m²',price:45000,unit:'qadoq',w:0.3,il:'bag:#D9C7E8',ord:210,r:4.8,rv:57,step:1},
  {id:42,cat:'kafel',name:'Laminat ostiga podlojka 3 mm',spec:'10 m² rulon',price:45000,unit:'rulon',w:1,il:'rollm:#9BC7A4',ord:260,r:4.6,rv:49,step:1},
  {id:43,cat:'oboi',name:'Plintus PVX, eman',spec:'2,5 m · kabel kanali bilan',price:18000,unit:'dona',w:0.5,il:'lam:#C49A6C',ord:330,r:4.6,rv:81,step:1},
];
/* Tashqi qurilish mahsulotlari hozircha yashirilgan (keyinroq qo‘shiladi): ro‘yxatlarni bo‘shatsangiz qaytadi */
const EXTERIOR_CATS = ['gisht','tom','metall','yogoch','izol'];
const EXTERIOR_IDS = [4,8,10,11,12,13,14,15,16,17,18,19,20,21,22,23,27];
for(let i=P.length-1;i>=0;i--) if(EXTERIOR_IDS.includes(P[i].id) || EXTERIOR_CATS.includes(P[i].cat)) P.splice(i,1);
for(let i=CATS.length-1;i>=0;i--) if(EXTERIOR_CATS.includes(CATS[i].id)) CATS.splice(i,1);
const PM = Object.fromEntries(P.map(p=>[p.id,p]));
const ALTS = [[1,2],[24,25],[30,31]];
const altsOf = id => (ALTS.find(g=>g.includes(id))||[id]);

/* offers: product × base (generated deterministically for the prototype) */
const OFF = {};
P.forEach(p => {
  let list = BASES.map((b,i) => {
    if(((p.id*31 + i*17) % 7) === 0 && i>0) return null;
    const ss = STORES.filter(s=>s.base===b.id), store = ss[(p.id+i)%ss.length];
    const k = 0.95 + ((p.id*13 + i*29) % 12)/100;
    const price = p.price < 20000 ? Math.round(p.price*k/50)*50 : Math.round(p.price*k/500)*500;
    const prep = p.id===14 ? 30 : [2,3,4,5,8,20][(p.id + i*3) % 6];
    return {base:b.id, store:store.id, price, prep, unconf: !!p.unconf || ((p.id*5+i) % 13 === 0), stock: ((p.id*7+i) % 17 === 0) ? 0 : 1};
  }).filter(Boolean);
  OFF[p.id] = list;
});
const MASTERS = [
  {id:1,name:'Jasur Toshmatov',spec:'elektrik',r:4.9,rv:126,exp:8,jobs:310,dist:'Chilonzor',from:'nuqta 35 000 so‘mdan',ini:'JT',ver:1,about:'Kvartira va xususiy uylarda elektr montaji, shchit yig‘ish, yoritish.',svc:[['Rozetka yoki viklyuchatel o‘rnatish','35 000 / nuqta'],['Kabel tortish, shtroba bilan','18 000 / m'],['Elektr shchit yig‘ish','450 000 dan']]},
  {id:2,name:'Sardor Rahimov',spec:'santexnik',r:4.8,rv:98,exp:11,jobs:420,dist:'Yunusobod',from:'nuqta 120 000 so‘mdan',ini:'SR',ver:1,about:'Quvur almashtirish, unitaz va vanna o‘rnatish, isitish tizimlari.',svc:[['Unitaz o‘rnatish','250 000'],['Aralashtirgich o‘rnatish','120 000'],['Polipropilen quvur tortish','35 000 / m']]},
  {id:3,name:'Bekzod Aliyev',spec:'kafel',r:4.9,rv:74,exp:9,jobs:180,dist:'Mirzo Ulug‘bek',from:'m² 90 000 so‘mdan',ini:'BA',ver:1,about:'Hammom va oshxona, keramogranit 60×60 va 120×60, mozaika.',svc:[['Devor kafeli','90 000 / m²'],['Pol keramograniti','100 000 / m²'],['Zatirka va germetik','15 000 / m²']]},
  {id:4,name:'Aziz brigadasi, 5 kishi',spec:'brigada',r:4.7,rv:52,exp:15,jobs:64,dist:'Sergeli',from:'kalitgacha m² 1 200 000 so‘mdan',ini:'AB',ver:1,about:'Kvartira va uylarni kalitgacha ta’mirlash: suvoq, styajka, pardoz. Smeta asosida ishlaymiz.',svc:[['Ta’mir kalitgacha','1 200 000 / m²'],['Styajka','38 000 / m²'],['Gipsokarton devor','110 000 / m²']]},
  {id:5,name:'Dilshod Karimov',spec:'suvoqchi',r:4.8,rv:61,exp:7,jobs:150,dist:'Olmazor',from:'m² 45 000 so‘mdan',ini:'DK',ver:0,about:'Gipsli va sement shtukaturka, mayaklar bo‘yicha.',svc:[['Gipsli shtukaturka','45 000 / m²'],['Sement shtukaturka','50 000 / m²'],['Shpaklyovka','25 000 / m²']]},
  {id:6,name:'Nodira Usmonova',spec:'boyoqchi',r:4.9,rv:83,exp:6,jobs:210,dist:'Yakkasaroy',from:'m² 38 000 so‘mdan',ini:'NU',ver:1,about:'Devor va shiftni bo‘yash, dekorativ suvoq.',svc:[['Bo‘yash, 2 qatlam','22 000 / m²'],['Shpaklyovka + bo‘yash','38 000 / m²'],['Dekorativ suvoq','85 000 / m²']]},
  {id:7,name:'Rustam Xolmatov',spec:'gkl',r:4.6,rv:40,exp:12,jobs:95,dist:'Bektemir',from:'m² 110 000 so‘mdan',ini:'RX',ver:1,about:'Gipsokarton shift va devorlar, ko‘p darajali shiftlar, yoritish uchun nishalar.',svc:[['Gipsokarton shift','120 000 / m²'],['Gipsokarton devor','110 000 / m²'],['Ko‘p darajali shift','180 000 / m²']]},
  {id:8,name:'Otabek Yusupov',spec:'kafel',r:4.7,rv:45,exp:5,jobs:88,dist:'Chilonzor',from:'m² 80 000 so‘mdan',ini:'OY',ver:0,about:'Kafel va keramogranit, hammomni to‘liq ta’mirlash.',svc:[['Devor kafeli','80 000 / m²'],['Pol kafeli','85 000 / m²']]},
  {id:9,name:'Shohruh Nazarov',spec:'elektrik',r:4.6,rv:33,exp:4,jobs:70,dist:'Yashnobod',from:'nuqta 30 000 so‘mdan',ini:'SN',ver:1,about:'Kvartiralarda elektr montaji, LED yoritish.',svc:[['Nuqta o‘rnatish','30 000 / nuqta'],['Lyustra osish','80 000']]},
];
const SPECS = {elektrik:'Elektrik',santexnik:'Santexnik',kafel:'Kafel ustasi',suvoqchi:'Suvoqchi',boyoqchi:'Bo‘yoqchi',brigada:'Ta’mir brigadasi',gkl:'Gipsokarton ustasi'};
const CAT2SPEC = {kafel:'kafel',santex:'santexnik',elektr:'elektrik',boyoq:'boyoqchi',sement:'suvoqchi',gkl:'gkl',oboi:'boyoqchi'};
const BANNERS = [
  {cls:'n', ad:'Reklama · Bo‘yoq Olami', h:'Kuzgi ta’mir: akril bo‘yoqlar −16%', p:'30-noyabrgacha · Sergeli skladidan bugun', il:'bucket:#FFC800', go:'#mahsulot-24', b:'Ko‘rish'},
  {cls:'yel', ad:'Reklama · ishlab chiqaruvchi', h:'Sement M500 zavod narxida, 100 qopdan', p:'Qo‘yliq va Yangiobod skladlarida', il:'bag:#E8604C', go:'#mahsulot-2', b:'Narxni ko‘rish'},
  {cls:'l', ad:'Reklama · Kafel House', h:'Keramogranit 60×60: yangi kolleksiya', p:'Yangiobod skladida, 1 m² dan', il:'tile', go:'#mahsulot-28', b:'Tanlash'},
];
const OFFERS = [
  {t:'chegirma', cls:'n', ad:'Reklama · Bo‘yoq Olami', h:'Akril bo‘yoqlarga −16%', p:'459 000 emas, 385 000 so‘m', il:'bucket:#FFC800', go:'#mahsulot-24'},
  {t:'chegirma', cls:'l', ad:'Reklama · Usta Asboblar', h:'Perforator 800 Vt −14%', p:'Keys va 3 ta parma sovg‘a', il:'drill', go:'#mahsulot-37'},
  {t:'chegirma', cls:'yel', ad:'Aksiya · Stroydom', h:'Sement M400: 100 qopdan 49 900 so‘m', p:'Qo‘yliq skladi · hajmli narx', il:'bag:#FFC800', go:'#mahsulot-1'},
  {t:'aksiya', cls:'n', ad:'Aksiya · Kafel House', h:'Keramogranit olsangiz, kley 50% arzon', p:'20 m² dan · Yangiobod skladi', il:'tile', go:'#mahsulot-28'},
  {t:'aksiya', cls:'l', ad:'Aksiya · STROY', h:'Birinchi buyurtmaga yetkazish bepul', p:'Promokod: BEPUL · 1 marta', il:'bag:#A9BCD2', go:'#katalog'},
  {t:'yangi', cls:'yel', ad:'Yangi · ishlab chiqaruvchi', h:'Gipsokarton 12,5 mm', p:'Shift va devorlar uchun · 78 000 so‘m / list', il:'gkl', go:'#mahsulot-38'},
  {t:'yangi', cls:'l', ad:'Yangi', h:'Laminat 32-sinf, kulrang eman', p:'89 000 so‘m / m²', il:'lam:#A8A39A', go:'#mahsulot-31'},
  {t:'mavsum', cls:'n', ad:'Mavsumiy · kuz', h:'Kuzgi ta’mir: oboi va kley', p:'Flizelin oboi, 10,6 m² rulon', il:'rollm:#D9C7E8', go:'#mahsulot-40'},
  {t:'mavsum', cls:'l', ad:'Mavsumiy', h:'Hammomni qishgacha yangilang', p:'Devor kafeli 25×40, 98 000 so‘m / m²', il:'tilew', go:'#mahsulot-29'},
];

/* ===================== STATE ===================== */
const st = {
  loc:'chilonzor', q:'', cat:'all', f:{base:'all', stock:false, sort:'pop', max:''},
  cart:[], fav:new Set([11,24]), pd:{base:null, qty:null}, pick:null,
  co:{ship:{}, pay:'click', phone:'+998 90 123-45-67', addr:'', name:''},
  orders:[], posts:[], uspec:'all', utab:'ustalar', toptab:'sold', oftab:'chegirma', slide:0,
  sm:{S:65, H:2.7, rooms:4, baths:1, doors:4, level:'gips', wallf:'boyoq', ceil:'boyoq', screed:true, floor:'laminat', bath:true, apron:true, door:true, works:true, elektr:false, santex:false},
  smo:{}, smMode:'calc', elonSmeta:false,
};
/* sample past orders */
st.orders = [
  {no:1052, date:'8-noyabr, 11:20', base:'qoyliq', mode:'deliv', items:[{pid:1,qty:40,price:51500},{pid:3,qty:3,price:183000}], ship:285000, status:3, fromSmeta:true, code:null, slot:'Bugun, 14:00–17:00', pay:'click', addr:'Chilonzor, 9-kvartal, 14-uy, 32-xonadon'},
  {no:1047, date:'2-noyabr, 16:05', base:'sergeli', mode:'pickup', items:[{pid:24,qty:2,price:385000},{pid:26,qty:1,price:115000}], ship:0, status:4, code:'4821', pay:'naqd'},
];

/* ===================== HELPERS ===================== */
const fmt = n => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,' ');
const fmtQ = n => (Math.round(n*10)/10).toString().replace('.',',').replace(/\B(?=(\d{3})+(?!\d))/g,' ');
const fmtM = n => (n/1e6).toFixed(1).replace('.',',') + ' mln';
const norm = s => s.toLowerCase().replace(/[‘’ʻʼ'`]/g,'').replace(/\s+/g,' ');
const baseOf = id => BASES.find(b=>b.id===id);
const storeOf = id => STORES.find(s=>s.id===id);
const distOf = () => DISTRICTS.find(d=>d.id===st.loc);
const km = b => { const d = distOf(); return Math.max(2, Math.round(Math.hypot(b.x-d.x, b.y-d.y)*1.3)); };
const minOffer = p => OFF[p.id].filter(o=>o.stock).reduce((a,o)=> !a || o.price<a.price ? o : a, null) || OFF[p.id][0];
const maxOffer = p => OFF[p.id].reduce((a,o)=> !a || o.price>a.price ? o : a, null);
const offerAt = (pid, base) => OFF[pid].find(o=>o.base===base);
const pct = p => Math.round((1-p.price/p.old)*100);
function ready(prep){
  const h = new Date().getHours(), t = h + prep;
  if(prep >= 24) return 'Indinga 10:00 dan';
  if(t <= 18) return `Bugun ${t}:00 dan`;
  return 'Ertaga 10:00 dan';
}
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

const ICP = {
  search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  cart:'<path d="M3 4h2l2.4 11.2a1 1 0 0 0 1 .8h9.2a1 1 0 0 0 1-.8L20 8H6.2"/><circle cx="9" cy="20" r="1.4"/><circle cx="17" cy="20" r="1.4"/>',
  heart:'<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',
  user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  grid:'<rect x="4" y="4" width="6" height="6" rx="1.5"/><rect x="14" y="4" width="6" height="6" rx="1.5"/><rect x="4" y="14" width="6" height="6" rx="1.5"/><rect x="14" y="14" width="6" height="6" rx="1.5"/>',
  pin:'<path d="M12 21s-6-5.5-6-11a6 6 0 0 1 12 0c0 5.5-6 11-6 11z"/><circle cx="12" cy="10" r="2.2"/>',
  truck:'<path d="M3 6h11v10H3zM14 10h4l3 3v3h-7"/><circle cx="7" cy="18" r="1.8"/><circle cx="17" cy="18" r="1.8"/>',
  check:'<path d="m5 12 4.5 4.5L19 7"/>',
  shield:'<path d="M12 3 5 6v6c0 4.5 3 7.5 7 9 4-1.5 7-4.5 7-9V6z"/><path d="m9 12 2 2 4-4"/>',
  arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',
  home:'<path d="M4 11 12 4l8 7v9H4z"/><path d="M10 20v-5h4v5"/>',
  plus:'<path d="M12 5v14M5 12h14"/>', minus:'<path d="M5 12h14"/>', x:'<path d="M6 6l12 12M18 6 6 18"/>',
  left:'<path d="m15 6-6 6 6 6"/>', right:'<path d="m9 6 6 6-6 6"/>', down:'<path d="m6 9 6 6 6-6"/>',
  calc:'<rect x="5" y="3" width="14" height="18" rx="2.5"/><path d="M8.5 7h7M8.5 11h.01M12 11h.01M15.5 11h.01M8.5 14.5h.01M12 14.5h.01M15.5 14.5v3M8.5 17.5h.01M12 17.5h.01"/>',
  mega:'<path d="M3 10v4h3l7 4V6L6 10z"/><path d="M16.5 9a4 4 0 0 1 0 6M19 6.5a7.5 7.5 0 0 1 0 11"/>',
  helmet:'<path d="M4 16a8 8 0 0 1 16 0"/><path d="M3 16h18v3H3zM10 9V5.5h4V9"/>',
  filter:'<path d="M4 6h16M7 12h10M10 18h4"/>',
  wh:'<path d="M3 21V9l9-5 9 5v12"/><path d="M7 21v-8h10v8M7 17h10"/>',
  store:'<path d="M4 9h16l-1.5-5h-13zM5 9v11h14V9M9 20v-6h6v6"/>',
  fire:'<path d="M12 3c1 4 5 6 5 11a5 5 0 0 1-10 0c0-3 2-4 2-7 1 1 2 2 3 4 1-2 0-5 0-8z"/>',
  tag:'<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1.3"/>',
  card:'<rect x="3" y="6" width="18" height="13" rx="2"/><path d="M3 10h18M7 15h4"/>',
  cash:'<rect x="3" y="6" width="18" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/>',
  doc:'<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 13h6M9 17h6"/>',
  info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
  alert:'<path d="M12 4 2.5 20h19z"/><path d="M12 10v4M12 17h.01"/>',
  clock:'<circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/>',
  phone:'<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a1 1 0 0 1-1 1A16 16 0 0 1 4 5a1 1 0 0 1 1-1z"/>',
  chat:'<path d="M4 5h16v11H9l-5 4z"/>',
  photo:'<rect x="3" y="6" width="18" height="14" rx="2"/><circle cx="12" cy="13" r="3.5"/><path d="M8 6l2-2h4l2 2"/>',
  star:'<path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z"/>',
  box:'<path d="M12 3 4 7v10l8 4 8-4V7z"/><path d="M4 7l8 4 8-4M12 11v10"/>',
  bell:'<path d="M6 16v-5a6 6 0 0 1 12 0v5l2 2H4z"/><path d="M10 20a2 2 0 0 0 4 0"/>',
  edit:'<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="m13 7 4 4"/>',
  logout:'<path d="M15 4h4v16h-4M10 8l-4 4 4 4M6 12h11"/>',
  globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
  help:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6v.6M12 17h.01"/>',
  building:'<path d="M4 21V5l8-2v18M12 9h8v12M7 8h2M7 12h2M7 16h2M15 13h2M15 17h2M3 21h18"/>',
  send:'<path d="M21 4 3 11l6 2 2 6 3-4 5 4z"/><path d="m9 13 12-9"/>',
  copy:'<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>',
  gear:'<circle cx="12" cy="12" r="3"/><path d="M12 3v2.5M12 18.5V21M3 12h2.5M18.5 12H21M5.6 5.6l1.8 1.8M16.6 16.6l1.8 1.8M5.6 18.4l1.8-1.8M16.6 7.4l1.8-1.8"/>',
  redo:'<path d="M20 12a8 8 0 1 1-2.3-5.6M20 4v4h-4"/>',
  save:'<path d="M5 4h11l3 3v13H5z"/><path d="M8 4v5h7V4M8 20v-6h8v6"/>',
};
const ic = (n, s=20, sw=1.8) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICP[n]}</svg>`;
const star = (s=13) => `<svg class="star" width="${s}" height="${s}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${ICP.star}</svg>`;
const MARK = (s=34) => `<svg width="${s}" height="${s}" viewBox="0 0 48 48" aria-hidden="true"><rect width="48" height="48" rx="7" fill="#FFC800"/><path d="M11 9H37V17H19V20H37V39H11V31H29V28H11Z" fill="#13233F"/><rect x="23" y="8" width="2.2" height="10" fill="#FFC800"/><rect x="23" y="30" width="2.2" height="10" fill="#FFC800"/></svg>`;

/* ===================== ILLUSTRATIONS ===================== */
function illo(kind, cls='il'){
  const [k, c] = kind.split(':');
  const I='#13233F', Y='#FFC800', S=`stroke="${I}" stroke-width="2.4" stroke-linejoin="round"`;
  let g='';
  if(k==='bag'){
    g=`<path d="M33 24h54l6 76a5 5 0 0 1-5 5H32a5 5 0 0 1-5-5z" fill="#ECE8E0" ${S}/><path d="M30 37h60" stroke="${I}" stroke-width="2.4"/><path d="M40 25l-2 11M52 25l-1 11M64 25v11M76 25l1 11" stroke="${I}" stroke-width="1.2" opacity=".35"/><rect x="39" y="50" width="42" height="26" rx="3" fill="${c}" ${S}/><rect x="45" y="57" width="30" height="4.5" rx="2" fill="${I}"/><rect x="45" y="66" width="18" height="3" rx="1.5" fill="${I}" opacity=".55"/><rect x="39" y="86" width="42" height="4" rx="2" fill="${I}" opacity=".2"/><rect x="39" y="94" width="26" height="4" rx="2" fill="${I}" opacity=".2"/>`;
  } else if(k==='pile'){
    g=`<path d="M10 100C24 68 44 42 60 42s36 26 50 58z" fill="${c}" ${S}/>`;
    [[40,80],[56,62],[70,74],[84,88],[30,94],[62,90],[50,78],[76,60]].forEach(([x,y],i)=> g+=`<circle cx="${x}" cy="${y}" r="${1.4+(i%3)*.6}" fill="${I}" opacity=".25"/>`);
  } else if(k==='brick'){
    [36,54,72,90].forEach((y,i)=>{ (i%2 ? [[14,13],[30,29],[62,29],[94,11]] : [[14,29],[46,29],[78,27]]).forEach(([x,w])=> g+=`<rect x="${x}" y="${y}" width="${w}" height="15" rx="1.5" fill="#C4623A" stroke="${I}" stroke-width="2"/><rect x="${x+3}" y="${y+3}" width="${Math.max(2,w-6)}" height="2" rx="1" fill="#fff" opacity=".2"/>`); });
  } else if(k==='block' || k==='blockg'){
    const gr = k==='blockg';
    g=`<polygon points="20,50 40,32 104,32 84,50" fill="${gr?'#C9CBCE':'#F4F3EF'}" ${S}/><polygon points="84,50 104,32 104,76 84,94" fill="${gr?'#9EA2A7':'#CDCAC1'}" ${S}/><rect x="20" y="50" width="64" height="44" fill="${gr?'#B5B8BC':'#E2E0D8'}" ${S}/>`;
    if(gr) g+=`<polygon points="34,46 42,38 58,38 50,46" fill="#5E636A"/><polygon points="58,46 66,38 82,38 74,46" fill="#5E636A"/>`;
    else [[30,62],[44,58],[58,70],[70,60],[36,80],[52,84],[74,82],[64,76]].forEach(([x,y])=> g+=`<circle cx="${x}" cy="${y}" r="1.6" fill="${I}" opacity=".22"/>`);
  } else if(k==='bucket'){
    g=`<path d="M33 40C33 12 87 12 87 40" fill="none" stroke="${I}" stroke-width="3"/><path d="M28 42 35 99a6 6 0 0 0 6 5h38a6 6 0 0 0 6-5l7-57z" fill="#FAFAF8" ${S}/><rect x="25" y="34" width="70" height="10" rx="3" fill="#fff" ${S}/><rect x="38" y="56" width="44" height="32" rx="3" fill="${c}" ${S}/><path d="M60 62c-5 7-7 9.5-7 12.5a7 7 0 0 0 14 0c0-3-2-5.5-7-12.5z" fill="#fff" ${S}/>`;
  } else if(k==='tile' || k==='tilew'){
    const f = k==='tile' ? ['#B7BCC2','#CBCFD3','#C1C5CA','#D2D5D8','#B9BEC3','#C7CBCF','#CED1D5','#BCC1C6','#C4C8CC'] : Array(9).fill('#F5F7FA');
    for(let i=0;i<3;i++) for(let j=0;j<3;j++){ const x=21+i*27,y=22+j*27; g+=`<rect x="${x}" y="${y}" width="25" height="25" rx="1.5" fill="${f[i*3+j]}" stroke="${I}" stroke-width="2"/>` + (k==='tile' ? `<circle cx="${x+7+((i+j)%3)*4}" cy="${y+8+(j%2)*7}" r="1" fill="${I}" opacity=".18"/>` : `<path d="M${x+5} ${y+15}l10-10" stroke="#fff" stroke-width="3" stroke-linecap="round"/><path d="M${x+5} ${y+15}l10-10" stroke="#C9D6E6" stroke-width="1.2" stroke-linecap="round"/>`); }
  } else if(k==='faucet'){
    g=`<rect x="38" y="94" width="44" height="10" rx="3" fill="#CDD3DA" ${S}/><rect x="52" y="48" width="16" height="48" rx="5" fill="#E3E7EC" ${S}/><path d="M60 52C60 26 96 24 96 48v10" fill="none" stroke="${I}" stroke-width="12.5" stroke-linecap="round"/><path d="M60 52C60 26 96 24 96 48v10" fill="none" stroke="#E3E7EC" stroke-width="7.5" stroke-linecap="round"/><path d="M57 42 31 31" stroke="${I}" stroke-width="7" stroke-linecap="round"/><circle cx="96" cy="72" r="3.2" fill="#4F8FD6"/><circle cx="96" cy="83" r="2.2" fill="#4F8FD6" opacity=".6"/>`;
  } else if(k==='cable'){
    g=`<path d="M88 74c11 6 15 18 17 28" fill="none" stroke="${I}" stroke-width="7" stroke-linecap="round"/><path d="M88 74c11 6 15 18 17 28" fill="none" stroke="#F2F2F0" stroke-width="3" stroke-linecap="round"/><circle cx="105" cy="104" r="3.6" fill="#C77B3B" stroke="${I}" stroke-width="1.6"/><circle cx="56" cy="62" r="36" fill="#F2F2F0" ${S}/><circle cx="56" cy="62" r="30" fill="none" stroke="${I}" stroke-width="1.4" opacity=".3"/><circle cx="56" cy="62" r="24" fill="none" stroke="${I}" stroke-width="1.4" opacity=".3"/><circle cx="56" cy="62" r="17" fill="${Y}" ${S}/><circle cx="56" cy="62" r="6" fill="#fff" ${S}/>`;
  } else if(k==='drill'){
    g=`<path d="M40 60 36 96h24l4-36z" fill="${I}"/><rect x="32" y="94" width="36" height="12" rx="3" fill="#3B3D40" ${S}/><rect x="20" y="36" width="66" height="26" rx="11" fill="${Y}" ${S}/><path d="M32 44v10M38 44v10M44 44v10" stroke="${I}" stroke-width="2" stroke-linecap="round"/><rect x="86" y="42" width="12" height="14" rx="2" fill="#3B3D40" ${S}/><rect x="98" y="47" width="17" height="4" rx="1" fill="#9AA0A6" stroke="${I}" stroke-width="1.4"/>`;
  } else if(k==='rebar'){
    for(let i=0;i<5;i++){ const x1=16+i*15, x2=48+i*15; g+=`<line x1="${x1}" y1="102" x2="${x2}" y2="20" stroke="${I}" stroke-width="9" stroke-linecap="round"/><line x1="${x1}" y1="102" x2="${x2}" y2="20" stroke="#7D8288" stroke-width="5.5" stroke-linecap="round"/><line x1="${x1}" y1="102" x2="${x2}" y2="20" stroke="#5A5E63" stroke-width="5.5" stroke-dasharray="1.6 4.4"/>`; }
    g+=`<path d="M22 72 104 50" stroke="${Y}" stroke-width="3" stroke-linecap="round"/>`;
  } else if(k==='roll'){
    for(let i=0;i<3;i++){ const y=40+i*20; let w=`M22 ${y+9} q5 -5 10 0`; for(let j=0;j<7;j++) w+=' t10 0'; g+=`<rect x="18" y="${y}" width="84" height="18" rx="2" fill="#E8C86E" stroke="${I}" stroke-width="2"/><path d="${w}" fill="none" stroke="#B8963C" stroke-width="1.4"/>`; }
    g+=`<rect x="52" y="36" width="16" height="66" fill="#fff" opacity=".92" stroke="${I}" stroke-width="2"/><rect x="55" y="62" width="10" height="14" fill="${Y}"/>`;
  } else if(k==='rollm'){
    g=`<rect x="20" y="40" width="68" height="50" fill="${c}" ${S}/><ellipse cx="88" cy="65" rx="11" ry="25" fill="${c}" ${S}/><ellipse cx="88" cy="65" rx="6" ry="14" fill="none" stroke="#fff" stroke-width="1.6" opacity=".6"/><ellipse cx="88" cy="65" rx="2.4" ry="6" fill="#fff"/><rect x="40" y="40" width="10" height="50" fill="${Y}" opacity=".95"/>`;
  } else if(k==='board'){
    let s=7; const rnd=()=> (s=(s*9301+49297)%233280)/233280;
    g=`<polygon points="104,30 112,36 112,102 24,102 16,96 104,96" fill="#B68649" ${S}/><rect x="16" y="30" width="88" height="66" rx="1.5" fill="#D9B27B" ${S}/>`;
    const fc=['#C89B5E','#E9C997','#BE8E52','#E0BA82'];
    for(let i=0;i<30;i++){ const x=24+rnd()*66, y=36+rnd()*52, w=7+rnd()*9, a=Math.round(rnd()*180); g+=`<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="3.2" rx="1" fill="${fc[i%4]}" transform="rotate(${a} ${(x+w/2).toFixed(1)} ${(y+1.6).toFixed(1)})"/>`; }
  } else if(k==='wood'){
    for(let r=0;r<3;r++) for(let q=0;q<3;q++){ const x=20+q*27, y=34+r*22; g+=`<rect x="${x}" y="${y}" width="26" height="20" rx="2" fill="#DDB680" stroke="${I}" stroke-width="2"/><ellipse cx="${x+13+(q%2?3:-3)}" cy="${y+10}" rx="6" ry="4" fill="none" stroke="#B5844A" stroke-width="1.4"/><ellipse cx="${x+13+(q%2?3:-3)}" cy="${y+10}" rx="2" ry="1.4" fill="#B5844A"/>`; }
  } else if(k==='roof'){
    g=`<polygon points="12,88 44,28 108,28 76,88" fill="${c}" ${S}/>`;
    for(let i=1;i<7;i++){ const t=i/7; g+=`<path d="M${12+t*64} 88 L${44+t*64} 28" stroke="#000" stroke-opacity=".22" stroke-width="2.4"/>`; }
    g+=`<path d="M28 58h64M20 73h64M36 43h64" stroke="#fff" stroke-opacity=".22" stroke-width="2"/><polygon points="12,88 76,88 76,93 12,93" fill="${c}" ${S}/>`;
  } else if(k==='screws'){
    g=`<rect x="28" y="52" width="64" height="46" rx="3" fill="#ECE8E0" ${S}/><rect x="40" y="64" width="40" height="18" rx="2" fill="${Y}" ${S}/>`;
    [[42,24],[60,20],[78,26]].forEach(([x,y])=> g+=`<path d="M${x} ${y+6}v22" stroke="#7D8288" stroke-width="4" stroke-linecap="round"/><path d="M${x} ${y+6}v22" stroke="#5A5E63" stroke-width="4" stroke-dasharray="1.4 2.6"/><rect x="${x-6}" y="${y}" width="12" height="6" rx="2" fill="#9AA0A6" stroke="${I}" stroke-width="1.6"/>`);
  } else if(k==='slab'){
    g=`<polygon points="14,56 34,38 114,38 94,56" fill="#DAD7CF" ${S}/><polygon points="94,56 114,38 114,64 94,82" fill="#B9B5AB" ${S}/><rect x="14" y="56" width="80" height="26" fill="#CFCCC4" ${S}/>`;
    for(let i=0;i<5;i++) g+=`<circle cx="${23+i*15.5}" cy="69" r="5.2" fill="#6B6F75" stroke="${I}" stroke-width="1.6"/>`;
  } else if(k==='lam'){
    for(let i=0;i<4;i++){ const y=34+i*17, off=(i%2)*22; g+=`<polygon points="${16},${y+15} ${28},${y} ${108},${y} ${96},${y+15}" fill="${c}" stroke="${I}" stroke-width="2"/><path d="M${50+off} ${y}l-12 15M${80+off-10} ${y}l-12 15" stroke="${I}" stroke-width="1.4" opacity=".55"/><path d="M${34} ${y+7}h50" stroke="#fff" stroke-opacity=".25" stroke-width="1.4"/>`; }
  } else if(k==='window'){
    g=`<rect x="26" y="20" width="68" height="84" rx="2" fill="#fff" ${S}/><rect x="32" y="26" width="26" height="72" fill="#D6E8F5" stroke="${I}" stroke-width="2"/><rect x="62" y="26" width="26" height="72" fill="#D6E8F5" stroke="${I}" stroke-width="2"/><path d="M36 40l12-10M66 50l16-14" stroke="#fff" stroke-width="3" stroke-linecap="round"/><rect x="64" y="56" width="3.5" height="13" rx="1.5" fill="${I}"/><rect x="20" y="104" width="80" height="6" rx="1.5" fill="#E9ECEF" ${S}/>`;
  } else if(k==='gkl'){
    g=`<polygon points="14,92 34,24 106,24 86,92" fill="#EEF0F2" ${S}/><polygon points="14,92 86,92 86,97 14,97" fill="#D4D8DD" ${S}/><path d="M38 30h50M30 58h52M22 84h52" stroke="${I}" stroke-opacity=".12" stroke-width="2"/><rect x="48" y="50" width="26" height="12" rx="2" fill="${Y}" ${S}/>`;
  } else if(k==='prof'){
    for(let i=0;i<3;i++){ const y=40+i*20; g+=`<polygon points="14,${y+12} 26,${y} 108,${y} 96,${y+12}" fill="#C9CED6" stroke="${I}" stroke-width="2"/><polygon points="14,${y+12} 96,${y+12} 96,${y+17} 14,${y+17}" fill="#9AA3AD" stroke="${I}" stroke-width="2"/><path d="M30 ${y+6}h66" stroke="#fff" stroke-opacity=".5" stroke-width="1.6"/>`; }
  } else if(k==='door'){
    g=`<rect x="34" y="12" width="52" height="94" rx="2" fill="${c}" ${S}/><rect x="42" y="22" width="36" height="32" rx="1.5" fill="none" stroke="${I}" stroke-width="1.6" opacity=".45"/><rect x="42" y="62" width="36" height="34" rx="1.5" fill="none" stroke="${I}" stroke-width="1.6" opacity=".45"/><rect x="74" y="56" width="10" height="4" rx="2" fill="${Y}" stroke="${I}" stroke-width="1.4"/>`;
  }
  return `<svg class="${cls}" viewBox="0 0 120 120" aria-hidden="true"><ellipse cx="60" cy="110" rx="42" ry="4" fill="${I}" opacity=".08"/>${g}</svg>`;
}

/* ===================== SMETA ENGINE =====================
   Sarf me’yorlari: umumiy qurilish me’yorlari va ishlab chiqaruvchilar ko‘rsatkichlari asosida soddalashtirilgan.
   Har bir qatorda qanday hisoblangani (nt) ko‘rsatiladi. */
const WORK = {
  gips:45000, sement:52000, prep:25000, paint:42000, oboi:30000, gkl:120000,
  screed:38000, lam:32000, plint:10000, ftile:95000, wtile:95000, apron:110000, din:250000,
};
const SM_DEFAULT = {S:65, H:2.7, rooms:4, baths:1, doors:4, level:'gips', wallf:'boyoq', ceil:'boyoq', screed:true, floor:'laminat', bath:true, apron:true, door:true, works:true, elektr:false, santex:false};
const wallArea = s => Math.max(1,+s.rooms||1) * 4.2 * Math.sqrt((+s.S||0)/Math.max(1,+s.rooms||1)) * (+s.H||2.7) * 0.85;
function calcSmeta(){
  const s = st.sm; const secs = [];
  const add = (sec, pid, qty, note) => { if(qty<=0) return; const r = sec.items.find(x=>x.pid===pid); if(r){ r.raw += qty; r.note += ' + ' + note; } else sec.items.push({pid, raw:qty, note}); };
  const work = (sec, name, qty, unit, rate) => { if(qty>0) sec.work.push({name, qty, unit, rate}); };
  const mk = (id, title) => { const x = {id, title, items:[], work:[], lump:[]}; secs.push(x); return x; };
  const S = +s.S||0, H = +s.H||2.7, rooms = Math.max(1,+s.rooms||1), b = s.bath ? Math.max(0,+s.baths||0) : 0;
  const per = rooms * 4.2 * Math.sqrt(S/rooms);       // xonalar perimetrlari yig‘indisi
  const walls = wallArea(s);                          // eshik va derazalar uchun 15% ayirilgan
  const wetW = b * 8.4 * H * 0.9, wetF = b * 4.4;     // hammom 2,0×2,2 m
  const apron = s.apron ? 3 : 0;
  const dryW = Math.max(0, walls - wetW - apron), C = S, area = S;
  // 1. Devorlar
  const w = mk('walls','Devorlar');
  if(s.level==='gips'){ add(w,5,walls*9/30*1.05,`${fmtQ(walls)} m² × 9 kg (1 sm qatlam) ÷ 30 kg +5%`); work(w,'Gipsli shtukaturka, mayaklar bo‘yicha',walls,'m²',WORK.gips); }
  if(s.level==='sement'){ add(w,9,walls*16.8/25*1.05,`${fmtQ(walls)} m² × 1,4 kg/mm × 12 mm ÷ 25 kg`); work(w,'Sement shtukaturka, mayaklar bo‘yicha',walls,'m²',WORK.sement); }
  add(w,26,dryW*0.15/10,`${fmtQ(dryW)} m² × 0,15 L ÷ 10 L`);
  if(s.wallf==='boyoq'){
    add(w,6,dryW*1.1/20,`${fmtQ(dryW)} m² × 1,1 kg ÷ 20 kg`);
    add(w,24,dryW*0.25/10,`2 qatlam × 0,125 L/m² ÷ 10 L`);
    work(w,'Shpaklyovka va bo‘yash, 2 qatlam',dryW,'m²',WORK.paint);
  } else {
    add(w,6,dryW*0.6/20,`tekislash: ${fmtQ(dryW)} m² × 0,6 kg ÷ 20 kg`);
    add(w,40,dryW*1.15/10.6,`${fmtQ(dryW)} m² × 1,15 (naqsh moslash) ÷ 10,6 m²`);
    add(w,41,dryW/35,`${fmtQ(dryW)} m² ÷ 35 m²`);
    work(w,'Devorni tayyorlash (shpaklyovka)',dryW,'m²',WORK.prep); work(w,'Oboi yopishtirish',dryW,'m²',WORK.oboi);
  }
  // 2. Shift
  const c = mk('ceil','Shift');
  if(s.ceil==='gkl'){
    add(c,38,C/3*1.1,`${fmtQ(C)} m² ÷ 3 m² (list) +10%`); add(c,39,C*3.3/3,`karkas: ${fmtQ(C)} m² × 3,3 m ÷ 3 m`);
    work(c,'Gipsokarton shift (karkas, montaj, choklar)',C,'m²',WORK.gkl);
  } else if(s.level!=='none'){ add(c,5,C*5/30,`tekislash: ${fmtQ(C)} m² × 5 kg ÷ 30 kg`); work(c,'Shiftni tekislash',C,'m²',WORK.gips); }
  add(c,6,C*1.1/20,`${fmtQ(C)} m² × 1,1 kg ÷ 20 kg`); add(c,26,C*0.15/10,`${fmtQ(C)} m² × 0,15 L ÷ 10 L`); add(c,24,C*0.25/10,`2 qatlam × 0,125 L/m² ÷ 10 L`);
  work(c,'Shiftni shpaklyovka qilish va bo‘yash',C,'m²',WORK.paint);
  // 3. Pol
  const p = mk('floor','Pol');
  if(s.screed){ add(p,1,S*0.4,`styajka 5 sm: ${fmtQ(S)} m² × 0,4 qop`); add(p,3,S*0.06,`${fmtQ(S)} m² × 0,06 m³`); work(p,'Styajka quyish, 5 sm',S,'m²',WORK.screed); }
  const dry = Math.max(0, S - wetF);
  if(s.floor==='laminat'){ add(p,30,dry*1.07,`${fmtQ(dry)} m² × 1,07 kesish`); add(p,42,dry*1.05/10,`${fmtQ(dry)} m² × 1,05 ÷ 10 m²`); work(p,'Laminat yotqizish',dry,'m²',WORK.lam); }
  if(s.floor==='kafel'){ add(p,28,dry*1.1,`${fmtQ(dry)} m² × 1,1`); add(p,7,dry*1.1*5/25,`5 kg/m² ÷ 25 kg`); work(p,'Keramogranit yotqizish',dry,'m²',WORK.ftile); }
  if(s.floor!=='none'){ const pl = Math.max(0, per - (+s.doors||0)*0.9 - b*8.4); add(p,43,pl*1.05/2.5,`perimetr ${fmtQ(pl)} m × 1,05 ÷ 2,5 m`); work(p,'Plintus o‘rnatish',pl,'m',WORK.plint); }
  // 4. Hammom va oshxona
  if(b>0 || apron){
    const h = mk('wet','Hammom va oshxona');
    if(b>0){ add(h,29,wetW*1.1,`devor: ${b} × 8,4 m × ${fmtQ(H)} m × 0,9 × 1,1`); add(h,28,wetF*1.1,`pol: ${b} × 4,4 m² × 1,1`); add(h,7,(wetW+wetF)*1.1*4.7/25,`${fmtQ((wetW+wetF)*1.1)} m² × 4,7 kg ÷ 25 kg`); work(h,'Hammom devori kafeli',wetW,'m²',WORK.wtile); work(h,'Hammom poli kafeli',wetF,'m²',WORK.ftile); }
    if(apron){ add(h,29,apron*1.1,'oshxona fartugi 3 m² × 1,1'); add(h,7,apron*1.1*4.7/25,'3,3 m² × 4,7 kg ÷ 25 kg'); work(h,'Oshxona fartugi',apron,'m²',WORK.apron); }
  }
  // 5. Eshiklar
  if(s.door && +s.doors>0){ const d = mk('open','Ichki eshiklar'); add(d,34,+s.doors,'tanlangan soni'); work(d,'Ichki eshik o‘rnatish',+s.doors,'dona',WORK.din); }
  // 6. Muhandislik (katalogda yo‘q)
  if(s.elektr||s.santex){ const n = mk('eng','Elektr va santexnika'); if(s.elektr) n.lump.push({name:'Elektr montaji (kabel, rozetkalar, ish)', qty:S, unit:'m²', rate:95000}); if(s.santex) n.lump.push({name:'Santexnika (quvurlar, o‘rnatish)', qty:b+1, unit:'nuqta guruhi', rate:5200000}); }
  // yaxlitlash va narx
  let mat=0, wrk=0, lump=0, unconf=0;
  secs.forEach(sec => {
    sec.items.forEach(it => {
      const pp = PM[it.pid]; it.qty = pp.unit==='m³' ? Math.ceil(it.raw*10)/10 : Math.ceil(it.raw - 1e-9);
      const key = sec.id+':'+it.pid, o = st.smo[key] || {};
      it.key = key; it.cur = o.pid || it.pid; it.on = o.on !== undefined ? o.on : !PM[it.cur].unconf;
      const offs = OFF[it.cur]; const of = (o.base && offerAt(it.cur,o.base)) || offs.filter(x=>x.stock && !x.unconf).sort((a,b)=>a.price-b.price)[0] || offs[0];
      it.base = of.base; it.price = of.price; it.unconf = of.unconf; it.total = it.qty*it.price;
      if(it.on){ mat += it.total; } if(it.unconf) unconf += it.total;
    });
    sec.mat = sec.items.filter(i=>i.on).reduce((a,i)=>a+i.total,0);
    sec.wk = s.works ? sec.work.reduce((a,w)=>a+w.qty*w.rate,0) : 0; wrk += sec.wk;
    sec.lp = sec.lump.reduce((a,l)=>a+l.qty*l.rate,0); lump += sec.lp;
  });
  const sub = mat+wrk+lump, rez = Math.round(sub*0.05);
  return {secs, mat, wrk, lump, rez, total:sub+rez, area, unconf, walls};
}

/* ===================== DELIVERY ===================== */
function vehicle(kg, hasSlab){
  if(hasSlab) return {name:'Manipulyator (kran)', base:650000, perKm:15000, trips:Math.max(1,Math.ceil(kg/10000))};
  if(kg<=400) return {name:'Labo / Damas, 0,5 t', base:90000, perKm:4000, trips:1};
  if(kg<=1500) return {name:'Porter, 1,5 t', base:150000, perKm:5500, trips:1};
  if(kg<=5000) return {name:'Isuzu, 5 t', base:280000, perKm:8000, trips:1};
  return {name:'Kamaz, 10 t', base:450000, perKm:12000, trips:Math.ceil(kg/10000)};
}
function groups(){
  const g = {};
  st.cart.forEach((c,idx) => { const o = offerAt(c.pid,c.base); (g[c.base] ||= {base:c.base, items:[], kg:0, sub:0, slab:false}); const p = PM[c.pid]; g[c.base].items.push({...c, idx, price:o.price, unconf:o.unconf, prep:o.prep}); g[c.base].kg += p.w*c.qty; g[c.base].sub += o.price*c.qty; if(c.pid===14) g[c.base].slab = true; });
  return Object.values(g).map(x => { const v = vehicle(x.kg, x.slab), d = km(baseOf(x.base)); x.veh = v; x.km = d; x.delivCost = Math.round((v.base + v.perKm*d)*v.trips/1000)*1000; x.unload = Math.max(60000, Math.round(x.kg/1000*60000/1000)*1000); x.prep = Math.max(...x.items.map(i=>i.prep)); const sh = st.co.ship[x.base] ||= {mode:'pickup', slot:0, unload:false}; x.ship = sh; x.cost = sh.mode==='deliv' ? x.delivCost + (sh.unload?x.unload:0) : 0; return x; });
}
const cartCount = () => st.cart.length;
const SLOTS = ['Bugun, 16:00–19:00','Ertaga, 9:00–12:00','Ertaga, 14:00–18:00','Indinga, 9:00–12:00'];

/* ===================== COMPONENTS ===================== */
function badges(p){
  let b='';
  if(p.ad) b+=`<span class="tg y adlab">Reklama</span>`;
  if(p.old) b+=`<span class="tg navy">−${pct(p)}%</span>`;
  else if(p.isnew) b+=`<span class="tg info">Yangi</span>`;
  else if(p.hit) b+=`<span class="tg navy">Xit</span>`;
  return b ? `<span class="bdg">${b}</span>` : '';
}
function pcard(p, opt={}){
  const m = minOffer(p), f = st.fav.has(p.id), n = OFF[p.id].length;
  return `<article class="pc ${p.ad&&!opt.noad?'ad':''} ${opt.mini?'mini':''}">
    <a class="pc-img" href="#mahsulot-${p.id}" aria-label="${esc(p.name)}">${illo(p.il)}${opt.rank?`<span class="rank ${opt.rank===1?'r1':''}">${opt.rank}</span>`:''}${badges(p)}</a>
    <button class="fav ${f?'on':''}" data-act="fav" data-id="${p.id}" aria-pressed="${f}" aria-label="Sevimlilarga">${ic('heart',17)}</button>
    <a class="pc-b" href="#mahsulot-${p.id}"><span class="pc-n">${p.name}</span><span class="pc-s">${p.spec}</span></a>
    <div class="pc-p"><b class="num">${fmt(m.price)}</b><small>so‘m/${p.unit}</small>${p.old?`<s>${fmt(p.old)}</s>`:''}</div>
    <span class="pc-o">${ic('wh',13)} ${n} ta bazada · ${star(11)} ${String(p.r).replace('.',',')}</span>
    <button class="btn line" data-act="pick" data-id="${p.id}">${ic('cart',16)} Savatga</button>
  </article>`;
}
function bopts(p, sel, ctx){
  const offs = OFF[p.id].slice().sort((a,b)=> km(baseOf(a.base)) - km(baseOf(b.base)));
  const cheapest = Math.min(...offs.filter(o=>o.stock).map(o=>o.price));
  return `<div class="bopts" role="radiogroup" aria-label="Baza">${offs.map(o => { const b = baseOf(o.base), on = sel===o.base, dis = !o.stock;
    return `<label class="bopt ${on?'on':''} ${dis?'dis':''}"><input type="radio" name="base-${ctx}" value="${o.base}" data-ctx="${ctx}" ${on?'checked':''} ${dis?'disabled':''}><span class="rd"></span>
      <span><b>${b.name}</b><small><a href="#dokon-${o.store}" style="text-decoration:underline">${storeOf(o.store).name}</a> do‘koni · sizdan ${km(b)} km</small>
      <span class="tags">${dis?'<span class="tg gray">Omborda yo‘q</span>':`<span class="tg ok">${ic('clock',12,2.2)} ${ready(o.prep)} tayyor</span>`}${o.unconf?'<span class="tg warn">Narx tasdiqlanmagan</span>':''}</span></span>
      <span class="pr"><b class="num">${fmt(o.price)}</b><small> so‘m</small>${o.price===cheapest&&!dis?'<br><span class="tg y" style="margin-top:4px">Eng arzon</span>':''}</span></label>`; }).join('')}</div>`;
}
function stepper(ctx, val, extra=''){ return `<div class="stepper"><button type="button" data-act="qty" data-ctx="${ctx}" data-d="-1" ${extra} aria-label="Kamaytirish">${ic('minus',16,2.2)}</button><input type="number" inputmode="numeric" value="${val}" data-qty="${ctx}" ${extra} aria-label="Miqdor"><button type="button" data-act="qty" data-ctx="${ctx}" data-d="1" ${extra} aria-label="Ko‘paytirish">${ic('plus',16,2.2)}</button></div>`; }
const pmin = p => p.min || p.step || 1;

/* ===================== SCREENS ===================== */
const V = {};
const ph = (title, sub='') => `<div class="ph"><button class="back" data-act="back" aria-label="Orqaga">${ic('left',20,2.2)}</button><div><h1>${title}</h1>${sub?`<p>${sub}</p>`:''}</div></div>`;

V.asosiy = () => {
  const top = P.slice().sort((a,b)=>b.ord-a.ord).slice(0,8);
  const ex = (()=>{ const sv = st.sm, so = st.smo; st.sm = {...SM_DEFAULT}; st.smo = {}; const r = calcSmeta(); st.sm = sv; st.smo = so; return r; })();
  const feed = [24,1,28,30,40,38,35,36,5,29,34,7,26,43,37,42].map(id=>PM[id]).filter(Boolean);
  return `
  <div class="home-top">
    <div class="banner">
      <div class="slides" id="slides">${BANNERS.map(b=>`<a class="slide ${b.cls}" href="${b.go}"><div><span class="adlab">${b.ad}</span><h3>${b.h}</h3><p>${b.p}</p><span class="btn">${b.b} ${ic('arrow',15,2.2)}</span></div><div class="art">${illo(b.il,'')}</div></a>`).join('')}</div>
      <div class="dots" id="dots">${BANNERS.map((_,i)=>`<i class="${i===st.slide?'on':''}"></i>`).join('')}</div>
    </div>
    <div class="tiles">
      <a class="tile big" href="#smeta"><span class="ico">${ic('calc',24,1.9)}</span><h3>Ta’mir smetasi</h3><p>Xonadon maydonini kiriting: ichki pardoz uchun materiallar, miqdor va narx</p><span class="ex">Masalan: 65 m², 3 xonali<b class="num">≈ ${fmtM(ex.total)} so‘m</b></span></a>
      <a class="tile sm" href="#elon"><span class="ico">${ic('mega',20)}</span><h3>E’lon bering</h3><p>Kerakli ustani e’lon orqali toping</p></a>
      <a class="tile sm" href="#ustalar"><span class="ico">${ic('helmet',20)}</span><h3>Ustalarni qidirish</h3><p>Elektrik, kafelchi, brigada</p></a>
    </div>
  </div>

  <section class="sec"><div class="sec-h"><h2>Kategoriyalar</h2><a class="more" href="#katalog">Hammasi ${ic('right',16)}</a></div>
    <div class="hs cats">${CATS.map(c=>`<button class="cat" data-act="gocat" data-cat="${c.id}"><i>${illo(c.il,'ci')}</i><span>${c.short}</span></button>`).join('')}</div></section>

  <section class="sec"><div class="sec-h"><div><h2>${ic('fire',20)} TOP mahsulotlar</h2><p>Bu hafta eng ko‘p sotilganlar</p></div><a class="more" href="#top">Hammasi ${ic('right',16)}</a></div>
    <div class="hs">${top.map((p,i)=>pcard(p,{mini:1,rank:i+1,noad:1})).join('')}</div></section>

  <section class="sec how"><div><h3>Qanday ishlaydi?</h3><p>Har bir bozorda STROY skladi bor. Do‘konlar tovarni skladga olib keladi, siz u yerdan olib ketasiz yoki biz yetkazamiz.</p><a class="more" href="#bazalar">Bazalar va manzillar ${ic('right',16)}</a></div>
    <div class="flow"><div class="st"><i>${ic('store',18)}</i><b>Do‘kon</b>bozorda</div><span class="ar">${ic('arrow',16,2.4)}</span><div class="st"><i>${ic('wh',18)}</i><b>STROY skladi</b>bozor ichida</div><span class="ar">${ic('arrow',16,2.4)}</span><div class="st"><i>${ic('truck',18)}</i><b>Siz</b>olib ketish yoki yetkazish</div></div></section>

  <section class="sec"><div class="sec-h"><div><h2>Maxsus takliflar</h2><p>Chegirmalar, aksiyalar va yangiliklar</p></div><a class="more" href="#takliflar">Hammasi ${ic('right',16)}</a></div>
    <div class="hs">${OFFERS.filter((_,i)=>i%2===0).map(o=>`<a class="ofc ${o.cls}" href="${o.go}" style="width:280px"><div><span class="adlab" style="opacity:.65">${o.ad}</span><h3>${o.h}</h3><p>${o.p}</p></div><div class="art">${illo(o.il,'')}</div></a>`).join('')}</div></section>

  <section class="sec"><div class="sec-h"><h2>Tovarlar</h2><a class="more" href="#katalog">Katalog ${ic('right',16)}</a></div>
    <div class="grid">${feed.map(p=>pcard(p)).join('')}</div>
    <div style="text-align:center;margin-top:18px"><a class="btn sec" href="#katalog">Barcha tovarlarni ko‘rish</a></div></section>`;
};

function catalogList(){
  const q = norm(st.q.trim()), f = st.f;
  let L = P.filter(p => (st.cat==='all'||p.cat===st.cat)
    && (!q || norm(`${p.name} ${p.spec} ${CATS.find(c=>c.id===p.cat).name}`).includes(q))
    && (f.base==='all' || OFF[p.id].some(o=>o.base===f.base && (!f.stock || o.stock)))
    && (!f.stock || OFF[p.id].some(o=>o.stock))
    && (!f.max || minOffer(p).price <= +f.max));
  const sorts = {pop:(a,b)=>b.ord-a.ord, cheap:(a,b)=>minOffer(a).price-minOffer(b).price, dear:(a,b)=>minOffer(b).price-minOffer(a).price, rate:(a,b)=>b.r-a.r};
  L.sort(sorts[f.sort]);
  const ads = L.filter(p=>p.ad); L = [...ads, ...L.filter(p=>!p.ad)];
  return L;
}
V.katalog = () => {
  const nf = (st.f.base!=='all') + (st.f.stock?1:0) + (st.f.max?1:0) + (st.f.sort!=='pop');
  return `${ph('Katalog', 'Narxlar bazalar bo‘yicha eng arzonidan')}
  <div class="hs cats" style="margin-bottom:14px"><button class="cat ${st.cat==='all'?'on':''}" data-act="cat" data-cat="all"><i>${ic('grid',28,1.6)}</i><span>Hammasi</span></button>${CATS.map(c=>`<button class="cat ${st.cat===c.id?'on':''}" data-act="cat" data-cat="${c.id}"><i>${illo(c.il,'ci')}</i><span>${c.short}</span></button>`).join('')}</div>
  <div class="chips" style="margin-bottom:14px">
    <button class="chip ${nf?'on':''}" data-act="filters">${ic('filter',16,2)} Filtrlar${nf?` · ${nf}`:''}</button>
    ${['all',...BASES.map(b=>b.id)].map(id=>`<button class="chip ${st.f.base===id?'on':''}" data-act="fbase" data-base="${id}">${id==='all'?'Barcha bazalar':ic('wh',14)+' '+baseOf(id).short}</button>`).join('')}
  </div>
  ${!st.q.trim()&&st.cat==='all'?`<div class="chips" style="margin-bottom:12px"><span class="small muted" style="align-self:center;white-space:nowrap">Ko‘p qidiriladi:</span>${['laminat','kafel kleyi','gipsokarton','oboi','akril bo‘yoq','aralashtirgich'].map(q=>`<button class="chip" data-act="setq" data-v="${q}">${q}</button>`).join('')}</div>`:''}
  <p class="small muted" id="kcount" style="margin:0 0 12px"></p>
  <div class="grid" id="kgrid"></div>`;
};
function updateCatalog(){
  const g = document.getElementById('kgrid'); if(!g) return;
  const L = catalogList();
  g.innerHTML = L.length ? L.map(p=>pcard(p)).join('') : `<div class="empty" style="grid-column:1/-1"><b>Hech narsa topilmadi</b>So‘rovni qisqartiring yoki filtrlarni tozalang.<br><button class="btn sec sm" data-act="resetf">Filtrlarni tozalash</button></div>`;
  let t = `${L.length} ta mahsulot`; if(st.cat!=='all') t+=` · ${CATS.find(c=>c.id===st.cat).name}`; if(st.q.trim()) t+=` · “${esc(st.q.trim())}” bo‘yicha`;
  document.getElementById('kcount').textContent = t.replace(/&quot;/g,'"');
}

V.mahsulot = (id) => {
  const p = PM[+id]; if(!p) return V.katalog();
  const lo = minOffer(p), hi = maxOffer(p), f = st.fav.has(p.id);
  if(st.pd.id !== p.id) st.pd = {id:p.id, base:null, qty:pmin(p)};
  const sel = st.pd.base && offerAt(p.id, st.pd.base);
  const sp = CAT2SPEC[p.cat], masters = sp ? MASTERS.filter(m=>m.spec===sp).slice(0,2) : [];
  const sim = P.filter(x=>x.cat===p.cat && x.id!==p.id).slice(0,6);
  return `${ph(CATS.find(c=>c.id===p.cat).name)}
  <div class="pd">
    <div class="pd-img">${illo(p.il,'')}${badges(p)}<button class="fav ${f?'on':''}" data-act="fav" data-id="${p.id}" aria-pressed="${f}" aria-label="Sevimlilarga" style="top:10px;right:10px">${ic('heart',18)}</button></div>
    <div>
      <div class="pd-h"><h1>${p.name}</h1>
        <div class="pd-meta"><span>${star(14)} <b>${String(p.r).replace('.',',')}</b> · ${p.rv} sharh</span><span>${ic('fire',14)} haftada ${fmt(p.ord)} buyurtma</span>${p.ad?`<span class="tg y adlab">Reklama · ${p.ad}</span>`:''}</div>
        <div class="pd-range"><b class="num">${fmt(lo.price)}${hi.price>lo.price?` – ${fmt(hi.price)}`:''}</b><small>so‘m / ${p.unit} · ${OFF[p.id].length} ta bazada</small></div>
      </div>
      <div class="step-h"><i>1</i><h2>Bazani tanlang</h2><a class="more" href="#bazalar">Baza nima? ${ic('info',15)}</a></div>
      ${bopts(p, st.pd.base, 'pd')}
      <div class="note" style="margin-top:10px">${ic('info',18)}<span>Do‘kon tovarni tanlangan bozordagi STROY skladiga olib keladi. U yerdan o‘zingiz olib ketasiz yoki rasmiylashtirishda yetkazishni tanlaysiz.</span></div>
      <div class="step-h"><i>2</i><h2>Miqdor</h2></div>
      <div class="qrow">${stepper('pd', st.pd.qty)}<span class="w" id="pdw">${p.unit} · ${fmtQ(p.w*st.pd.qty)} kg</span></div>
      ${p.min?`<p class="small muted" style="margin:8px 0 0">Minimal buyurtma: ${fmt(p.min)} ${p.unit}</p>`:''}
      ${sel&&sel.unconf?`<div class="note warn" style="margin-top:10px">${ic('alert',18)}<span>Bu bazadagi narx hali do‘kon tomonidan tasdiqlanmagan. Buyurtmadan keyin do‘kon 15 daqiqa ichida narxni tasdiqlaydi.</span></div>`:''}
      <div class="actbar"><div class="t" id="pdt">${pdTotal(p)}</div><button class="btn pri" data-act="pdadd" ${st.pd.base?'':'disabled'}>${st.pd.base?`${ic('cart',18)} Savatga`:'Avval bazani tanlang'}</button></div>
      <div class="step-h"><h2>Xususiyatlari</h2></div>
      <div class="specs"><span>Kategoriya</span><span>${CATS.find(c=>c.id===p.cat).name}</span><span>Tavsif</span><span>${p.spec}</span><span>Sotuv birligi</span><span>${p.unit}</span><span>Og‘irligi</span><span>${fmtQ(p.w)} kg / ${p.unit}</span><span>Smetada ishlatiladi</span><span>${[1,3,5,6,7,9,24,25,26,28,29,30,31,34,38,39,40,41,42,43].includes(p.id)?'Ha, sarf me’yori kiritilgan':'Yo‘q'}</span></div>
      ${reviewsBlock(p)}
      ${masters.length?`<div class="step-h"><h2>Bu ishni bajaradigan ustalar</h2><a class="more" href="#ustalar" data-act="uspecgo" data-spec="${sp}">Hammasi ${ic('right',15)}</a></div><div class="ulist">${masters.map(ucard).join('')}</div>`:''}
    </div>
  </div>
  ${sim.length?`<section class="sec"><div class="sec-h"><h2>O‘xshash mahsulotlar</h2></div><div class="hs">${sim.map(x=>pcard(x,{mini:1})).join('')}</div></section>`:''}`;
};
function pdTotal(p){
  const o = st.pd.base && offerAt(p.id, st.pd.base);
  if(!o) return `<small>Narx bazaga qarab</small><b class="num">${fmt(minOffer(p).price*st.pd.qty)} so‘mdan</b>`;
  return `<small>${baseOf(o.base).short} skladi · ${ready(o.prep)}</small><b class="num">${fmt(o.price*st.pd.qty)} so‘m</b>`;
}

V.savat = () => {
  if(!st.cart.length) return `${ph('Savat')}<div class="empty"><b>Savat bo‘sh</b>Katalogdan tanlang yoki smeta hisoblab, materiallarni bir bosishda qo‘shing.<br><a class="btn pri" href="#katalog">Katalogga o‘tish</a> <a class="btn sec" href="#smeta">Smeta hisoblash</a></div>`;
  const G = groups(), sub = G.reduce((a,g)=>a+g.sub,0);
  return `${ph('Savat', `${st.cart.length} ta mahsulot · ${G.length} ta baza`)}
  <div class="cols"><div>
  ${G.length>1?`<div class="note" style="margin-bottom:12px">${ic('info',18)}<span>Mahsulotlar ${G.length} ta bazadan. Har bir baza alohida jo‘natma bo‘ladi: olib ketish yoki yetkazishni har biri uchun tanlaysiz.</span></div>`:''}
  ${G.map(g=>{ const b = baseOf(g.base); return `<div class="cg"><div class="cg-h"><i>${ic('wh',18)}</i><div><b>${b.name} skladi</b><small>${ready(g.prep)} tayyor · ${fmtQ(g.kg)} kg · sizdan ${g.km} km</small></div></div>
    ${g.items.map(it=>{ const p = PM[it.pid]; return `<div class="ci"><a class="im" href="#mahsulot-${p.id}">${illo(p.il,'')}</a><div><div class="n">${p.name}</div><div class="s"><a href="#dokon-${offerAt(p.id,g.base).store}" style="text-decoration:underline">${storeOf(offerAt(p.id,g.base).store).name}</a> · ${fmt(it.price)} so‘m/${p.unit}${it.src?` · <span class="tg info">Smetadan</span>`:''}${it.unconf?` · <span class="tg warn">Narx tasdiqlanmagan</span>`:''}</div>
      <div class="r">${stepper('cart', it.qty, `data-i="${it.idx}"`)}<b class="num">${fmt(it.price*it.qty)} so‘m</b></div>
      <div style="display:flex;gap:14px;margin-top:6px"><button class="rm" data-act="chbase" data-i="${it.idx}">Bazani o‘zgartirish</button><button class="rm" data-act="rm" data-i="${it.idx}">O‘chirish</button></div></div></div>`; }).join('')}
  </div>`; }).join('')}
  </div><aside class="card"><div class="sum"><div><span>Mahsulotlar</span><b class="num">${fmt(sub)} so‘m</b></div><div><span>Jo‘natmalar</span><span>${G.length} ta baza</span></div><div class="muted small"><span>Yetkazish keyingi qadamda hisoblanadi</span></div><div class="tot"><span>Jami</span><span class="num">${fmt(sub)} so‘m</span></div></div>
  <a class="btn pri full" href="#rasmiylashtirish" style="margin-top:14px">Rasmiylashtirish ${ic('arrow',18)}</a>
  <p class="small muted" style="margin:10px 0 0">Narxlarga platforma xizmati kiritilgan. Qo‘shimcha to‘lov yo‘q.</p></aside></div>`;
};

V.rasmiylashtirish = () => {
  if(!st.cart.length) return V.savat();
  const G = groups(), sub = G.reduce((a,g)=>a+g.sub,0), ship = G.reduce((a,g)=>a+g.cost,0), d = distOf(), disc = promoDisc(sub, ship);
  const pays = [['click','Click','ilovada tasdiqlash'],['payme','Payme','ilovada tasdiqlash'],['karta','Uzcard / Humo', st.user&&st.cards.length ? (()=>{ const c = st.cards.find(x=>x.def)||st.cards[0]; return `${c.kind} •••• ${c.num.slice(-4)}`; })() : 'karta raqami bilan'],['naqd','Naqd yoki terminal','olishda to‘lash']];
  return `${ph('Rasmiylashtirish')}
  <div class="cols"><div>
  ${G.map((g,gi)=>{ const b = baseOf(g.base), sh = g.ship; return `<div class="cg"><div class="cg-h"><i>${ic('wh',18)}</i><div><b>${gi+1}-jo‘natma · ${b.short} skladi</b><small>${g.items.length} ta mahsulot · ${fmtQ(g.kg)} kg · ${ready(g.prep)} tayyor</small></div></div>
    <div style="padding:14px;display:flex;flex-direction:column;gap:10px">
      <div class="opts">
        <div class="opt ${sh.mode==='pickup'?'on':''}" role="radio" tabindex="0" aria-checked="${sh.mode==='pickup'}" data-act="ship" data-base="${g.base}" data-mode="pickup"><span class="rd"></span><span><b>Skladdan olib ketish</b><small>${b.addr} · ${b.hours} · 3 kun saqlanadi</small></span><span class="pr">Bepul</span></div>
        <div class="opt ${sh.mode==='deliv'?'on':''}" role="radio" tabindex="0" aria-checked="${sh.mode==='deliv'}" data-act="ship" data-base="${g.base}" data-mode="deliv"><span class="rd"></span><span><b>Yetkazib berish</b><small>${g.veh.name}${g.veh.trips>1?` × ${g.veh.trips} reys`:''} · ${g.km} km · ${d.name} tumani</small></span><span class="pr num">${fmt(g.delivCost)} so‘m</span></div>
      </div>
      ${sh.mode==='deliv'?`<div class="field"><span>Vaqt</span><div class="chips" style="margin:0;padding:0">${SLOTS.map((s,i)=>`<button class="chip ${sh.slot===i?'on':''}" data-act="slot" data-base="${g.base}" data-i="${i}">${s}</button>`).join('')}</div></div>
        <label class="chk"><input type="checkbox" data-act="unload" data-base="${g.base}" ${sh.unload?'checked':''}> Yuk tushirish kerak (+${fmt(g.unload)} so‘m)</label>`:''}
    </div></div>`; }).join('')}
  ${addrBlock(G, d)}
  <div class="card" style="margin-bottom:12px"><div class="g2"><div class="field"><label for="cname">Qabul qiluvchi</label><input class="inp" id="cname" value="${esc(st.co.name)}" placeholder="Ism"></div><div class="field"><label for="cphone">Telefon</label><input class="inp" id="cphone" type="tel" value="${esc(st.co.phone)}"></div></div></div>
  <div class="card"><h3 style="font-size:16px;margin-bottom:10px">To‘lov usuli</h3><div class="pays">${pays.map(([id,n,s])=>`<button class="pay" data-act="pay" data-id="${id}" aria-pressed="${st.co.pay===id}"><b>${n}</b><small>${s}</small></button>`).join('')}</div>
    <p class="small muted" style="margin:10px 0 0">Onlayn to‘lovda pul tovar topshirilgandan keyin do‘konga o‘tadi.</p></div>
  </div>
  <aside class="card">${promoBox()}<div class="sum" style="margin-top:14px"><div><span>Mahsulotlar</span><b class="num">${fmt(sub)} so‘m</b></div><div><span>Yetkazish va tushirish</span><b class="num">${ship?fmt(ship)+' so‘m':'Bepul'}</b></div>${disc?`<div><span>Promokod ${st.co.promo}</span><b class="num" style="color:var(--ok)">−${fmt(disc)} so‘m</b></div>`:''}<div class="tot"><span>Jami</span><span class="num">${fmt(sub+ship-disc)} so‘m</span></div></div>
  <button class="btn pri full" data-act="placeorder" style="margin-top:14px">${st.co.pay==='naqd'?'Buyurtma berish':'To‘lash'} · ${fmt(sub+ship-disc)} so‘m</button>
  <p class="small muted" style="margin:10px 0 0">Do‘konlar buyurtmani 15 daqiqa ichida tasdiqlaydi, keyin tovarni skladga olib keladi.</p></aside></div>`;
};

const STEPS = (mode) => ['Buyurtma qabul qilindi','Do‘konlar tovarni skladga olib kelmoqda','Skladda yig‘ildi', mode==='deliv'?'Yo‘lda':'Olib ketishga tayyor', mode==='deliv'?'Yetkazildi':'Olib ketildi'];
V.buyurtmalar = () => {
  if(!st.orders.length) return `${ph('Buyurtmalarim')}<div class="empty"><b>Hali buyurtma yo‘q</b>Katalogdan tanlang yoki smetadagi materiallarni savatga qo‘shing.<br><a class="btn pri" href="#katalog">Katalogga o‘tish</a></div>`;
  return `${ph('Buyurtmalarim','Har bir jo‘natma o‘z bazasidan')}
  <div class="bgrid">${st.orders.map(o=>{ const b = baseOf(o.base);
    return `<div class="ord" style="margin:0"><a href="#buyurtma-${o.no}" class="ord-h"><div><b>№${o.no}</b><small>${o.date} · ${b.short} skladi · ${o.mode==='deliv'?'yetkazish':'olib ketish'}</small></div>${stTag(o)}</a>
    <div class="small muted" style="margin-top:8px">${o.items.map(i=>`${PM[i.pid].name} × ${fmt(i.qty)}`).join(' · ')}</div>
    <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:8px">${o.fromSmeta?'<span class="tg info">Smetadan</span>':''}<span class="tg gray">${fmt(ordSum(o))} so‘m</span>${o.slot?`<span class="tg gray">${o.slot}</span>`:''}${o.ret?'<span class="tg info">Qaytarish so‘rovi</span>':''}</div>
    ${o.status<0?'':timeline(o)}
    ${o.mode==='pickup'&&o.code&&o.status>=0&&o.status<4?`<div class="code"><span>Skladda ko‘rsatiladigan kod</span><b>${o.code}</b></div>`:''}${ordActs(o)}</div>`; }).join('')}</div>`;
};

/* ---- SMETA ---- */
const ob = (k, v, title, sub) => `<button class="ob" data-act="sm" data-k="${k}" data-v="${v}" aria-pressed="${String(st.sm[k])===String(v)}"><b>${title}</b>${sub?`<small>${sub}</small>`:''}</button>`;
const numf = (k, label, unit, step=1) => `<div class="field"><label for="sm-${k}">${label}</label><div class="unit-inp"><input class="inp num" id="sm-${k}" type="number" inputmode="decimal" min="0" step="${step}" value="${st.sm[k]}" data-smk="${k}"><em>${unit}</em></div></div>`;
function smForm(){
  const s = st.sm, chk = (k,l,sub='') => `<label class="chk"><input type="checkbox" data-smb="${k}" ${s[k]?'checked':''}> <span>${l}${sub?`<br><small class="muted">${sub}</small>`:''}</span></label>`;
  return `<div class="sm-blk"><h3><em>1</em>Xonadon</h3>
    <div class="g2">${numf('S','Pol maydoni','m²')}${numf('H','Shift balandligi','m',0.1)}${numf('rooms','Xonalar (oshxona, yo‘lak bilan)','ta')}${numf('baths','Hammom va hojatxona','ta')}</div>
    <div class="calc-area"><span>Devorlar yuzasi (taxminan)</span><b class="num" id="sm-area">${fmtQ(wallArea(s))} m²</b></div></div>
  <div class="sm-blk"><h3><em>2</em>Devorlar</h3>
    <div class="field"><span>Tekislash</span><div class="optg">${ob('level','gips','Gipsli shtukaturka','quruq xonalar · 1 sm')}${ob('level','sement','Sement shtukaturka','nam xonalar · 1,2 sm')}${ob('level','none','Kerak emas','devorlar tekis')}</div></div>
    <div class="field"><span>Pardoz</span><div class="seg">${[['boyoq','Bo‘yoq'],['oboi','Oboi']].map(([v,n])=>`<button data-act="sm" data-k="wallf" data-v="${v}" aria-pressed="${s.wallf===v}">${n}</button>`).join('')}</div></div></div>
  <div class="sm-blk"><h3><em>3</em>Shift</h3><div class="seg">${[['boyoq','Tekislash va bo‘yash'],['gkl','Gipsokarton shift']].map(([v,n])=>`<button data-act="sm" data-k="ceil" data-v="${v}" aria-pressed="${s.ceil===v}">${n}</button>`).join('')}</div></div>
  <div class="sm-blk"><h3><em>4</em>Pol</h3>
    ${chk('screed','Styajka quyish, 5 sm')}
    <div class="field"><span>Qoplama</span><div class="optg">${ob('floor','laminat','Laminat','podlojka va plintus bilan')}${ob('floor','kafel','Keramogranit','butun pol')}${ob('floor','none','Kerak emas','')}</div></div></div>
  <div class="sm-blk"><h3><em>5</em>Hammom, oshxona, eshiklar</h3>
    ${chk('bath','Hammomni kafel bilan qoplash','devor va pol')}
    ${chk('apron','Oshxona fartugi','3 m² kafel')}
    ${chk('door','Ichki eshiklarni almashtirish')}
    ${s.door?numf('doors','Eshiklar soni','dona'):''}</div>
  <div class="sm-blk"><h3><em>6</em>Qo‘shimcha</h3>
    ${chk('works','Ish haqini ham hisoblash','Toshkentdagi o‘rtacha usta narxlari')}
    ${chk('elektr','Elektr montaji','taxminiy, katalogsiz')}
    ${chk('santex','Santexnika','taxminiy, katalogsiz')}</div>`;
}
function smRes(){
  const R = calcSmeta(), sel = R.secs.reduce((a,s)=>a+s.items.filter(i=>i.on).length,0);
  st.smLast = R;
  return `<div class="sm-sum"><small>Umumiy taxminiy smeta · ${fmtQ(R.area)} m²</small><div class="big num">${fmt(R.total)} so‘m</div>
    <div class="rows"><div><span>Materiallar (katalog narxlari)</span><b class="num">${fmt(R.mat)}</b></div>${R.wrk?`<div><span>Ishlar</span><b class="num">${fmt(R.wrk)}</b></div>`:''}${R.lump?`<div><span>Muhandislik (taxminiy)</span><b class="num">${fmt(R.lump)}</b></div>`:''}<div><span>Kutilmagan xarajatlar, 5%</span><b class="num">${fmt(R.rez)}</b></div><div><span>1 m² uchun</span><b class="num">${R.area?fmt(R.total/R.area):0}</b></div></div>
    <div class="acts"><button class="btn pri" data-act="smcart">${ic('cart',18)} Tanlanganlarni savatga · ${sel} ta</button><button class="btn line" data-act="smsave">${ic('save',18)} Smetani saqlash</button><a class="btn line" href="#elon" data-act="smelon">${ic('mega',18)} Shu smeta bilan usta topish</a></div></div>
  ${R.unconf?`<div class="note warn" style="margin-top:12px">${ic('alert',18)}<span>Ba’zi pozitsiyalarning narxi do‘konlar tomonidan tasdiqlanmagan (≈ ${fmtM(R.unconf)} so‘m). Ular sariq belgilangan va savatga avtomatik qo‘shilmaydi.</span></div>`:''}
  <div style="display:flex;flex-direction:column;gap:12px;margin-top:14px">
  ${R.secs.map(sec=>`<div class="sm-sec"><div class="sm-sec-h"><b>${sec.title}</b><span class="num">${fmt(sec.mat+sec.wk+sec.lp)} so‘m</span></div>
    ${sec.items.map(it=>{ const p = PM[it.cur], alt = altsOf(it.pid).length>1;
      return `<div class="sr ${it.on?'':'off'}"><input type="checkbox" data-act="smon" data-key="${it.key}" ${it.on?'checked':''} aria-label="Savatga qo‘shish">
        <div><div class="n">${p.name}</div><div class="q num">${fmtQ(it.qty)} ${p.unit} × ${fmt(it.price)} so‘m · ${baseOf(it.base).short}</div><div class="nt">${it.note}</div>
        <div class="tags">${it.unconf?'<span class="tg warn">Narx tasdiqlanmagan</span>':''}${alt?'<span class="tg gray">Variantlar bor</span>':''}</div>
        <button class="vb" data-act="smvar" data-key="${it.key}" data-pid="${it.pid}">Narx va variantlarni solishtirish ${ic('right',13,2.2)}</button></div>
        <div class="tt num">${fmt(it.total)}</div></div>`; }).join('')}
    ${sec.lump.map(l=>`<div class="sr"><span></span><div><div class="n">${l.name}</div><div class="q num">${fmtQ(l.qty)} ${l.unit} × ${fmt(l.rate)} so‘m</div><div class="tags"><span class="tg warn">Katalogda yo‘q · taxminiy narx</span></div></div><div class="tt num">${fmt(l.qty*l.rate)}</div></div>`).join('')}
    ${st.sm.works&&sec.work.length?`<div class="wk-h">Ishlar</div>${sec.work.map(w=>`<div class="sr wk"><span></span><div><div class="n">${w.name}</div><div class="q num">${fmtQ(w.qty)} ${w.unit} × ${fmt(w.rate)} so‘m</div></div><div class="tt num">${fmt(w.qty*w.rate)}</div></div>`).join('')}`:''}
  </div>`).join('')}
  </div>
  <details class="how2" style="margin-top:12px"><summary>Qanday hisoblandi?</summary><ul>
    <li>Devor yuzasi pol maydoni va xonalar sonidan: har bir xona perimetri × shift balandligi, eshik va derazalar uchun 15% ayirilgan.</li>
    <li>Sarf me’yorlari: umumiy qurilish me’yorlari (ShNQ/KMK) va ishlab chiqaruvchilar ko‘rsatkichlari. Har bir qatorda formula ko‘rsatilgan.</li>
    <li>Hammom 2,0×2,2 m deb olingan. Laminat va kafelga kesish uchun 7–10%, oboiga naqsh moslash uchun 15% zaxira qo‘shilgan.</li>
    <li>Narxlar: har bir material uchun eng arzon tasdiqlangan baza. Bazani yoki variantni qatorda o‘zgartirishingiz mumkin.</li>
    <li>Ish haqi Toshkentdagi o‘rtacha usta narxlari bo‘yicha. Natija taxminiy (±10–15%); yakuniy hajmni usta o‘lchovdan keyin tasdiqlaydi.</li>
  </ul></details>
  <div class="sm-bar"><div><small>Taxminiy smeta</small><b class="num">${fmtM(R.total)} so‘m</b></div><button class="btn pri sm" data-act="smcart">Savatga</button></div>`;
}
V.smeta = () => `${ph('Ta’mir smetasi','Ichki pardoz: materiallar miqdori, katalog narxlari va ishlar qiymati')}
  <div class="seg sm-mode" role="group" aria-label="Smeta turi">${[['calc','Kalkulyator'],['3d','3D smeta']].map(([v,n])=>`<button data-act="smmode" data-v="${v}" aria-pressed="${st.smMode===v}">${n}</button>`).join('')}</div>
  ${st.smMode==='3d' ? '<div id="smeta3d"></div>' : `<div class="sm-wrap"><div class="sm-form" id="smf">${smForm()}</div><div class="sm-res" id="smr">${smRes()}</div></div>`}`;

/* ---- USTALAR ---- */
function ucard(m){ return `<button class="uc" data-act="usta" data-id="${m.id}"><div class="uc-top"><span class="av">${m.ini}</span><div><b>${m.name} ${m.ver?`<span class="ver" title="Tekshirilgan">${ic('check',10,3)}</span>`:''}</b><small>${SPECS[m.spec]} · ${m.dist}</small></div></div>
  <div class="uc-stats"><span>${star(12)} ${String(m.r).replace('.',',')} (${m.rv})</span><span>${ic('clock',13)} ${m.exp} yil</span><span>${ic('check',13)} ${m.jobs} ta ish</span></div>
  <div class="uc-price"><b>${m.from}</b>${ic('right',16)}</div></button>`; }
V.ustalar = () => {
  const L = MASTERS.filter(m => (st.uspec==='all'||m.spec===st.uspec) && (!st.q.trim() || norm(m.name+' '+SPECS[m.spec]+' '+m.dist).includes(norm(st.q.trim()))));
  return `${ph('Ustalar va xizmatlar','Tekshirilgan ustalar va brigadalar')}
  <div class="seg" style="margin-bottom:12px;max-width:420px"><button data-act="utab" data-v="ustalar" aria-pressed="${st.utab==='ustalar'}">Ustalar</button><button data-act="utab" data-v="elonlar" aria-pressed="${st.utab==='elonlar'}">Mening e’lonlarim${st.posts.length?` · ${st.posts.length}`:''}</button></div>
  ${st.utab==='ustalar' ? `
  <a class="tile sm" href="#elon" style="flex-direction:row;align-items:center;gap:12px;min-height:0;margin-bottom:14px;background:var(--ylt)"><span class="ico" style="flex:none">${ic('mega',20)}</span><span style="flex:1"><b style="font-size:14.5px">Kerakli ustani topa olmadingizmi?</b><br><span class="small muted">E’lon bering: ustalar o‘zlari taklif yuboradi</span></span>${ic('right',18)}</a>
  <div class="chips" style="margin-bottom:14px">${[['all','Hammasi'],...Object.entries(SPECS)].map(([k,n])=>`<button class="chip ${st.uspec===k?'on':''}" data-act="uspec" data-spec="${k}">${n}</button>`).join('')}</div>
  <div class="ulist">${L.length?L.map(ucard).join(''):'<div class="empty">Bu yo‘nalishda usta topilmadi</div>'}</div>` : (st.posts.length ? st.posts.map(postCard).join('') : `<div class="empty"><b>Hali e’lon bermagansiz</b>Ish turi, hajm va byudjetni yozing: mos ustalar taklif yuboradi.<br><a class="btn pri" href="#elon">E’lon berish</a></div>`)}`;
};
function postCard(p){
  return `<div class="post"><div class="post-h"><b>${esc(p.title)}</b><span class="tg ${p.resp.length?'ok':'y'}">${p.resp.length?`${p.resp.length} ta taklif`:'Ustalar ko‘rmoqda'}</span></div>
  <div class="kv"><div><small>Ish turi</small><b>${SPECS[p.spec]}</b></div><div><small>Hajm</small><b>${esc(p.vol)}</b></div><div><small>Manzil</small><b>${p.dist}</b></div><div><small>Byudjet</small><b>${p.budget?fmt(p.budget)+' so‘m':'Kelishiladi'}</b></div></div>
  ${p.smeta?`<span class="tg info" style="margin-top:10px">Smeta biriktirilgan: materiallar hisoblangan</span>`:''}
  ${p.resp.map(r=>{ const m = MASTERS.find(x=>x.id===r.id); return `<div class="resp"><span class="av">${m.ini}</span><div><b>${m.name}</b> ${star(11)} ${String(m.r).replace('.',',')}<br><span class="muted">${r.text}</span></div><button class="btn navy sm" data-act="usta" data-id="${m.id}">Ko‘rish</button></div>`; }).join('')}
  ${p.resp.length?'<p class="small muted" style="margin:8px 0 0">Prototip: javoblar namuna sifatida ko‘rsatilmoqda.</p>':''}</div>`;
}
V.elon = () => {
  const has = !!st.smLast || true;
  return `${ph('E’lon berish','Kerakli ustani e’lon orqali toping')}
  <form class="sm-form" data-role="elon" style="max-width:640px">
    <div class="sm-blk"><div class="field"><label for="e-spec">Kim kerak?</label><select class="inp" id="e-spec">${Object.entries(SPECS).map(([k,n])=>`<option value="${k}" ${st.elonSmeta&&k==='suvoqchi'?'selected':''}>${n}</option>`).join('')}</select></div>
      <div class="field"><label for="e-title">Qisqacha sarlavha</label><input class="inp" id="e-title" required value="${st.elonSmeta?`Xonadon ta’miri, ${fmtQ(st.smLast?st.smLast.area:65)} m²`:''}" placeholder="Masalan: hammomga kafel yotqizish"></div>
      <div class="g2"><div class="field"><label for="e-vol">Hajm</label><input class="inp" id="e-vol" value="${st.elonSmeta?fmtQ(st.smLast?st.smLast.area:65)+' m²':''}" placeholder="24 m²"></div>
      <div class="field"><label for="e-dist">Tuman</label><select class="inp" id="e-dist">${DISTRICTS.map(d=>`<option ${d.id===st.loc?'selected':''}>${d.name}</option>`).join('')}</select></div></div>
      <div class="g2"><div class="field"><label for="e-start">Boshlanish</label><select class="inp" id="e-start"><option>Shu hafta</option><option>Keyingi hafta</option><option>1 oy ichida</option><option>Kelishiladi</option></select></div>
      <div class="field"><label for="e-budget">Byudjet, so‘m</label><input class="inp num" id="e-budget" type="number" inputmode="numeric" placeholder="bo‘sh = kelishiladi"></div></div>
      <div class="field"><label for="e-desc">Batafsil</label><textarea class="inp" id="e-desc" placeholder="Nima qilish kerak, material kimdan, qavat va lift bormi"></textarea></div>
      <label class="upl">${ic('photo',22)}<span id="e-fn">Rasm yoki chizma qo‘shing (ixtiyoriy)</span><input type="file" id="e-file" accept="image/*,.pdf" multiple></label>
      <label class="chk"><input type="checkbox" id="e-sm" ${st.elonSmeta?'checked':''}> Smetani biriktirish${st.smLast?` (${fmtM(st.smLast.total)} so‘m, ${fmtQ(st.smLast.area)} m²)`:''}</label>
    </div>
    <button class="btn pri full" type="submit">${ic('mega',18)} E’lonni joylash</button>
    <p class="small muted" style="margin:0">E’lon faqat mos yo‘nalish va tumandagi ustalarga ko‘rinadi. Telefon raqamingiz siz taklifni qabul qilganingizdan keyin ochiladi.</p>
  </form>`;
};

V.top = () => {
  const tabs = [['sold','Eng ko‘p sotilgan'],['pop','Ommabop'],['choice','Xaridorlar tanlovi']];
  const f = {sold:(a,b)=>b.ord-a.ord, pop:(a,b)=>b.rv-a.rv, choice:(a,b)=>(b.r*Math.log(b.rv))-(a.r*Math.log(a.rv))}[st.toptab];
  const L = P.slice().sort(f).slice(0,15);
  return `${ph('TOP mahsulotlar','Toshkent bo‘yicha, oxirgi 7 kun')}
  <div class="chips" style="margin-bottom:10px">${tabs.map(([k,n])=>`<button class="chip ${st.toptab===k?'on':''}" data-act="toptab" data-v="${k}">${n}</button>`).join('')}</div>
  <div>${L.map((p,i)=>`<a class="tr" href="#mahsulot-${p.id}"><span class="no">${i+1}</span><span class="im">${illo(p.il,'')}</span><span><b>${p.name}</b><small>${st.toptab==='sold'?`<span class="fire">${ic('fire',12)} ${fmt(p.ord)} buyurtma</span>`:`${star(11)} ${String(p.r).replace('.',',')} · ${p.rv} sharh`} · ${OFF[p.id].length} bazada</small></span><span class="p num">${fmt(minOffer(p).price)}<br><small style="font-weight:500">so‘m/${p.unit}</small></span></a>`).join('')}</div>`;
};

V.takliflar = () => {
  const tabs = [['chegirma','Chegirmalar'],['aksiya','Aksiyalar'],['yangi','Yangi mahsulotlar'],['mavsum','Mavsumiy']];
  const L = OFFERS.filter(o=>o.t===st.oftab);
  return `${ph('Maxsus takliflar','Do‘konlar va ishlab chiqaruvchilardan')}
  <div class="chips" style="margin-bottom:14px">${tabs.map(([k,n])=>`<button class="chip ${st.oftab===k?'on':''}" data-act="oftab" data-v="${k}">${n}</button>`).join('')}</div>
  <div class="oflist">${L.map(o=>`<a class="ofc ${o.cls}" href="${o.go}"><div><span class="adlab" style="opacity:.65">${o.ad}</span><h3>${o.h}</h3><p>${o.p}</p><span class="btn">Ko‘rish ${ic('arrow',14,2.2)}</span></div><div class="art">${illo(o.il,'')}</div></a>`).join('')}</div>
  <section class="sec adsell"><b>Do‘kon yoki ishlab chiqaruvchimisiz?</b><span class="small muted">Mahsulotingizni pullik reklama joylarida ko‘rsating. Reklama har doim «Reklama» belgisi bilan chiqadi.</span>
    <div class="slots"><div><b>Bosh banner</b>karusel, 1-o‘rin</div><div><b>Katalog</b>bo‘lim boshida</div><div><b>Tovarlar</b>lentada kartochka</div></div>
    <button class="btn navy sm" data-act="noop" style="align-self:flex-start;margin-top:6px">Sotuvchi kabinetida sozlash</button></section>`;
};

V.sevimlilar = () => {
  const L = P.filter(p=>st.fav.has(p.id));
  return `${ph('Sevimlilar', `${L.length} ta mahsulot`)}${L.length?`<div class="grid">${L.map(p=>pcard(p)).join('')}</div>`:`<div class="empty"><b>Hali sevimli yo‘q</b>Mahsulotdagi yurakchani bosing.<br><a class="btn sec" href="#katalog">Katalog</a></div>`}`;
};

V.bazalar = () => `${ph('Bazalar va skladlar','Toshkent bozorlaridagi STROY skladlari')}
  <div class="steps4"><div><span><b>Mahsulot va bazani tanlaysiz</b><small>Har bir bozorda o‘z narxi va tayyor bo‘lish vaqti</small></span></div><div><span><b>Do‘kon tasdiqlaydi</b><small>15 daqiqa ichida, so‘ng tovarni bozordagi skladga olib keladi</small></span></div><div><span><b>Skladda tekshiriladi</b><small>Miqdor va sifat qabulda sanaladi</small></span></div><div><span><b>Olib ketasiz yoki yetkazamiz</b><small>Kod bilan skladdan yoki obyektgacha</small></span></div></div>
  <section class="sec"><div class="sec-h"><div><h2>Bazalar</h2><p>Masofa: ${distOf().name} tumanidan</p></div><button class="more" data-act="loc">Manzilni o‘zgartirish</button></div>
  <div class="bgrid">${BASES.map(b=>`<div class="bcard"><div class="bcard-h"><i>${ic('wh',22)}</i><div><b>${b.name}</b><small>${km(b)} km · ${b.stores} ta do‘kon · ${P.filter(p=>OFF[p.id].some(o=>o.base===b.id)).length} ta mahsulot</small></div></div>
    <div class="small muted">${ic('pin',13)} ${b.addr}<br>${ic('clock',13)} ${b.hours}</div>
    <button class="btn sec sm" data-act="basecat" data-base="${b.id}" style="align-self:flex-start">Shu bazadagi tovarlar ${ic('right',15)}</button></div>`).join('')}</div>
  <p class="small muted" style="margin-top:10px">Prototip: bozorlar va manzillar namuna sifatida.</p></section>`;

/* ===================== SHELL ===================== */
/* ===================== ACCOUNT: auth, profile, settings ===================== */
Object.assign(st, {
  user:null,
  auth:{step:'phone', phone:'', sec:59, type:'shaxs', next:null},
  addrs:[{id:1, label:'Uy', dist:'chilonzor', text:'Chilonzor, 9-kvartal, 14-uy, 32-xonadon', note:'4-qavat, lift bor', def:true},
         {id:2, label:'Obyekt', dist:'yangihayot', text:'Yangihayot, Sputnik-2 mahallasi, 7-uy', note:'Yuk mashinasi kira oladi', def:false}],
  cards:[{id:1, kind:'Uzcard', num:'8600 •••• •••• 4417', exp:'08/28', def:true}],
  smetas:[{id:1, title:'Kvartira ta’miri, 65 m²', date:'5-noyabr', sm:{...SM_DEFAULT}, smo:{}},
          {id:2, title:'Hammom va oshxona', date:'28-oktyabr', sm:{...SM_DEFAULT, S:12, rooms:2, level:'sement', screed:false, floor:'none', door:false, works:true}, smo:{}}],
  notif:[
    {id:1, ic:'truck', t:'Buyurtma №1052 yo‘lda', x:'Isuzu, 5 t · haydovchi taxminan 40 daqiqada yetib boradi', time:'12 daqiqa oldin', read:false, go:'#buyurtmalar'},
    {id:2, ic:'tag', t:'Smetangizdagi 2 ta mahsulot arzonladi', x:'Akril bo‘yoq va laminat · 184 000 so‘m tejaysiz', time:'Bugun, 09:10', read:false, go:'#smetalarim'},
    {id:3, ic:'mega', t:'Hafta aksiyasi: kafel kleyi 50% arzon', x:'Kafel House · Yangiobod skladi', time:'Kecha', read:true, go:'#takliflar'},
    {id:4, ic:'check', t:'Buyurtma №1047 olib ketildi', x:'Sergeli skladi · sharh qoldirishingiz mumkin', time:'2-noyabr', read:true, go:'#buyurtmalar'}],
  set:{lang:'uz', push:true, sms:true, promo:false, email:false},
  reviewed:new Set(), confirmDel:false, rv:null,
});
const DEMO_PHONE = '901234567';
const ACCT_KEYS = ['orders','smetas','addrs','cards','notif','posts'];
const DEMO_SNAP = JSON.stringify(Object.fromEntries(ACCT_KEYS.map(k=>[k, st[k]])));
const ACCTS = {};
function saveAcct(){ if(st.user) ACCTS[st.user.phone] = {user:st.user, ...Object.fromEntries(ACCT_KEYS.map(k=>[k, st[k]]))}; }
const PROF = ['buyurtma','tayyor','profil','profil-tahrir','manzillar','kartalar','smetalarim','bildirishnomalar','sozlamalar','yordam','kompaniya','kirish','buyurtmalar','sevimlilar'];
const UTYPE = {shaxs:'Jismoniy shaxs', kompaniya:'Kompaniya · B2B', usta:'Usta'};
const unread = () => st.notif.filter(n=>!n.read).length;
const ini = name => String(name).trim().split(/\s+/).map(w=>w[0]||'').join('').slice(0,2).toUpperCase();
const fmtLocal = d => [d.slice(0,2), d.slice(2,5), d.slice(5,7), d.slice(7,9)].filter(Boolean).join(' ');
const fmtPhone = d => `+998 ${d.slice(0,2)} ${d.slice(2,5)}-${d.slice(5,7)}-${d.slice(7,9)}`;
const dname = id => (DISTRICTS.find(x=>x.id===id)||DISTRICTS[0]).name;
const nearestBase = id => { const d = DISTRICTS.find(x=>x.id===id); return BASES.slice().sort((a,b)=>Math.hypot(a.x-d.x,a.y-d.y)-Math.hypot(b.x-d.x,b.y-d.y))[0]; };
const kmFrom = (id, b) => { const d = DISTRICTS.find(x=>x.id===id); return Math.max(2, Math.round(Math.hypot(b.x-d.x, b.y-d.y)*1.3)); };
function needAuth(next){ if(st.user) return false; st.auth = {step:'phone', phone:'', sec:59, type:'shaxs', next}; go('kirish'); setTimeout(()=>toast('Davom etish uchun tizimga kiring'), 50); return true; }
const guest = (title) => `${ph(title)}<div class="guest"><i>${ic('user',26)}</i><b style="font-size:17px">Tizimga kiring</b><p class="small muted" style="margin:0;max-width:36ch">Buyurtmalar, smetalar, manzillar va kartalar hisobingizda saqlanadi.</p><button class="btn pri" data-act="login">Kirish yoki ro‘yxatdan o‘tish</button></div>`;
const mrow = (href, icn, title, sub='', extra='') => `<a class="mr" href="${href}"><i>${ic(icn,19)}</i><span><b>${title}</b>${sub?`<small>${sub}</small>`:''}</span>${extra}${ic('right',16)}</a>`;
const mbtn = (act, icn, title, sub='', cls='') => `<button class="mr ${cls}" data-act="${act}"><i>${ic(icn,19)}</i><span><b>${title}</b>${sub?`<small>${sub}</small>`:''}</span>${ic('right',16)}</button>`;
const srow = (n, s=12) => `<span class="srow">${[1,2,3,4,5].map(i=>`<span style="display:inline-flex;opacity:${i<=n?1:.25}">${star(s)}</span>`).join('')}</span>`;
function smTotal(x){ const sv = st.sm, so = st.smo; st.sm = {...x.sm}; st.smo = x.smo || {}; const r = calcSmeta(); st.sm = sv; st.smo = so; return r; }

/* ---- auth ---- */
let authTimer;
function startAuthTimer(){
  clearInterval(authTimer); st.auth.sec = 59;
  authTimer = setInterval(()=>{
    st.auth.sec = Math.max(0, st.auth.sec-1);
    const el = $('au-timer'); if(!el){ clearInterval(authTimer); return; }
    el.innerHTML = st.auth.sec ? `Kodni qayta yuborish: 0:${String(st.auth.sec).padStart(2,'0')}` : `<button type="button" class="lnk" data-act="au-resend">Kodni qayta yuborish</button>`;
    if(!st.auth.sec) clearInterval(authTimer);
  }, 1000);
}
V.kirish = () => {
  if(st.user) return V.profil();
  const a = st.auth, order = ['phone','code','setup'], k = order.indexOf(a.step);
  const steps = `<div class="au-steps" aria-hidden="true">${order.map((_,i)=>`<i class="${i<=k?'on':''}"></i>`).join('')}</div>`;
  let b = '';
  if(a.step==='phone') b = `<div><h1>Kirish yoki ro‘yxatdan o‘tish</h1><p class="muted" style="margin:6px 0 0">Telefon raqamingizga SMS kod yuboramiz</p></div>
    <form class="au-form" data-role="au-phone" novalidate>
      <div class="field"><label for="au-phone">Telefon raqam</label><div class="ph-inp"><b>+998</b><input id="au-phone" type="tel" inputmode="numeric" autocomplete="tel-national" placeholder="90 123 45 67" value="${fmtLocal(a.phone||'')}"></div></div>
      <label class="chk small"><input type="checkbox" id="au-terms" checked> <span>Foydalanish shartlari va maxfiylik siyosatiga roziman</span></label>
      <p class="err" id="au-err" hidden></p>
      <button class="btn pri full" type="submit" id="au-send" ${(a.phone||'').length===9?'':'disabled'}>Kod olish</button>
    </form>
    <div class="or">yoki</div>
    <div class="g2"><button class="btn line" data-act="noop">${ic('send',18)} Telegram</button><button class="btn line" data-act="noop">${ic('shield',18)} OneID</button></div>
    <div class="note">${ic('info',18)}<span>Prototip: <b>90 123 45 67</b> mavjud hisob sifatida ochiladi, boshqa raqamlar ro‘yxatdan o‘tishga o‘tadi.</span></div>`;
  if(a.step==='code') b = `<div><h1>SMS kodni kiriting</h1><p class="muted" style="margin:6px 0 0">Kod <b>${fmtPhone(a.phone)}</b> raqamiga yuborildi. <button type="button" class="lnk" data-act="au-edit">O‘zgartirish</button></p></div>
    <form class="au-form" data-role="au-code" novalidate>
      <div class="otp">${[0,1,2,3,4].map(i=>`<input type="text" inputmode="numeric" autocomplete="${i?'off':'one-time-code'}" maxlength="1" data-otp="${i}" aria-label="${i+1}-raqam">`).join('')}</div>
      <p class="small muted" id="au-timer" style="margin:0">${a.sec?`Kodni qayta yuborish: 0:${String(a.sec).padStart(2,'0')}`:`<button type="button" class="lnk" data-act="au-resend">Kodni qayta yuborish</button>`}</p>
      <p class="err" id="au-err" hidden></p>
      <button class="btn pri full" type="submit">Tasdiqlash</button>
    </form>
    <div class="note">${ic('info',18)}<span>Prototip: SMS yuborilmaydi, istalgan 5 ta raqamni kiriting.</span></div>`;
  if(a.step==='setup') b = `<div><h1>Tanishib olaylik</h1><p class="muted" style="margin:6px 0 0">Bu ma’lumotlar buyurtma va hisob-fakturalarda ishlatiladi</p></div>
    <form class="au-form" data-role="au-setup" novalidate>
      <div class="field"><label for="au-name">Ism va familiya</label><input class="inp" id="au-name" autocomplete="name" value="${esc(a.name||'')}" placeholder="Masalan: Aziz Karimov"></div>
      <div class="field"><span>Kim sifatida foydalanasiz?</span><div class="opts">${[['shaxs','Jismoniy shaxs','O‘z uyim yoki kvartiram uchun'],['kompaniya','Kompaniya yoki pudratchi','Hisob-faktura, QQS, hajmli xarid'],['usta','Usta','Material xaridi va keyinroq usta profili']].map(([v,t,x])=>`<div class="opt ${a.type===v?'on':''}" role="radio" tabindex="0" aria-checked="${a.type===v}" data-act="au-type" data-v="${v}"><span class="rd"></span><span><b>${t}</b><small>${x}</small></span><span></span></div>`).join('')}</div></div>
      ${a.type==='kompaniya'?`<div class="g2"><div class="field"><label for="au-cname">Kompaniya nomi</label><input class="inp" id="au-cname" value="${esc(a.cname||'')}" placeholder="«Qurilish Servis» MChJ"></div><div class="field"><label for="au-stir">STIR</label><input class="inp num" id="au-stir" inputmode="numeric" maxlength="9" value="${esc(a.stir||'')}" placeholder="9 ta raqam"></div></div>`:''}
      ${a.type==='usta'?`<div class="field"><label for="au-spec">Mutaxassislik</label><select class="inp" id="au-spec">${Object.entries(SPECS).map(([v,n])=>`<option value="${v}">${n}</option>`).join('')}</select></div>`:''}
      <div class="field"><label for="au-dist">Tuman</label><select class="inp" id="au-dist">${DISTRICTS.map(d=>`<option value="${d.id}" ${d.id===st.loc?'selected':''}>${d.name}</option>`).join('')}</select></div>
      <label class="chk small"><input type="checkbox" id="au-promo"> <span>Aksiya va chegirmalar haqida SMS olaman</span></label>
      <p class="err" id="au-err" hidden></p>
      <button class="btn pri full" type="submit">Ro‘yxatdan o‘tishni yakunlash</button>
    </form>`;
  return `<div class="au">${a.step!=='phone'?`<button class="back" data-act="au-back" aria-label="Orqaga" style="width:40px;height:40px;border-radius:12px;border:1px solid var(--line);background:#fff;display:grid;place-items:center">${ic('left',20,2.2)}</button>`:''}
    <div style="display:flex;align-items:center;gap:9px">${MARK(40)}<span style="font:900 32px var(--f-logo);font-stretch:66%;text-transform:uppercase;line-height:.8">Stroy</span></div>${steps}${b}</div>`;
};
function auErr(msg){ const e = $('au-err'); if(e){ e.textContent = msg; e.hidden = !msg; } }
function saveAuthFields(){ ['name','cname','stir'].forEach(k=>{ const el = $('au-'+k); if(el) st.auth[k] = el.value; }); }
function finishAuth(user, isNew){
  const saved = ACCTS[user.phone];
  if(saved){ user = saved.user; ACCT_KEYS.forEach(k=>st[k] = saved[k]); }
  else if(user.phone===DEMO_PHONE){ Object.assign(st, JSON.parse(DEMO_SNAP)); }
  else { st.orders = []; st.smetas = []; st.addrs = []; st.cards = []; st.posts = []; st.notif = [{id:1, ic:'check', t:'Xush kelibsiz!', x:'Birinchi buyurtmaga yetkazish bepul (1 000 000 so‘mdan yuqori)', time:'Hozir', read:false, go:'#takliflar'}]; }
  st.user = user; st.co.name = user.name; st.co.phone = fmtPhone(user.phone);
  const nx = st.auth.next || 'profil';
  clearInterval(authTimer); st.auth = {step:'phone', phone:'', sec:59, type:'shaxs', next:null};
  go(nx); toast(isNew ? `Xush kelibsiz, ${user.name.split(' ')[0]}!` : `Qaytganingiz bilan, ${user.name.split(' ')[0]}!`);
}

/* ---- profile hub ---- */
V.profil = () => {
  const u = st.user;
  if(!u) return `<div class="ph"><div><h1>Profil</h1></div></div>
    <div class="guest"><span style="display:flex">${MARK(52)}</span><b style="font-size:19px">STROY’ga xush kelibsiz</b>
      <ul class="ben">${['Buyurtma holatini kuzatish','Smetalarni saqlash va qayta ochish','Ustalarga e’lon berish va takliflar olish','Manzil va kartalarni saqlash'].map(x=>`<li>${ic('check',18,2.4)}${x}</li>`).join('')}</ul>
      <button class="btn pri full" data-act="login" style="max-width:340px">Kirish yoki ro‘yxatdan o‘tish</button></div>
    <div class="pf-groups"><div class="menu">${mrow('#sozlamalar','globe','Til va sozlamalar','O‘zbekcha')}${mrow('#yordam','help','Yordam','Savol-javob va qo‘llab-quvvatlash')}${mrow('#bazalar','wh','Bazalar va skladlar','Qanday ishlaydi')}${mbtn('noop','store','Do‘kon ochish','Sotuvchi kabineti')}</div></div>`;
  const act = st.orders.filter(o=>o.status>=0&&o.status<4);
  const defA = st.addrs.find(a=>a.def) || st.addrs[0];
  return `<div class="pf-top"><div class="pf-head"><span class="pf-av">${ini(u.name)}</span><div style="min-width:0"><h1>${esc(u.name)}</h1><small>${fmtPhone(u.phone)} <span class="tg y">${UTYPE[u.type]}</span></small></div><a class="ib" href="#profil-tahrir" aria-label="Profilni tahrirlash">${ic('edit',19)}</a></div>
    <div class="pf-stats"><a href="#buyurtmalar"><b class="num">${st.orders.length}</b><span>Buyurtma</span></a><a href="#smetalarim"><b class="num">${st.smetas.length}</b><span>Smeta</span></a><a href="#ustalar" data-act="myposts"><b class="num">${st.posts.length}</b><span>E’lon</span></a><a href="#sevimlilar"><b class="num">${st.fav.size}</b><span>Sevimli</span></a></div></div>
  ${act.length?`<a class="active-ord" href="#buyurtmalar"><i>${ic('truck',20)}</i><span><b>Faol buyurtma №${act[0].no}</b>${STEPS(act[0].mode)[act[0].status]} · ${baseOf(act[0].base).short} skladi</span>${ic('right',16)}</a>`:''}
  <div class="pf-groups">
    <div class="menu"><h3>Xaridlar</h3>${mrow('#buyurtmalar','box','Buyurtmalarim', act.length?`${act.length} ta jarayonda`:'Tarix va qayta buyurtma')}${mrow('#smetalarim','calc','Saqlangan smetalar', st.smetas.length?`${st.smetas.length} ta smeta`:'Hali yo‘q')}${mbtn('myposts','mega','Mening e’lonlarim', st.posts.length?`${st.posts.length} ta e’lon`:'Ustalarga e’lon bering')}${mrow('#sevimlilar','heart','Sevimlilar', `${st.fav.size} ta mahsulot`)}</div>
    <div class="menu"><h3>Hisob</h3>${mrow('#manzillar','pin','Manzillarim', defA?esc(defA.text):'Yetkazish manzilini qo‘shing')}${mrow('#kartalar','card','To‘lov kartalari', st.cards.length?st.cards.map(c=>`${c.kind} •••• ${c.num.slice(-4)}`).join(', '):'Uzcard yoki Humo qo‘shing')}${mrow('#kompaniya','building','Kompaniya ma’lumotlari', u.company?`${esc(u.company.name)} · ${u.company.status}`:'Hisob-faktura va QQS uchun')}${mrow('#bildirishnomalar','bell','Bildirishnomalar', unread()?`${unread()} ta o‘qilmagan`:'Hammasi o‘qilgan', unread()?`<span class="cnt">${unread()}</span>`:'')}</div>
    <div class="menu"><h3>Boshqa</h3>${mrow('#sozlamalar','gear','Sozlamalar','Til va xabarnomalar')}${mrow('#yordam','help','Yordam','Savol-javob, qo‘ng‘iroq, Telegram')}${mbtn('noop','helmet','Usta sifatida ishlash','Xizmatlaringizni joylang')}${mbtn('noop','store','Do‘kon ochish','Sotuvchi kabineti')}${mbtn('logout','logout','Chiqish','','danger')}</div>
  </div>`;
};
V['profil-tahrir'] = () => { const u = st.user; return `${ph('Profilni tahrirlash')}
  <form class="sm-form" data-role="pf-edit" style="max-width:560px" novalidate><div class="sm-blk">
    <div style="display:flex;align-items:center;gap:14px"><span class="pf-av">${ini(u.name)}</span><button type="button" class="btn sec sm" data-act="noop">${ic('photo',16)} Rasm yuklash</button></div>
    <div class="field"><label for="pf-name">Ism va familiya</label><input class="inp" id="pf-name" value="${esc(u.name)}" autocomplete="name"></div>
    <div class="field"><label for="pf-phone">Telefon</label><div style="display:flex;gap:8px"><input class="inp" id="pf-phone" value="${fmtPhone(u.phone)}" disabled><button type="button" class="btn sec" data-act="noop">O‘zgartirish</button></div></div>
    <div class="field"><label for="pf-email">Email (ixtiyoriy)</label><input class="inp" id="pf-email" type="email" value="${esc(u.email||'')}" placeholder="hisob-fakturalar uchun"></div>
    <div class="field"><label for="pf-type">Hisob turi</label><select class="inp" id="pf-type">${Object.entries(UTYPE).map(([k,n])=>`<option value="${k}" ${u.type===k?'selected':''}>${n}</option>`).join('')}</select></div>
    <div class="field"><label for="pf-dist">Tuman</label><select class="inp" id="pf-dist">${DISTRICTS.map(d=>`<option value="${d.id}" ${d.id===st.loc?'selected':''}>${d.name}</option>`).join('')}</select></div>
    <p class="err" id="pf-err" hidden></p>
  </div><button class="btn pri full" type="submit">Saqlash</button></form>`; };

/* ---- addresses ---- */
V.manzillar = () => `${ph('Manzillarim','Yetkazish uchun saqlangan manzillar')}
  ${st.addrs.length?`<div class="bgrid">${st.addrs.map(a=>{ const b = nearestBase(a.dist); return `<div class="addr ${a.def?'def':''}"><div class="addr-h"><b>${esc(a.label)}</b>${a.def?'<span class="tg navy">Asosiy</span>':''}<span class="tg gray">${dname(a.dist)} tumani</span></div>
    <div class="small">${esc(a.text)}</div>${a.note?`<div class="small muted">${esc(a.note)}</div>`:''}
    <div class="small muted vstat">${ic('wh',14)} Eng yaqin baza: ${b.short} · ${kmFrom(a.dist,b)} km</div>
    <div class="acts2">${a.def?'':`<button class="lnk" data-act="addrdef" data-id="${a.id}">Asosiy qilish</button>`}<button class="lnk" data-act="addredit" data-id="${a.id}">Tahrirlash</button><button class="lnk" data-act="addrdel" data-id="${a.id}" style="color:var(--red)">O‘chirish</button></div></div>`; }).join('')}</div>`
  :`<div class="empty"><b>Manzil yo‘q</b>Obyekt yoki uy manzilini qo‘shing: yetkazish narxi shundan hisoblanadi.</div>`}
  <button class="btn pri" data-act="addrnew" style="margin-top:14px">${ic('plus',18,2.2)} Yangi manzil</button>`;
function addrSheet(a){
  openSheet(`${sheetH(a?'Manzilni tahrirlash':'Yangi manzil','Yetkazish narxi tuman va bazagacha masofadan hisoblanadi')}
  <form class="sm-form" data-role="addr" data-id="${a?a.id:''}" novalidate>
    <div class="g2"><div class="field"><label for="ad-label">Nomi</label><select class="inp" id="ad-label">${['Uy','Ish','Obyekt','Boshqa'].map(l=>`<option ${(a?a.label:'Uy')===l?'selected':''}>${l}</option>`).join('')}</select></div>
    <div class="field"><label for="ad-dist">Tuman</label><select class="inp" id="ad-dist">${DISTRICTS.map(d=>`<option value="${d.id}" ${(a?a.dist:st.loc)===d.id?'selected':''}>${d.name}</option>`).join('')}</select></div></div>
    <div class="field"><label for="ad-text">Ko‘cha, uy, xonadon</label><input class="inp" id="ad-text" value="${a?esc(a.text):''}" placeholder="Chilonzor, 9-kvartal, 14-uy"></div>
    <div class="field"><label for="ad-note">Mo‘ljal va izoh</label><input class="inp" id="ad-note" value="${a?esc(a.note):''}" placeholder="Qavat, lift, mashina kira oladimi"></div>
    <label class="chk"><input type="checkbox" id="ad-def" ${!a||a.def?'checked':''}> Asosiy manzil qilish</label>
    <button type="button" class="btn sec" data-act="noop">${ic('pin',18)} Xaritada belgilash</button>
    <p class="err" id="ad-err" hidden></p>
    <button class="btn pri full" type="submit">Saqlash</button>
  </form>`);
}
function addrBlock(G, d){
  if(!G.some(g=>g.ship.mode==='deliv')) return '';
  if(st.user && st.addrs.length){
    const sel = st.co.addrId || (st.addrs.find(a=>a.def)||st.addrs[0]).id;
    return `<div class="card" style="margin-bottom:12px"><h3 style="font-size:16px;margin-bottom:10px">Yetkazish manzili</h3><div class="opts">${st.addrs.map(a=>`<div class="opt ${a.id===sel?'on':''}" role="radio" tabindex="0" aria-checked="${a.id===sel}" data-act="coaddr" data-id="${a.id}"><span class="rd"></span><span><b>${esc(a.label)} · ${dname(a.dist)} tumani</b><small>${esc(a.text)}${a.note?' · '+esc(a.note):''}</small></span><span></span></div>`).join('')}</div><button class="lnk" data-act="addrnew" style="margin-top:12px">+ Yangi manzil</button></div>`;
  }
  return `<div class="card" style="margin-bottom:12px"><div class="field"><label for="addr">Obyekt manzili</label><input class="inp" id="addr" value="${esc(st.co.addr)}" placeholder="${d.name} tumani, ko‘cha, uy"></div></div>`;
}

/* ---- cards ---- */
V.kartalar = () => `${ph('To‘lov kartalari','Uzcard va Humo')}
  ${st.cards.length?`<div class="cardsl">${st.cards.map(c=>`<div><div class="paycard ${c.kind==='Humo'?'hu':'uz'}"><div style="display:flex;justify-content:space-between;align-items:center;position:relative;z-index:1"><span class="chip2"></span><span class="k">${c.kind.toUpperCase()}</span></div><div class="n">${c.num}</div><div style="display:flex;justify-content:space-between;gap:10px"><small>${esc(st.user.name).toUpperCase()}</small><small>${c.exp}</small></div></div>
    <div class="acts2">${c.def?'<span class="tg navy">Asosiy karta</span>':`<button class="lnk" data-act="carddef" data-id="${c.id}">Asosiy qilish</button>`}<button class="lnk" data-act="carddel" data-id="${c.id}" style="color:var(--red)">O‘chirish</button></div></div>`).join('')}</div>`
  :`<div class="empty"><b>Karta qo‘shilmagan</b>Saqlangan karta bilan buyurtmani bir bosishda to‘laysiz.</div>`}
  <button class="btn pri" data-act="cardnew" style="margin-top:16px">${ic('plus',18,2.2)} Karta qo‘shish</button>
  <div class="note" style="margin-top:14px;max-width:560px">${ic('shield',18)}<span>Karta ma’lumotlari to‘lov tizimida saqlanadi. STROY to‘liq raqamni ko‘rmaydi va saqlamaydi.</span></div>`;
function cardSheet(){
  openSheet(`${sheetH('Karta qo‘shish','Uzcard (8600) yoki Humo (9860)')}
  <form class="sm-form" data-role="card" novalidate>
    <div class="field"><label for="cd-num">Karta raqami</label><input class="inp num" id="cd-num" inputmode="numeric" autocomplete="cc-number" placeholder="8600 0000 0000 0000" style="font-size:17px;letter-spacing:.04em"></div>
    <div class="g2"><div class="field"><label for="cd-exp">Amal qilish muddati</label><input class="inp num" id="cd-exp" inputmode="numeric" autocomplete="cc-exp" placeholder="OO/YY"></div><div></div></div>
    <p class="err" id="cd-err" hidden></p>
    <button class="btn pri full" type="submit">Qo‘shish</button>
    <p class="small muted" style="margin:0">Karta egasining telefoniga tasdiqlash SMS keladi (prototipda yuborilmaydi).</p>
  </form>`);
}

/* ---- saved estimates ---- */
V.smetalarim = () => `${ph('Saqlangan smetalar','Ochib o‘zgartirish yoki savatga qo‘shish mumkin')}
  ${st.smetas.length?`<div class="bgrid">${st.smetas.map(x=>{ const r = smTotal(x); return `<div class="smc"><div class="smc-h"><div><b>${esc(x.title)}</b><div class="small muted">${x.date} · ${fmtQ(r.area)} m² · ${r.secs.length} bo‘lim</div></div><span class="tg gray">${x.sm.wallf==='oboi'?'Oboi':'Bo‘yoq'} · ${x.sm.floor==='laminat'?'Laminat':x.sm.floor==='kafel'?'Keramogranit':'Polsiz'}</span></div>
    <div class="big num">${fmt(r.total)} so‘m</div><div class="small muted">Materiallar ${fmtM(r.mat)} · ishlar ${fmtM(r.wrk)} · narxlar bugungi katalog bo‘yicha</div>
    <div class="acts2"><button class="btn navy sm" data-act="smopen" data-id="${x.id}">Ochish</button><button class="lnk" data-act="smdel" data-id="${x.id}" style="color:var(--red)">O‘chirish</button></div></div>`; }).join('')}</div>`
  :`<div class="empty"><b>Saqlangan smeta yo‘q</b>Smetani hisoblang va «Smetani saqlash» tugmasini bosing.<br><a class="btn pri" href="#smeta">Smeta hisoblash</a></div>`}`;

/* ---- notifications ---- */
V.bildirishnomalar = () => `${ph('Bildirishnomalar', unread()?`${unread()} ta o‘qilmagan`:'Hammasi o‘qilgan')}
  ${unread()?`<button class="lnk" data-act="readall" style="margin-bottom:12px">Hammasini o‘qilgan deb belgilash</button>`:''}
  ${st.notif.length?`<div class="ntl">${st.notif.map(n=>`<button class="ntf ${n.read?'':'unread'}" data-act="notif" data-id="${n.id}"><i>${ic(n.ic,19)}</i><span><b>${n.t}</b><small>${n.x}</small></span><em>${n.time}</em></button>`).join('')}</div>`:`<div class="empty"><b>Bildirishnoma yo‘q</b></div>`}`;

/* ---- settings ---- */
const tglRow = (k, t, x) => `<label class="mr" style="cursor:pointer"><span><b>${t}</b><small>${x}</small></span><span class="tgl"><input type="checkbox" data-set="${k}" ${st.set[k]?'checked':''} aria-label="${t}"><span></span></span></label>`;
V.sozlamalar = () => `${ph('Sozlamalar')}
  <div class="pf-groups" style="margin-top:0">
  <div class="menu"><h3>Til</h3><div style="padding:4px 14px 14px"><div class="seg">${[['uz','O‘zbekcha'],['kr','Ўзбекча'],['ru','Русский']].map(([k,n])=>`<button data-act="lang" data-v="${k}" aria-pressed="${st.set.lang===k}">${n}</button>`).join('')}</div></div></div>
  <div class="menu"><h3>Xabarnomalar</h3>${tglRow('push','Buyurtma holati','Ilovada push-xabarnoma')}${tglRow('sms','SMS xabarlar','Kod va muhim o‘zgarishlar')}${tglRow('promo','Aksiya va chegirmalar','Haftasiga 1–2 marta')}${tglRow('email','Hisob-faktura emailga','Kompaniyalar uchun')}</div>
  <div class="menu"><h3>Ilova</h3>${mrow('#yordam','help','Yordam')}${mbtn('noop','doc','Foydalanish shartlari')}${mbtn('noop','shield','Maxfiylik siyosati')}<div class="mr"><i>${ic('info',19)}</i><span><b>Versiya</b><small>D dizayn · prototip, noyabr 2026</small></span></div></div>
  </div>
  ${st.user?`<div class="danger-box" style="margin-top:14px;max-width:560px">${st.confirmDel
    ?`<b>Hisobni o‘chirishni tasdiqlaysizmi?</b><span class="small muted">Buyurtmalar tarixi, smetalar, manzillar va kartalar o‘chadi. Bu amalni qaytarib bo‘lmaydi.</span><div class="g2"><button class="btn sec" data-act="delno">Bekor qilish</button><button class="btn red" data-act="delyes">Ha, o‘chirish</button></div>`
    :`<b>Hisobni o‘chirish</b><span class="small muted">Faol buyurtmalar yakunlangach, ma’lumotlaringiz 30 kun ichida o‘chiriladi.</span><button class="btn line sm" data-act="delask" style="align-self:flex-start;color:var(--red)">Hisobni o‘chirish</button>`}</div>`:''}`;

/* ---- help ---- */
const FAQ = [
  ['Baza (sklad) nima va nega uni tanlash kerak?','Har bir qurilish bozorida STROY skladi bor. Siz tanlagan bozordagi do‘kon tovarni shu skladga olib keladi, u yerda miqdor va sifat tekshiriladi. Keyin tovarni skladdan olib ketasiz yoki biz yetkazamiz.'],
  ['Tovar qachon tayyor bo‘ladi?','Mahsulot sahifasida har bir baza uchun tayyor bo‘lish vaqti ko‘rsatiladi. Odatda 2–8 soat, katta hajmlar 1–2 kun.'],
  ['Yetkazish narxi qanday hisoblanadi?','Yuk og‘irligiga qarab mashina tanlanadi (Labo, Porter, Isuzu, Kamaz) va skladdan manzilingizgacha masofa qo‘shiladi. Yuk tushirish alohida xizmat.'],
  ['Qanday to‘lash mumkin?','Click, Payme, Uzcard yoki Humo orqali onlayn, yoki olishda naqd va terminal orqali. Onlayn to‘lovda pul tovar topshirilgandan keyin do‘konga o‘tadi.'],
  ['Tovarni qaytarsa bo‘ladimi?','Ochilmagan qadoqdagi tovarni 14 kun ichida skladga qaytarish mumkin. Pul 3 ish kunida kartaga qaytadi. Kesilgan yoki aralashtirilgan materiallar qaytarilmaydi.'],
  ['Smeta qanchalik aniq?','Smeta ichki pardoz ishlari uchun o‘rtacha sarf me’yorlari bo‘yicha hisoblanadi, aniqligi ±10–15%. Aniq hajmni usta o‘lchovdan keyin aytadi.'],
  ['Kompaniya sifatida hisob-faktura olsam bo‘ladimi?','Ha. Profil → Kompaniya ma’lumotlari bo‘limida STIR va bank rekvizitlarini kiriting. Har bir buyurtma uchun elektron hisob-faktura yuboriladi.'],
];
V.yordam = () => `${ph('Yordam','Har kuni 8:00 dan 21:00 gacha')}
  <div class="bgrid"><div class="contact"><i>${ic('phone',20)}</i><span><b>+998 71 200-00-00</b><small>Qo‘ng‘iroq markazi</small></span><button class="btn sec sm" data-act="copy" data-v="+998 71 200-00-00">${ic('copy',16)} Nusxa</button></div>
  <div class="contact"><i>${ic('send',20)}</i><span><b>@stroy_yordam</b><small>Telegram · odatda 5 daqiqada javob</small></span><button class="btn sec sm" data-act="copy" data-v="@stroy_yordam">${ic('copy',16)} Nusxa</button></div></div>
  <section class="sec"><div class="sec-h"><h2>Ko‘p so‘raladigan savollar</h2></div><div class="faq">${FAQ.map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</div></section>
  <section class="sec"><div class="sec-h"><h2>Murojaat yuborish</h2></div>
  <form class="sm-form" data-role="help" style="max-width:640px" novalidate><div class="sm-blk">
    <div class="g2"><div class="field"><label for="h-topic">Mavzu</label><select class="inp" id="h-topic"><option>Buyurtma bo‘yicha</option><option>To‘lov va qaytarish</option><option>Smeta kalkulyatori</option><option>Ustalar</option><option>Boshqa</option></select></div>
    <div class="field"><label for="h-ord">Buyurtma</label><select class="inp" id="h-ord"><option>Tanlanmagan</option>${(st.user?st.orders:[]).map(o=>`<option>№${o.no}</option>`).join('')}</select></div></div>
    <div class="field"><label for="h-text">Xabar</label><textarea class="inp" id="h-text" placeholder="Muammoni qisqacha yozing"></textarea></div>
    <p class="err" id="h-err" hidden></p>
    <button class="btn navy" type="submit" style="align-self:flex-start">Yuborish</button></div></form></section>`;

/* ---- company (B2B) ---- */
V.kompaniya = () => { const c = st.user.company || {}; const f = (id,l,v,ph='',extra='') => `<div class="field"><label for="${id}">${l}</label><input class="inp" id="${id}" value="${esc(v||'')}" placeholder="${ph}" ${extra}></div>`;
  return `${ph('Kompaniya ma’lumotlari','Hisob-faktura va QQS uchun')}
  ${c.status?`<div class="note ${c.status==='Tasdiqlangan'?'':'warn'}" style="margin-bottom:14px;max-width:640px">${ic(c.status==='Tasdiqlangan'?'shield':'clock',18)}<span>Holati: <b>${c.status}</b>. Tekshiruv 1 ish kuni davom etadi.</span></div>`
    :`<div class="note" style="margin-bottom:14px;max-width:640px">${ic('info',18)}<span>Tasdiqlangandan keyin: elektron hisob-faktura, QQS bilan narxlar va ariza asosida 30 kungacha kechiktirilgan to‘lov.</span></div>`}
  <form class="sm-form" data-role="b2b" style="max-width:640px" novalidate><div class="sm-blk">
    ${f('b-name','Kompaniya nomi',c.name,'«Qurilish Servis» MChJ')}
    <div class="g2">${f('b-stir','STIR',c.stir,'9 ta raqam','inputmode="numeric" maxlength="9"')}${f('b-dir','Direktor F.I.Sh.',c.dir,'')}</div>
    ${f('b-addr','Yuridik manzil',c.addr,'Toshkent sh., ...')}
    <div class="g2">${f('b-bank','Bank',c.bank,'Masalan: Kapitalbank')}${f('b-mfo','MFO',c.mfo,'5 ta raqam','inputmode="numeric" maxlength="5"')}</div>
    ${f('b-acc','Hisob raqami',c.acc,'20 ta raqam','inputmode="numeric" maxlength="20"')}
    <label class="chk"><input type="checkbox" id="b-vat" ${c.vat!==false?'checked':''}> QQS to‘lovchisi</label>
    <p class="err" id="b-err" hidden></p>
  </div><button class="btn pri full" type="submit">${c.status?'Saqlash':'Saqlash va tekshiruvga yuborish'}</button></form>`; };

/* ---- orders: actions, reviews ---- */
function ordActs(o){
  const det = `<a class="btn navy sm" href="#buyurtma-${o.no}">Batafsil</a>`;
  if(o.status<0) return `<div class="ordacts">${det}</div>`;
  if(o.status<4) return `<div class="ordacts">${det}<button class="btn sec sm" data-act="noop">${ic('phone',16)} Sklad bilan bog‘lanish</button></div>`;
  return `<div class="ordacts">${det}<button class="btn sec sm" data-act="reorder" data-no="${o.no}">${ic('redo',16)} Qayta buyurtma</button>${st.reviewed.has(o.no)?'<span class="tg ok">Sharh qoldirildi</span>':`<button class="btn line sm" data-act="review" data-no="${o.no}">${ic('star',16)} Sharh qoldirish</button>`}</div>`;
}
const REV = [
  ['Sardor T.', 5, 'Sifati yaxshi, skladdan o‘zim olib ketdim. Kodni ko‘rsatdim, 5 daqiqada berishdi.', '3 kun oldin'],
  ['Malika R.', 5, 'Narxi bozordagidan arzon chiqdi, yetkazish aytilgan vaqtda keldi.', '1 hafta oldin'],
  ['Bobur A.', 4, 'Mahsulot zo‘r, lekin skladga olib kelish bir kunga cho‘zildi.', '2 hafta oldin'],
  ['Dilnoza K.', 5, 'Smetadan to‘g‘ridan-to‘g‘ri savatga qo‘shdim, miqdori aynan yetdi.', '2 hafta oldin'],
  ['Javlon M.', 4, 'Bitta qadoq shikastlangan edi, sklad xodimlari joyida almashtirib berishdi.', '3 hafta oldin'],
  ['Kamola S.', 5, 'Usta ham maqtadi, keyingi xona uchun yana shu yerdan olaman.', '1 oy oldin'],
];
function reviewsBlock(p){
  const raw = [Math.max(.35, .5+(p.r-4.4)*1.4), .26, .08, .03, .02], sum = raw.reduce((a,b)=>a+b,0), pc = raw.map(x=>Math.round(x/sum*100));
  const bases = OFF[p.id].map(o=>baseOf(o.base).short);
  const list = [0,1,2].map(i=>REV[(p.id+i*2)%REV.length]);
  return `<div class="step-h"><h2>Sharhlar · ${p.rv}</h2><button class="more" data-act="review" data-pid="${p.id}">Sharh yozish ${ic('right',15)}</button></div>
  <div class="rev-sum"><div style="text-align:center"><div class="big num">${String(p.r).replace('.',',')}</div>${srow(Math.round(p.r),13)}<div class="small muted">${p.rv} ta baho</div></div>
    <div style="display:flex;flex-direction:column;gap:5px">${[5,4,3,2,1].map((n,i)=>`<div class="rbar"><span>${n}</span><i><em style="width:${pc[i]}%"></em></i><span class="num">${pc[i]}%</span></div>`).join('')}</div></div>
  <div>${list.map(([n,r,t,d],i)=>`<div class="rev"><div class="rev-h"><b>${n}</b><span class="muted">${d}</span></div><div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;margin-top:4px">${srow(r)}<span class="tg ok">Tasdiqlangan xarid · ${bases[i%bases.length]} skladi</span></div><p>${t}</p></div>`).join('')}</div>`;
}
function reviewSheet(){
  const r = st.rv, title = r.no ? `Buyurtma №${r.no}` : PM[r.pid].name;
  openSheet(`${sheetH('Sharh qoldirish', title)}
    <div class="stars" role="group" aria-label="Baho">${[1,2,3,4,5].map(i=>`<button type="button" data-act="rstar" data-v="${i}" class="${i<=r.stars?'on':''}" aria-label="${i} yulduz" aria-pressed="${i<=r.stars}">${star(34)}</button>`).join('')}</div>
    <div class="chips" style="margin:14px 0 0;padding:0;flex-wrap:wrap">${['Sifat yaxshi','Tez tayyor bo‘ldi','Narxi arzon','Sklad xodimlari yordam berdi','Qadoq butun'].map(x=>`<button type="button" class="chip ${r.tags.includes(x)?'on':''}" data-act="rtag" data-v="${x}">${x}</button>`).join('')}</div>
    <div class="field" style="margin-top:14px"><label for="rv-text">Izoh</label><textarea class="inp" id="rv-text" placeholder="Nima yoqdi, nima yoqmadi?">${esc(r.text||'')}</textarea></div>
    <button class="btn pri full" data-act="rsend" style="margin-top:14px">Yuborish</button>`);
}

/* ===================== CLIENT: order detail, store page, payment, success ===================== */
STORES.forEach((x,i)=>Object.assign(x, {r:[4.8,4.7,4.9,4.9,4.6,4.8,4.7,4.6][i], rv:[1260,640,980,860,410,1310,1020,930][i], since:[2014,2011,2016,2017,2009,2012,2016,2015][i]}));
Object.assign(st, {followS:new Set(), lastMade:[], cancelAsk:null, ret:null});
st.co.promo = null;
const PROMOS = {
  STROY10:{t:'Mahsulotlarga 10% (100 000 so‘mgacha)', calc:(sub)=>Math.min(100000, Math.round(sub*0.1/1000)*1000)},
  BEPUL:{t:'Yetkazish bepul', calc:(sub,ship)=>ship},
};
const promoDisc = (sub, ship) => st.co.promo ? PROMOS[st.co.promo].calc(sub, ship) : 0;
const promoBox = () => st.co.promo
  ? `<div class="code" style="margin-top:0;background:var(--okbg)"><span><b style="font-size:14px;letter-spacing:0">${st.co.promo}</b><br><small>${PROMOS[st.co.promo].t}</small></span><button class="lnk" data-act="promorm">Olib tashlash</button></div>`
  : `<div class="field"><label for="promo">Promokod</label><div style="display:flex;gap:8px"><input class="inp" id="promo" placeholder="Masalan: STROY10" autocomplete="off" style="text-transform:uppercase"><button class="btn sec" data-act="promoapply">Qo‘llash</button></div><p class="err" id="promo-err" hidden></p></div>`;
const PAYN = {click:'Click', payme:'Payme', karta:'Uzcard / Humo karta', naqd:'Naqd yoki terminal'};
const ordSum = o => o.items.reduce((a,i)=>a+i.qty*i.price,0) + o.ship - (o.disc||0);
const stTag = o => o.status<0 ? '<span class="tg gray">Bekor qilingan</span>' : o.status>=4 ? '<span class="tg ok">Yakunlandi</span>' : '<span class="tg y">Jarayonda</span>';
function timeline(o){ const b = baseOf(o.base); return `<ol class="tl">${STEPS(o.mode).map((x,i)=>`<li class="${i<o.status?'done':i===o.status?'cur':''}"><span>${x}${i===1&&o.status===1?`<small>${o.items.length} ta pozitsiya · taxminan ${ready(6)}</small>`:''}${i===3&&o.mode==='pickup'&&o.status>=3?`<small>${b.addr}</small>`:''}${i===3&&o.mode==='deliv'&&o.status===3?`<small>Haydovchi: Bahodir · Isuzu 01 A 123 BC · taxminan 40 daqiqa</small>`:''}</span></li>`).join('')}</ol>`; }
function qrSvg(seed){
  let h = 7; for(const c of String(seed)) h = (h*31 + c.charCodeAt(0)) % 233280;
  const rnd = () => (h = (h*9301+49297) % 233280) / 233280, n = 21, c = 6; let r = '';
  for(let y=0;y<n;y++) for(let x=0;x<n;x++){
    const fx = x<7 ? x : x-(n-7), fy = y<7 ? y : y-(n-7), fin = (x<7||x>=n-7) && (y<7||y>=n-7) && !(x>=n-7 && y>=n-7);
    const on = fin ? (fx===0||fx===6||fy===0||fy===6||(fx>=2&&fx<=4&&fy>=2&&fy<=4)) : rnd() > .52;
    if(on) r += `<rect x="${x*c}" y="${y*c}" width="${c}" height="${c}"/>`;
  }
  return `<svg viewBox="0 0 ${n*c} ${n*c}" width="140" height="140" fill="#13233F" role="img" aria-label="Olib ketish QR kodi">${r}</svg>`;
}
V.buyurtma = (no) => {
  const o = st.orders.find(x=>x.no===+no); if(!o) return `${ph('Buyurtma')}<div class="empty"><b>Buyurtma topilmadi</b><a class="btn sec" href="#buyurtmalar">Buyurtmalarim</a></div>`;
  const b = baseOf(o.base), sub = o.items.reduce((a,i)=>a+i.qty*i.price,0), paid = (o.pay||'click')!=='naqd', kg = o.items.reduce((a,i)=>a+PM[i.pid].w*i.qty,0);
  const row = (k,v) => `<span>${k}</span><span>${v}</span>`;
  return `${ph(`Buyurtma №${o.no}`, `${o.date} · ${b.short} skladi`)}
  <div class="cols"><div style="display:flex;flex-direction:column;gap:12px">
    <div class="card"><div class="ord-h"><b style="font-size:16px">Holati</b>${stTag(o)}</div>${o.status<0?`<p class="small muted" style="margin:8px 0 0">Buyurtma bekor qilindi.${paid?' Pul 1–3 ish kunida kartaga qaytadi.':''}</p>`:timeline(o)}</div>
    ${o.mode==='pickup'&&o.code&&o.status>=0&&o.status<4?`<div class="card" style="display:flex;gap:16px;align-items:center;flex-wrap:wrap"><div style="padding:8px;border:1px solid var(--line);border-radius:14px;background:#fff">${qrSvg(o.code)}</div><div style="flex:1;min-width:180px"><small class="muted">Olib ketish kodi</small><div class="num" style="font-size:34px;font-weight:800;letter-spacing:.14em">${o.code}</div><p class="small muted" style="margin:6px 0 0">Skladda QR yoki kodni ko‘rsating. ${o.status>=3?'Tovar tayyor, 3 kun saqlanadi.':'Tovar tayyor bo‘lganda SMS keladi.'}</p></div></div>`:''}
    <div class="card"><h3 style="font-size:16px;margin-bottom:10px">${o.mode==='deliv'?'Yetkazib berish':'Olib ketish'}</h3><div class="specs">${o.mode==='deliv'
      ? row('Manzil', esc(o.addr||'—')) + row('Vaqt', o.slot||'—') + row('Mashina', vehicle(kg,false).name) + row('Yuk og‘irligi', `${fmtQ(kg)} kg`)
      : row('Sklad', b.name) + row('Manzil', b.addr) + row('Ish vaqti', b.hours) + row('Yuk og‘irligi', `${fmtQ(kg)} kg`)}</div></div>
    <div class="cg" style="margin:0"><div class="cg-h"><i>${ic('box',18)}</i><div><b>Tarkibi · ${o.items.length} ta pozitsiya</b><small>${fmtQ(kg)} kg</small></div></div>
      ${o.items.map(i=>{ const p = PM[i.pid], of = offerAt(i.pid,o.base), sx = of && storeOf(of.store); return `<div class="ci"><a class="im" href="#mahsulot-${p.id}">${illo(p.il,'')}</a><div><div class="n">${p.name}</div><div class="s">${sx?`<a href="#dokon-${sx.id}" style="text-decoration:underline">${sx.name}</a> · `:''}${fmt(i.qty)} ${p.unit} × ${fmt(i.price)} so‘m</div><div class="r"><span></span><b class="num">${fmt(i.qty*i.price)} so‘m</b></div></div></div>`; }).join('')}
    </div>
  </div>
  <aside style="display:flex;flex-direction:column;gap:12px">
    <div class="card"><div class="sum"><div><span>Mahsulotlar</span><b class="num">${fmt(sub)} so‘m</b></div><div><span>Yetkazish</span><b class="num">${o.ship?fmt(o.ship)+' so‘m':'Bepul'}</b></div>${o.disc?`<div><span>Promokod</span><b class="num" style="color:var(--ok)">−${fmt(o.disc)} so‘m</b></div>`:''}<div class="tot"><span>Jami</span><span class="num">${fmt(ordSum(o))} so‘m</span></div></div>
      <p class="small muted" style="margin:10px 0 0">${PAYN[o.pay||'click']} · ${o.status<0?(paid?'qaytariladi':'to‘lanmagan'):paid?'to‘langan, pul topshirilguncha ushlab turiladi':'olishda to‘lanadi'}</p></div>
    <div class="menu"><button class="mr" data-act="receipt" data-no="${o.no}"><i>${ic('doc',19)}</i><span><b>Elektron chek</b><small>Fiskal chek va QQS</small></span>${ic('right',16)}</button>${st.user&&st.user.company?mbtn('noop','building','Hisob-faktura','Elektron hisob-faktura tizimi orqali'):''}${mrow('#yordam','help','Yordam kerakmi?','Qo‘ng‘iroq yoki Telegram')}</div>
    ${o.status>=0&&o.status<=1?(st.cancelAsk===o.no
      ?`<div class="danger-box"><b>Buyurtmani bekor qilasizmi?</b><span class="small muted">Do‘kon hali tovarni skladga jo‘natmagan.${paid?' Pul 1–3 ish kunida qaytadi.':''}</span><div class="g2"><button class="btn sec" data-act="cancelno">Yo‘q</button><button class="btn red" data-act="cancelyes" data-no="${o.no}">Bekor qilish</button></div></div>`
      :`<button class="btn line" data-act="cancelask" data-no="${o.no}" style="color:var(--red)">Buyurtmani bekor qilish</button>`):''}
    ${o.status>=4?`<div class="g2"><button class="btn sec" data-act="reorder" data-no="${o.no}">${ic('redo',16)} Qayta buyurtma</button>${o.ret?'<span class="tg info" style="justify-content:center">Qaytarish ko‘rib chiqilmoqda</span>':`<button class="btn line" data-act="return" data-no="${o.no}">Qaytarish</button>`}</div>`:''}
  </aside></div>`;
};
V.dokon = (id) => {
  const x = STORES.find(z=>z.id===+id); if(!x) return `${ph('Do‘kon')}<div class="empty"><b>Do‘kon topilmadi</b></div>`;
  const b = baseOf(x.base), L = P.filter(p=>OFF[p.id].some(o=>o.store===x.id)), f = st.followS.has(x.id);
  const prep = Math.round(L.reduce((a,p)=>a+OFF[p.id].find(o=>o.store===x.id).prep,0)/Math.max(1,L.length));
  return `${ph('Do‘kon')}
  <div class="pf-head" style="flex-wrap:wrap"><span class="pf-av">${ini(x.name)}</span><div style="min-width:0;flex:1"><h1>${x.name}</h1><small>${b.name} · ${x.since}-yildan <span class="tg ok">${ic('shield',12,2.2)} Tekshirilgan</span></small></div><button class="btn ${f?'sec':'pri'} sm" data-act="followS" data-id="${x.id}">${f?`${ic('check',16,2.4)} Obuna bo‘lingan`:`${ic('plus',16,2.4)} Obuna bo‘lish`}</button></div>
  <div class="pf-stats"><a><b class="num">${String(x.r).replace('.',',')}</b><span>Reyting</span></a><a><b class="num">${fmt(x.rv)}</b><span>Sharh</span></a><a><b class="num">${L.length}</b><span>Mahsulot</span></a><a><b class="num">~${prep} soat</b><span>Skladga</span></a></div>
  <div class="note" style="margin-top:12px">${ic('wh',18)}<span>Bu do‘kon tovarlarini <b>${b.short} skladi</b>ga olib keladi: ${b.addr}. ${b.hours}.</span></div>
  <section class="sec"><div class="sec-h"><h2>Mahsulotlar</h2><span class="small muted">${L.length} ta</span></div><div class="grid">${L.map(p=>pcard(p)).join('')}</div></section>
  <section class="sec"><div class="sec-h"><h2>Xaridorlar fikri</h2></div><div class="rev-sum"><div style="text-align:center"><div class="big num">${String(x.r).replace('.',',')}</div>${srow(Math.round(x.r),13)}</div><div class="small muted">${fmt(x.rv)} ta baho · 30 kunda 0 ta bekor qilish · buyurtmalarning 97% i vaqtida skladga keltirilgan</div></div>
  ${[0,1].map(i=>{ const [n,r,t,d] = REV[(x.id+i*3)%REV.length]; return `<div class="rev"><div class="rev-h"><b>${n}</b><span class="muted">${d}</span></div><div style="margin-top:4px">${srow(r)}</div><p>${t}</p></div>`; }).join('')}</section>`;
};
V.tayyor = () => {
  const ms = st.lastMade.map(n=>st.orders.find(o=>o.no===n)).filter(Boolean); if(!ms.length) return V.buyurtmalar();
  const pk = ms.some(o=>o.mode==='pickup'), dv = ms.some(o=>o.mode==='deliv');
  return `<div class="au" style="max-width:520px;text-align:center;align-items:center">
    <span style="width:76px;height:76px;border-radius:24px;background:var(--okbg);color:var(--ok);display:grid;place-items:center">${ic('check',40,2.6)}</span>
    <div><h1>Buyurtma qabul qilindi</h1><p class="muted" style="margin:6px 0 0">${ms.map(o=>`№${o.no}`).join(', ')} · ${ms.length} ta jo‘natma · ${PAYN[ms[0].pay]}</p></div>
    <div class="steps4" style="text-align:left;width:100%;grid-template-columns:minmax(0,1fr)">
      <div><span><b>Do‘kon tasdiqlaydi</b><small>15 daqiqa ichida, SMS keladi</small></span></div>
      <div><span><b>Tovar skladga keladi</b><small>${ms.map(o=>`${baseOf(o.base).short}: ${ready(Math.max(...o.items.map(i=>(offerAt(i.pid,o.base)||{prep:4}).prep)))}`).join(' · ')}</small></span></div>
      <div><span><b>${pk&&dv?'Olib ketasiz va yetkazamiz':pk?'Kod bilan olib ketasiz':'Obyektga yetkazamiz'}</b><small>${pk?'Olib ketish kodi buyurtma sahifasida. ':''}${dv?'Haydovchi yo‘lga chiqqanda qo‘ng‘iroq qiladi.':''}</small></span></div>
    </div>
    <div class="g2" style="width:100%"><a class="btn pri" href="#buyurtma-${ms[0].no}">Kuzatish</a><a class="btn sec" href="#asosiy">Bosh sahifa</a></div></div>`;
};
function startPay(){
  const G = groups(), sub = G.reduce((a,g)=>a+g.sub,0), ship = G.reduce((a,g)=>a+g.cost,0), total = sub+ship-promoDisc(sub,ship), m = st.co.pay;
  if(m==='naqd') return placeOrder();
  const card = st.cards.find(c=>c.def) || st.cards[0];
  openSheet(`${sheetH(m==='karta'?'Karta orqali to‘lov':`${PAYN[m]} orqali to‘lov`, 'Prototip: haqiqiy to‘lov amalga oshmaydi')}
    <div class="card" style="text-align:center"><small class="muted">To‘lov summasi</small><div class="num" style="font-size:30px;font-weight:800;letter-spacing:-.02em">${fmt(total)} so‘m</div><small class="muted">Pul tovar topshirilguncha STROY’da ushlab turiladi</small></div>
    ${m==='karta' ? (card
      ? `<div class="opt on" style="margin-top:12px"><span class="rd"></span><span><b>${card.kind} •••• ${card.num.slice(-4)}</b><small>Amal qiladi: ${card.exp} · tasdiqlash uchun SMS keladi</small></span><span></span></div>`
      : `<div class="note warn" style="margin-top:12px">${ic('alert',18)}<span>Saqlangan karta yo‘q. <a class="lnk" href="#kartalar">Karta qo‘shing</a> yoki boshqa usulni tanlang.</span></div>`)
      : `<p class="small muted" style="margin:12px 0 0">${PAYN[m]} ilovasi ochiladi va u yerda to‘lovni tasdiqlaysiz.</p>`}
    <button class="btn pri full" data-act="paydo" style="margin-top:14px" ${m==='karta'&&!card?'disabled':''}>${m==='karta'?'To‘lash':`${PAYN[m]}da tasdiqlash`} · ${fmt(total)} so‘m</button>`);
}
function receiptSheet(o){
  const t = ordSum(o), vat = Math.round(t*12/112), line = (a,b) => `<div style="display:flex;justify-content:space-between;gap:10px"><span>${a}</span><span class="num">${b}</span></div>`;
  openSheet(`${sheetH('Elektron chek', `Buyurtma №${o.no} · namuna`)}
    <div style="font-family:ui-monospace,Consolas,monospace;font-size:12.5px;border:1px dashed #C4CBD8;border-radius:14px;padding:14px;display:flex;flex-direction:column;gap:6px">
      <div style="text-align:center"><b>STROY</b><br>Toshkent sh. · rekvizitlar namunaviy</div>
      ${o.items.map(i=>line(`${PM[i.pid].name} × ${fmt(i.qty)}`, fmt(i.qty*i.price))).join('')}
      ${o.ship?line('Yetkazish xizmati', fmt(o.ship)):''}${o.disc?line('Chegirma', '−'+fmt(o.disc)):''}
      <div style="border-top:1px dashed #C4CBD8;padding-top:6px">${line('<b>JAMI</b>', `<b>${fmt(t)}</b>`)}</div>
      ${line('shu jumladan QQS 12%', fmt(vat))}${line('To‘lov', PAYN[o.pay||'click'])}
      <div style="text-align:center;margin-top:6px">Fiskal belgi: ${String(o.no*7919).padStart(12,'0')}</div>
    </div>
    <p class="small muted" style="margin:10px 0 0">Haqiqiy ilovada chek soliq tizimidagi virtual kassa orqali beriladi.</p>`);
}
function returnSheet(o){
  const r = st.ret;
  openSheet(`${sheetH('Qaytarish so‘rovi', `Buyurtma №${o.no} · 14 kun ichida, ochilmagan qadoq`)}
    <h4 style="font-size:14px;margin-bottom:8px">Qaysi mahsulot?</h4>
    <div class="opts">${o.items.map(i=>`<div class="opt ${r.pid===i.pid?'on':''}" role="radio" tabindex="0" aria-checked="${r.pid===i.pid}" data-act="retitem" data-pid="${i.pid}"><span class="rd"></span><span><b>${PM[i.pid].name}</b><small>${fmt(i.qty)} ${PM[i.pid].unit} × ${fmt(i.price)} so‘m</small></span><span></span></div>`).join('')}</div>
    <h4 style="font-size:14px;margin:14px 0 8px">Sababi</h4>
    <div class="chips" style="margin:0;padding:0;flex-wrap:wrap">${['Ortiqcha qoldi','Nuqsonli','Boshqa mahsulot keldi','Fikrimni o‘zgartirdim'].map(x=>`<button type="button" class="chip ${r.reason===x?'on':''}" data-act="retr" data-v="${x}">${x}</button>`).join('')}</div>
    <label class="upl" style="margin-top:14px">${ic('photo',22)}<span>Qadoq rasmini qo‘shing</span><input type="file" accept="image/*"></label>
    <p class="err" id="ret-err" hidden></p>
    <button class="btn pri full" data-act="retsend" data-no="${o.no}" style="margin-top:14px">So‘rov yuborish</button>
    <p class="small muted" style="margin:10px 0 0">Tovarni ${baseOf(o.base).short} skladiga olib kelasiz. Pul tekshiruvdan keyin 3 ish kunida qaytadi.</p>`);
}
document.addEventListener('click', e => {
  const el = e.target.closest('[data-act]'); if(!el) return;
  const a = el.dataset.act, d = el.dataset;
  switch(a){
    case 'paydo': closeSheet(); placeOrder(); break;
    case 'promoapply': { const v = ($('promo').value||'').trim().toUpperCase(), er = $('promo-err'); if(PROMOS[v]){ st.co.promo = v; render(false); toast(`Promokod qo‘llandi: ${PROMOS[v].t}`); } else { er.textContent = 'Promokod topilmadi yoki muddati o‘tgan'; er.hidden = false; } break; }
    case 'promorm': st.co.promo = null; render(false); break;
    case 'setq': st.q = d.v; $('q').value = d.v; $('qx').hidden = false; updateCatalog(); break;
    case 'followS': { const id = +d.id; st.followS.has(id) ? st.followS.delete(id) : st.followS.add(id); render(false); toast(st.followS.has(id) ? 'Do‘konga obuna bo‘ldingiz: yangi aksiyalar haqida xabar keladi' : 'Obuna bekor qilindi'); break; }
    case 'receipt': receiptSheet(st.orders.find(x=>x.no===+d.no)); break;
    case 'cancelask': st.cancelAsk = +d.no; render(false); break;
    case 'cancelno': st.cancelAsk = null; render(false); break;
    case 'cancelyes': { const o = st.orders.find(x=>x.no===+d.no); o.status = -1; st.cancelAsk = null; render(false); toast(`№${o.no} bekor qilindi`); break; }
    case 'return': { const o = st.orders.find(x=>x.no===+d.no); st.ret = {no:o.no, pid:o.items[0].pid, reason:null}; returnSheet(o); break; }
    case 'retitem': st.ret.pid = +d.pid; returnSheet(st.orders.find(x=>x.no===st.ret.no)); break;
    case 'retr': st.ret.reason = d.v; returnSheet(st.orders.find(x=>x.no===st.ret.no)); break;
    case 'retsend': { if(!st.ret.reason){ const er = $('ret-err'); er.textContent = 'Sababini tanlang'; er.hidden = false; break; } const o = st.orders.find(x=>x.no===+d.no); o.ret = true; closeSheet(); render(false); toast('So‘rov yuborildi · sklad 1 ish kunida javob beradi'); break; }
  }
});

/* ---- gated screens ---- */
const GATED = {buyurtma:'Buyurtma', buyurtmalar:'Buyurtmalarim', smetalarim:'Saqlangan smetalar', manzillar:'Manzillarim', kartalar:'To‘lov kartalari', bildirishnomalar:'Bildirishnomalar', kompaniya:'Kompaniya ma’lumotlari', 'profil-tahrir':'Profilni tahrirlash'};
Object.entries(GATED).forEach(([k,t]) => { const f = V[k]; V[k] = (...a) => st.user ? f(...a) : guest(t); });

/* ---- events ---- */
document.addEventListener('click', e => {
  const el = e.target.closest('[data-act]'); if(!el) return;
  const a = el.dataset.act, d = el.dataset;
  switch(a){
    case 'login': { const h = location.hash.slice(1); st.auth = {step:'phone', phone:'', sec:59, type:'shaxs', next: h && !['profil','kirish'].includes(h) ? h : 'profil'}; go('kirish'); break; }
    case 'au-edit': st.auth.step = 'phone'; render(false); break;
    case 'au-back': saveAuthFields(); st.auth.step = st.auth.step==='setup' ? 'code' : 'phone'; render(false); if(st.auth.step==='code') startAuthTimer(); break;
    case 'au-resend': startAuthTimer(); toast('Kod qayta yuborildi (prototip)'); break;
    case 'au-type': saveAuthFields(); st.auth.type = d.v; render(false); break;
    case 'logout': openSheet(`${sheetH('Hisobdan chiqasizmi?','Savat va sozlamalar shu qurilmada qoladi')}<div class="g2"><button class="btn sec" data-act="close">Bekor qilish</button><button class="btn red" data-act="logoutyes">Chiqish</button></div>`); break;
    case 'logoutyes': saveAcct(); st.user = null; closeSheet(); go('asosiy'); toast('Hisobdan chiqdingiz'); break;
    case 'myposts': st.utab = 'elonlar'; if(el.tagName!=='A') go('ustalar'); break;
    case 'addrnew': addrSheet(null); break;
    case 'addredit': addrSheet(st.addrs.find(x=>x.id===+d.id)); break;
    case 'addrdef': st.addrs.forEach(x=>x.def = x.id===+d.id); render(false); toast('Asosiy manzil o‘zgardi'); break;
    case 'addrdel': st.addrs = st.addrs.filter(x=>x.id!==+d.id); if(st.addrs.length && !st.addrs.some(x=>x.def)) st.addrs[0].def = true; render(false); toast('Manzil o‘chirildi'); break;
    case 'coaddr': { const ad = st.addrs.find(x=>x.id===+d.id); st.co.addrId = ad.id; st.loc = ad.dist; render(false); break; }
    case 'cardnew': cardSheet(); break;
    case 'carddef': st.cards.forEach(c=>c.def = c.id===+d.id); render(false); break;
    case 'carddel': st.cards = st.cards.filter(c=>c.id!==+d.id); if(st.cards.length && !st.cards.some(c=>c.def)) st.cards[0].def = true; render(false); toast('Karta o‘chirildi'); break;
    case 'smsave': if(needAuth('smeta')) break; openSheet(`${sheetH('Smetani saqlash','Profil → Saqlangan smetalar bo‘limida turadi')}<div class="field"><label for="sv-title">Nomi</label><input class="inp" id="sv-title" value="Xonadon ta’miri, ${fmtQ(+st.sm.S||0)} m²"></div><button class="btn pri full" data-act="smsave2" style="margin-top:14px">Saqlash</button>`); break;
    case 'smsave2': { const t = ($('sv-title').value||'').trim() || 'Smeta'; st.smetas.unshift({id:Date.now(), title:t, date:'Bugun', sm:{...st.sm}, smo:JSON.parse(JSON.stringify(st.smo))}); closeSheet(); toast('Smeta saqlandi'); break; }
    case 'smopen': { const x = st.smetas.find(s=>s.id===+d.id); st.sm = {...x.sm}; st.smo = JSON.parse(JSON.stringify(x.smo||{})); st.smMode = 'calc'; go('smeta'); break; }
    case 'smdel': st.smetas = st.smetas.filter(s=>s.id!==+d.id); render(false); toast('Smeta o‘chirildi'); break;
    case 'notif': { const n = st.notif.find(x=>x.id===+d.id); n.read = true; updateHeader(); if(location.hash===n.go) render(false); else location.hash = n.go; break; }
    case 'readall': st.notif.forEach(n=>n.read = true); render(false); break;
    case 'lang': st.set.lang = d.v; render(false); if(d.v!=='uz') toast('Prototip: tarjima keyingi bosqichda'); break;
    case 'delask': st.confirmDel = true; render(false); break;
    case 'delno': st.confirmDel = false; render(false); break;
    case 'delyes': st.confirmDel = false; delete ACCTS[st.user.phone]; st.user = null; st.orders = []; st.smetas = []; st.addrs = []; st.cards = []; go('asosiy'); toast('Hisob o‘chirildi (prototip)'); break;
    case 'copy': try { navigator.clipboard.writeText(d.v).then(()=>toast('Nusxa olindi')).catch(()=>toast('Nusxa olib bo‘lmadi, matnni belgilab oling')); } catch(_) { toast('Nusxa olib bo‘lmadi, matnni belgilab oling'); } break;
    case 'reorder': { const o = st.orders.find(x=>x.no===+d.no); o.items.forEach(i=>addCart(i.pid, o.base, i.qty)); go('savat'); toast(`№${o.no} tarkibi savatga qo‘shildi`); break; }
    case 'review': { if(needAuth(d.pid ? 'mahsulot-'+d.pid : 'buyurtmalar')) break; st.rv = {no:d.no?+d.no:null, pid:d.pid?+d.pid:null, stars:5, tags:[], text:''}; reviewSheet(); break; }
    case 'rstar': st.rv.text = $('rv-text').value; st.rv.stars = +d.v; reviewSheet(); break;
    case 'rtag': { st.rv.text = $('rv-text').value; const i = st.rv.tags.indexOf(d.v); i<0 ? st.rv.tags.push(d.v) : st.rv.tags.splice(i,1); reviewSheet(); break; }
    case 'rsend': if(st.rv.no) st.reviewed.add(st.rv.no); closeSheet(); render(false); toast('Rahmat! Sharhingiz moderatsiyadan keyin chiqadi'); break;
  }
});
document.addEventListener('input', e => {
  const t = e.target;
  if(t.id==='au-phone'){ let dg = t.value.replace(/\D/g,''); if(dg.length>9 && dg.startsWith('998')) dg = dg.slice(3); dg = dg.slice(0,9); st.auth.phone = dg; t.value = fmtLocal(dg); $('au-send').disabled = dg.length!==9; auErr(''); return; }
  if(t.dataset.otp!==undefined){
    const i = +t.dataset.otp, v = t.value.replace(/\D/g,''), boxes = [...document.querySelectorAll('[data-otp]')];
    if(v.length>1){ v.split('').slice(0,5-i).forEach((ch,j)=>{ boxes[i+j].value = ch; }); boxes[Math.min(4,i+v.length-1)].focus(); }
    else { t.value = v; if(v && boxes[i+1]) boxes[i+1].focus(); }
    auErr('');
    if(boxes.every(b=>b.value)) t.form.requestSubmit ? t.form.requestSubmit() : t.form.dispatchEvent(new Event('submit',{cancelable:true,bubbles:true}));
    return;
  }
  if(['au-name','au-cname','au-stir'].includes(t.id)){ if(t.id==='au-stir') t.value = t.value.replace(/\D/g,'').slice(0,9); st.auth[t.id.slice(3)] = t.value; return; }
  if(t.id==='cd-num'){ const dg = t.value.replace(/\D/g,'').slice(0,16); t.value = dg.replace(/(\d{4})(?=\d)/g,'$1 '); return; }
  if(t.id==='cd-exp'){ const dg = t.value.replace(/\D/g,'').slice(0,4); t.value = dg.length>2 ? dg.slice(0,2)+'/'+dg.slice(2) : dg; return; }
  if(['b-stir','b-mfo','b-acc'].includes(t.id)){ t.value = t.value.replace(/\D/g,''); return; }
});
document.addEventListener('keydown', e => {
  const t = e.target;
  if(t.dataset && t.dataset.otp!==undefined && e.key==='Backspace' && !t.value){ const prev = document.querySelector(`[data-otp="${+t.dataset.otp-1}"]`); if(prev){ prev.focus(); prev.value=''; e.preventDefault(); } }
});
document.addEventListener('change', e => {
  const t = e.target;
  if(t.dataset.set){ st.set[t.dataset.set] = t.checked; toast(t.checked ? 'Yoqildi' : 'O‘chirildi'); }
});
document.addEventListener('submit', e => {
  const f = e.target, r = f.dataset.role; if(!r) return;
  if(r==='au-phone'){
    if(st.auth.phone.length!==9) return auErr('Raqam 9 ta raqamdan iborat bo‘lishi kerak, masalan 90 123 45 67');
    if(!$('au-terms').checked) return auErr('Davom etish uchun shartlarga rozilik bildiring');
    st.auth.step = 'code'; render(false); startAuthTimer(); setTimeout(()=>{ const b = document.querySelector('[data-otp="0"]'); b && b.focus(); }, 30); return;
  }
  if(r==='au-code'){
    const code = [...document.querySelectorAll('[data-otp]')].map(b=>b.value).join('');
    if(code.length<5) return auErr('Kod 5 ta raqamdan iborat');
    if(st.auth.phone===DEMO_PHONE) return finishAuth({name:'Aziz Karimov', phone:DEMO_PHONE, type:'shaxs', email:''}, false);
    st.auth.step = 'setup'; clearInterval(authTimer); render(false); setTimeout(()=>{ const n = $('au-name'); n && n.focus(); }, 30); return;
  }
  if(r==='au-setup'){
    saveAuthFields(); const a = st.auth, name = (a.name||'').trim();
    if(name.length<2) return auErr('Ism va familiyangizni kiriting');
    if(a.type==='kompaniya' && (a.stir||'').length!==9) return auErr('STIR 9 ta raqamdan iborat bo‘lishi kerak');
    if(a.type==='kompaniya' && !(a.cname||'').trim()) return auErr('Kompaniya nomini kiriting');
    st.loc = $('au-dist').value; st.set.promo = $('au-promo').checked;
    const u = {name, phone:a.phone, type:a.type, email:''};
    if(a.type==='kompaniya') u.company = {name:a.cname.trim(), stir:a.stir, status:'Tekshiruvda', vat:true};
    return finishAuth(u, true);
  }
  if(r==='pf-edit'){
    const name = $('pf-name').value.trim(), e2 = $('pf-err');
    if(name.length<2){ e2.textContent = 'Ism va familiyangizni kiriting'; e2.hidden = false; return; }
    Object.assign(st.user, {name, email:$('pf-email').value.trim(), type:$('pf-type').value}); st.loc = $('pf-dist').value; st.co.name = name;
    go('profil'); toast('Profil saqlandi'); return;
  }
  if(r==='addr'){
    const text = $('ad-text').value.trim(), er = $('ad-err');
    if(text.length<5){ er.textContent = 'Ko‘cha va uy raqamini kiriting'; er.hidden = false; return; }
    const id = +f.dataset.id, val = {label:$('ad-label').value, dist:$('ad-dist').value, text, note:$('ad-note').value.trim()}, def = $('ad-def').checked;
    let ad; if(id){ ad = st.addrs.find(x=>x.id===id); Object.assign(ad, val); } else { ad = {id:Date.now(), ...val}; st.addrs.push(ad); }
    if(def || st.addrs.length===1) st.addrs.forEach(x=>x.def = x===ad);
    if(route()[0]==='rasmiylashtirish'){ st.co.addrId = ad.id; st.loc = ad.dist; }
    closeSheet(); render(false); toast(id ? 'Manzil yangilandi' : 'Manzil qo‘shildi'); return;
  }
  if(r==='card'){
    const dg = $('cd-num').value.replace(/\D/g,''), exp = $('cd-exp').value, er = $('cd-err');
    const bad = m => { er.textContent = m; er.hidden = false; };
    if(dg.length!==16) return bad('Karta raqami 16 ta raqamdan iborat');
    const kind = dg.startsWith('8600') ? 'Uzcard' : dg.startsWith('9860') ? 'Humo' : null;
    if(!kind) return bad('Hozircha faqat Uzcard (8600) va Humo (9860) kartalari qabul qilinadi');
    const m = exp.match(/^(\d{2})\/(\d{2})$/); if(!m || +m[1]<1 || +m[1]>12 || +m[2]<26) return bad('Muddatni OO/YY ko‘rinishida kiriting, masalan 08/28');
    st.cards.push({id:Date.now(), kind, num:`${dg.slice(0,4)} •••• •••• ${dg.slice(-4)}`, exp, def:!st.cards.length});
    closeSheet(); render(false); toast(`${kind} karta qo‘shildi`); return;
  }
  if(r==='b2b'){
    const v = id => $(id).value.trim(), er = $('b-err'), bad = m => { er.textContent = m; er.hidden = false; };
    if(!v('b-name')) return bad('Kompaniya nomini kiriting');
    if(v('b-stir').length!==9) return bad('STIR 9 ta raqamdan iborat bo‘lishi kerak');
    if(v('b-mfo') && v('b-mfo').length!==5) return bad('MFO 5 ta raqamdan iborat');
    if(v('b-acc') && v('b-acc').length!==20) return bad('Hisob raqami 20 ta raqamdan iborat');
    const old = st.user.company || {};
    st.user.company = {name:v('b-name'), stir:v('b-stir'), dir:v('b-dir'), addr:v('b-addr'), bank:v('b-bank'), mfo:v('b-mfo'), acc:v('b-acc'), vat:$('b-vat').checked, status: old.status || 'Tekshiruvda'};
    st.user.type = 'kompaniya'; go('profil'); toast(old.status ? 'Ma’lumotlar saqlandi' : 'Tekshiruvga yuborildi'); return;
  }
  if(r==='help'){
    const er = $('h-err'); if($('h-text').value.trim().length<5){ er.textContent = 'Xabarni yozing'; er.hidden = false; return; }
    toast('Prototip: murojaat hali yuborilmaydi'); return;
  }
});

const NAV = [['asosiy','Bosh sahifa'],['katalog','Katalog'],['smeta','Smeta'],['ustalar','Ustalar'],['top','TOP'],['takliflar','Takliflar'],['bazalar','Bazalar'],['buyurtmalar','Buyurtmalar']];
const TABS = [['asosiy','Asosiy','home'],['katalog','Katalog','grid'],['smeta','Smeta','calc'],['savat','Savat','cart'],['profil','Profil','user']];
const $ = id => document.getElementById(id);
function shell(){
  $('logo').innerHTML = `${MARK(32)}<span class="wm">Stroy</span>`;
  $('srchic').innerHTML = ic('search',19,2);
  $('qx').innerHTML = ic('x',16,2.2);
    $('favico').innerHTML = ic('heart',22);
  $('foot').innerHTML = `<div class="foot-in"><div><a class="logo" href="#asosiy">${MARK(28)}<span class="wm" style="font-size:26px">Stroy</span></a><p>Toshkent bozorlaridagi qurilish do‘konlari bitta ilovada. Smeta, ustalar va bozor skladlari orqali yetkazish.</p></div>
    <div><h4>Xaridorlarga</h4><ul><li><a href="#bazalar">Qanday ishlaydi</a></li><li><a href="#smeta">Smeta kalkulyatori</a></li><li><a href="#buyurtmalar">Buyurtmalarim</a></li><li><a href="#profil">Profil</a></li><li><a href="#yordam">Yordam</a></li></ul></div>
    <div><h4>Ustalarga</h4><ul><li><a href="#ustalar">Ustalar katalogi</a></li><li><a href="#elon">E’lon berish</a></li></ul></div>
    <div><h4>Sotuvchilarga</h4><ul><li><a href="#takliflar">Reklama joylari</a></li><li><a href="#" data-act="noop">Sotuvchi kabineti</a></li></ul></div></div>`;
  updateHeader();
}
function updateHeader(){
  $('locbtn').innerHTML = `${ic('pin',16,2)}<span>${distOf().name} tumani</span>${ic('down',14,2)}`;
  $('cartico').innerHTML = `${ic('cart',22)}${cartCount()?`<b>${cartCount()}</b>`:''}`;
  $('ordico').innerHTML = `${ic('bell',22)}${st.user&&unread()?'<span class="dot"></span>':''}`;
  $('profico').innerHTML = st.user ? `<span class="hav">${ini(st.user.name)}</span>` : ic('user',22);
  const cur = route()[0];
  $('dnav').innerHTML = NAV.map(([k,n])=>`<a href="#${k}" class="${cur===k?'on':''}">${n}</a>`).join('') + `<a href="#savat" class="${cur==='savat'?'on':''}">Savat${cartCount()?` · ${cartCount()}`:''}</a>`;
  $('tabbar').innerHTML = TABS.map(([k,n,i])=>`<a href="#${k}" class="${cur===k||(k==='katalog'&&(cur==='mahsulot'||cur==='dokon'))||(k==='profil'&&PROF.includes(cur))?'on':''}"><span class="pill">${ic(i,22)}</span>${n}${k==='savat'&&cartCount()?`<b>${cartCount()}</b>`:''}</a>`).join('');
}
function route(){ const h = location.hash.slice(1); const m = h.match(/^(mahsulot|buyurtma|dokon)-(\d+)$/); if(m) return [m[1], m[2]]; return [V[h] ? h : 'asosiy', null]; }
const hist = [];
let slideTimer;
function render(scroll=true){
  const [name, param] = route();
  if(hist[hist.length-1] !== location.hash) hist.push(location.hash);
  $('view').innerHTML = V[name](param);
  updateHeader();
  mountSmeta3d($('smeta3d'));
  if(name==='katalog') updateCatalog();
  if(scroll) scrollTopNow();
  clearInterval(slideTimer);
  if(name==='asosiy') startSlides();
}
function scrollTopNow(){ const s = $('scroller'); if($('stage').classList.contains('phone')) s.scrollTop = 0; else window.scrollTo(0,0); }
function go(h){ if(location.hash === '#'+h) render(); else location.hash = h; }
function startSlides(){
  const sl = $('slides'); if(!sl) return;
  const dots = () => { const i = Math.round(sl.scrollLeft / sl.clientWidth); st.slide = i; $('dots') && $('dots').querySelectorAll('i').forEach((d,j)=>d.classList.toggle('on', j===i)); };
  sl.addEventListener('scroll', ()=>{ clearTimeout(sl._t); sl._t = setTimeout(dots, 80); });
  if(matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  slideTimer = setInterval(()=>{ if(!document.body.contains(sl)) return clearInterval(slideTimer); const n = (Math.round(sl.scrollLeft/sl.clientWidth)+1) % BANNERS.length; sl.scrollTo({left:n*sl.clientWidth, behavior:'smooth'}); }, 5000);
}
let tt;
function toast(msg){ const t = $('toast'); t.innerHTML = `<i>${ic('check',18,2.6)}</i>${msg}`; t.classList.add('show'); clearTimeout(tt); tt = setTimeout(()=>t.classList.remove('show'), 2400); }

/* ---- sheets ---- */
function openSheet(html){ const o = $('ov'); o.innerHTML = `<div class="bk" data-act="close"></div><div class="sheet" role="dialog" aria-modal="true"><div class="grab"></div>${html}</div>`; o.classList.add('open'); }
function closeSheet(){ const o = $('ov'); o.classList.remove('open'); o.innerHTML=''; st.pick = null; }
const sheetH = (t, s='') => `<div class="sheet-h"><div><h3>${t}</h3>${s?`<p>${s}</p>`:''}</div><button class="ib" data-act="close" aria-label="Yopish">${ic('x',18,2.2)}</button></div>`;
function pickSheet(){
  const pk = st.pick, p = PM[pk.pid], o = pk.base && offerAt(p.id, pk.base);
  openSheet(`${sheetH(p.name, `${p.spec} · bazani tanlang`)}${bopts(p, pk.base, 'pick')}
    <div class="qrow" style="margin-top:14px">${stepper('pick', pk.qty)}<span class="w muted small">${p.unit} · ${fmtQ(p.w*pk.qty)} kg</span></div>
    <button class="btn pri full" data-act="pickadd" style="margin-top:14px" ${pk.base?'':'disabled'}>${pk.base?`Savatga · ${fmt(o.price*pk.qty)} so‘m`:'Avval bazani tanlang'}</button>`);
}
function locSheet(){ openSheet(`${sheetH('Manzilingiz','Bazagacha masofa va yetkazish narxi shunga qarab hisoblanadi')}<div class="opts">${DISTRICTS.map(d=>`<div class="opt ${d.id===st.loc?'on':''}" role="radio" tabindex="0" aria-checked="${d.id===st.loc}" data-act="setloc" data-id="${d.id}"><span class="rd"></span><span><b>${d.name} tumani</b><small>Eng yaqin baza: ${BASES.slice().sort((a,b)=>Math.hypot(a.x-d.x,a.y-d.y)-Math.hypot(b.x-d.x,b.y-d.y))[0].short}</small></span><span></span></div>`).join('')}</div>`); }
function filterSheet(){
  const f = st.f;
  openSheet(`${sheetH('Filtrlar')}<div class="sm-form">
    <div class="field"><span>Baza</span><div class="chips" style="margin:0;padding:0;flex-wrap:wrap">${['all',...BASES.map(b=>b.id)].map(id=>`<button class="chip ${f.base===id?'on':''}" data-act="fbase" data-base="${id}" data-keep="1">${id==='all'?'Hammasi':baseOf(id).short}</button>`).join('')}</div></div>
    <div class="field"><label for="fmax">Narx, gacha (so‘m)</label><input class="inp num" id="fmax" type="number" inputmode="numeric" value="${f.max}" placeholder="masalan, 200000"></div>
    <label class="chk"><input type="checkbox" id="fstock" ${f.stock?'checked':''}> Faqat omborda borlari</label>
    <div class="field"><span>Saralash</span><div class="optg">${[['pop','Ommabop'],['cheap','Arzonroq'],['dear','Qimmatroq'],['rate','Reyting']].map(([k,n])=>`<button class="ob" data-act="fsort" data-v="${k}" aria-pressed="${f.sort===k}"><b>${n}</b></button>`).join('')}</div></div>
    <div class="g2"><button class="btn sec" data-act="resetf">Tozalash</button><button class="btn pri" data-act="applyf">Ko‘rsatish</button></div></div>`);
}
function ustaSheet(m){
  openSheet(`${sheetH(m.name, `${SPECS[m.spec]} · ${m.dist} tumani`)}
    <div class="uc-stats" style="margin-bottom:12px"><span>${star(13)} ${String(m.r).replace('.',',')} · ${m.rv} sharh</span><span>${m.exp} yil tajriba</span><span>${m.jobs} ta ish</span>${m.ver?`<span class="tg ok">${ic('shield',12,2.2)} Hujjatlari tekshirilgan</span>`:''}</div>
    <p class="small" style="margin:0 0 12px">${m.about}</p>
    <h4 style="font-size:14px;margin-bottom:4px">Xizmatlar va narxlar</h4><div class="svc">${m.svc.map(([a,b])=>`<div><span>${a}</span><b class="num">${b}</b></div>`).join('')}</div>
    <h4 style="font-size:14px;margin:14px 0 8px">Ishlaridan</h4><div class="port">${['tile','brick','window'].map(k=>`<i>${illo(m.spec==='elektrik'?'cable':m.spec==='santexnik'?'faucet':m.spec==='boyoqchi'?'bucket:#FFC800':m.spec==='tom'?'roof:#8E2B2B':k,'')}</i>`).join('')}</div>
    <div class="note" style="margin-top:12px">${ic('phone',18)}<span>Telefon: <b>+998 9_ ___-__-__</b>. Raqam taklif yuborilgandan keyin ochiladi.</span></div>
    <div class="g2" style="margin-top:12px"><button class="btn sec" data-act="noop">${ic('chat',18)} Yozish</button><a class="btn pri" href="#elon" data-act="close">Taklif so‘rash</a></div>`);
}
function varSheet(key, origPid){
  const R = st.smLast, it = R.secs.flatMap(s=>s.items).find(i=>i.key===key); if(!it) return;
  const alts = altsOf(origPid);
  openSheet(`${sheetH('Variantlarni solishtirish', `${fmtQ(it.qty)} ${PM[it.cur].unit} kerak · smetadagi miqdor saqlanadi`)}
    ${alts.length>1?`<h4 style="font-size:14px;margin-bottom:8px">Mahsulot</h4><div class="opts" style="margin-bottom:14px">${alts.map(id=>{ const p = PM[id], m = minOffer(p); return `<div class="opt ${it.cur===id?'on':''}" role="radio" tabindex="0" aria-checked="${it.cur===id}" data-act="smalt" data-key="${key}" data-pid="${id}"><span class="rd"></span><span><b>${p.name}</b><small>${p.spec} · ${star(11)} ${String(p.r).replace('.',',')}</small></span><span class="pr num">${fmt(m.price)}<br><small style="font-weight:500">jami ${fmtM(m.price*it.qty)}</small></span></div>`; }).join('')}</div>`:''}
    <h4 style="font-size:14px;margin-bottom:8px">Baza va do‘kon</h4>${bopts(PM[it.cur], it.base, 'sm:'+key)}
    <button class="btn pri full" data-act="close" style="margin-top:14px">Tayyor</button>`);
}

/* ===================== CART OPS ===================== */
function addCart(pid, base, qty, src=''){
  const ex = st.cart.find(c=>c.pid===pid && c.base===base);
  if(ex) ex.qty += qty; else st.cart.push({pid, base, qty, src});
  updateHeader();
}

/* ===================== EVENTS ===================== */
document.addEventListener('click', e => {
  const dv = e.target.closest('[data-dev]'); if(dv){ setDev(dv.dataset.dev); return; }
  const el = e.target.closest('[data-act]'); if(!el) return;
  const a = el.dataset.act, d = el.dataset;
  if(el.tagName==='A' && el.getAttribute('href')==='#') e.preventDefault();
  switch(a){
    case 'back': if(hist.length>1){ hist.pop(); const prev = hist.pop(); location.hash = prev || '#asosiy'; } else go('asosiy'); break;
    case 'close': closeSheet(); break;
    case 'loc': locSheet(); break;
    case 'setloc': st.loc = d.id; closeSheet(); render(false); toast(`Manzil: ${distOf().name} tumani`); break;
    case 'clearq': st.q=''; $('q').value=''; $('qx').hidden=true; updateCatalog(); break;
    case 'fav': { const id=+d.id; st.fav.has(id)?st.fav.delete(id):st.fav.add(id); const on = st.fav.has(id); document.querySelectorAll(`.fav[data-id="${id}"]`).forEach(b=>{b.classList.toggle('on',on); b.setAttribute('aria-pressed',on);}); toast(on?'Sevimlilarga qo‘shildi':'Sevimlilardan olindi'); if(route()[0]==='sevimlilar') render(false); break; }
    case 'pick': { const p = PM[+d.id]; st.pick = {pid:p.id, base:null, qty:pmin(p)}; pickSheet(); break; }
    case 'pickadd': { const pk = st.pick; if(!pk||!pk.base) return; addCart(pk.pid, pk.base, pk.qty); closeSheet(); toast(`Savatga qo‘shildi · ${baseOf(pk.base).short} skladi`); break; }
    case 'pdadd': { if(!st.pd.base) return; addCart(st.pd.id, st.pd.base, st.pd.qty); toast(`Savatga qo‘shildi · ${baseOf(st.pd.base).short} skladi`); break; }
    case 'qty': {
      const ctx = d.ctx, dlt = +d.d;
      if(ctx==='pd'){ const p = PM[st.pd.id]; st.pd.qty = Math.max(pmin(p), st.pd.qty + dlt*(p.step||1)); refreshPd(); }
      else if(ctx==='pick'){ const p = PM[st.pick.pid]; st.pick.qty = Math.max(pmin(p), st.pick.qty + dlt*(p.step||1)); pickSheet(); }
      else if(ctx==='cart'){ const c = st.cart[+d.i], p = PM[c.pid]; c.qty = Math.max(pmin(p), c.qty + dlt*(p.step||1)); render(false); }
      break; }
    case 'rm': st.cart.splice(+d.i,1); render(false); toast('Savatdan olib tashlandi'); break;
    case 'chbase': { const c = st.cart[+d.i]; st.pick = {pid:c.pid, base:c.base, qty:c.qty, replace:+d.i}; pickSheet(); break; }
    case 'ship': { st.co.ship[d.base].mode = d.mode; render(false); break; }
    case 'slot': st.co.ship[d.base].slot = +d.i; render(false); break;
    case 'pay': st.co.pay = d.id; render(false); break;
    case 'placeorder': if(needAuth('rasmiylashtirish')) break; startPay(); break;
    case 'gocat': st.cat = d.cat; go('katalog'); break;
    case 'cat': st.cat = d.cat; document.querySelectorAll('.cats .cat').forEach(b=>b.classList.toggle('on', b.dataset.cat===st.cat)); updateCatalog(); break;
    case 'fbase': st.f.base = d.base; if(d.keep){ document.querySelectorAll('.sheet [data-act="fbase"]').forEach(b=>b.classList.toggle('on', b.dataset.base===d.base)); } else { render(false); } break;
    case 'fsort': st.f.sort = d.v; document.querySelectorAll('[data-act="fsort"]').forEach(b=>b.setAttribute('aria-pressed', b.dataset.v===d.v)); break;
    case 'filters': filterSheet(); break;
    case 'applyf': st.f.max = $('fmax').value; st.f.stock = $('fstock').checked; closeSheet(); render(false); break;
    case 'resetf': st.f = {base:'all', stock:false, sort:'pop', max:''}; st.cat='all'; st.q=''; $('q').value=''; closeSheet(); render(false); break;
    case 'basecat': st.f.base = d.base; st.cat='all'; go('katalog'); break;
    case 'smmode': st.smMode = d.v; render(false); break;
    case 'sm': { st.sm[d.k] = d.v; $('smf').innerHTML = smForm(); $('smr').innerHTML = smRes(); break; }
    case 'smon': { const o = st.smo[d.key] ||= {}; o.on = el.checked; $('smr').innerHTML = smRes(); break; }
    case 'smvar': varSheet(d.key, +d.pid); break;
    case 'smalt': { const o = st.smo[d.key] ||= {}; o.pid = +d.pid; o.base = null; o.on = true; $('smr').innerHTML = smRes(); varSheet(d.key, +d.key.split(':')[1]); break; }
    case 'smcart': { const R = calcSmeta(); let n=0; R.secs.forEach(s=>s.items.forEach(i=>{ if(i.on){ addCart(i.cur, i.base, i.qty, 'smeta'); n++; } })); toast(`${n} ta material savatga qo‘shildi`); break; }
    case 'smelon': st.elonSmeta = true; break;
    case 'usta': { closeSheet(); ustaSheet(MASTERS.find(m=>m.id===+d.id)); break; }
    case 'uspec': st.uspec = d.spec; render(false); break;
    case 'uspecgo': st.uspec = d.spec; st.utab='ustalar'; break;
    case 'utab': st.utab = d.v; render(false); break;
    case 'toptab': st.toptab = d.v; render(false); break;
    case 'oftab': st.oftab = d.v; render(false); break;
    case 'noop': toast('Prototip: bu qism keyingi bosqichda'); break;
  }
});
document.addEventListener('keydown', e => {
  if(e.key==='Escape' && $('ov').classList.contains('open')) closeSheet();
  if((e.key==='Enter'||e.key===' ') && e.target.matches('.opt[data-act]')){ e.preventDefault(); e.target.click(); }
});
document.addEventListener('change', e => {
  const t = e.target;
  if(t.name && t.name.startsWith('base-')){
    const ctx = t.dataset.ctx;
    if(ctx==='pd'){ st.pd.base = t.value; render(false); }
    else if(ctx==='pick'){ st.pick.base = t.value; if(st.pick.replace!==undefined){ const c = st.cart[st.pick.replace]; c.base = t.value; closeSheet(); render(false); toast(`Baza o‘zgartirildi: ${baseOf(c.base).short}`); return; } pickSheet(); }
    else if(ctx.startsWith('sm:')){ const key = ctx.slice(3), o = st.smo[key] ||= {}; const it = st.smLast.secs.flatMap(s=>s.items).find(i=>i.key===key); o.pid = it.cur; o.base = t.value; o.on = true; $('smr').innerHTML = smRes(); varSheet(key, +key.split(':')[1]); }
    return;
  }
  if(t.dataset.smb){ st.sm[t.dataset.smb] = t.checked; $('smf').innerHTML = smForm(); $('smr').innerHTML = smRes(); return; }
  if(t.dataset.act==='unload'){ st.co.ship[t.dataset.base].unload = t.checked; render(false); return; }
  if(t.dataset.qty==='cart'){ render(false); return; }
  if(t.dataset.qty==='pick' && st.pick){ pickSheet(); return; }
  if(t.id==='e-file'){ $('e-fn').textContent = t.files.length ? `${t.files.length} ta fayl: ${[...t.files].map(f=>f.name).join(', ')}` : 'Rasm yoki chizma qo‘shing (ixtiyoriy)'; }
});
document.addEventListener('input', e => {
  const t = e.target;
  if(t.id==='q'){ st.q = t.value; $('qx').hidden = !t.value; const [r] = route(); if(r==='ustalar'){ render(false); t.focus(); return; } if(r!=='katalog'){ go('katalog'); } else updateCatalog(); return; }
  if(t.dataset.smk){ const v = parseFloat(t.value); st.sm[t.dataset.smk] = isNaN(v) ? 0 : Math.max(0, Math.min(v, t.dataset.smk==='S' ? 600 : 50)); const a = $('sm-area'); if(a) a.textContent = fmtQ(wallArea(st.sm)) + ' m²'; $('smr').innerHTML = smRes(); return; }
  if(t.dataset.qty){ const ctx = t.dataset.qty, v = parseInt(t.value,10); if(isNaN(v)) return;
    if(ctx==='pd'){ st.pd.qty = Math.max(1,v); const p = PM[st.pd.id]; $('pdt').innerHTML = pdTotal(p); $('pdw').textContent = `${p.unit} · ${fmtQ(p.w*st.pd.qty)} kg`; }
    if(ctx==='pick'){ st.pick.qty = Math.max(1,v); }
    if(ctx==='cart'){ st.cart[+t.dataset.i].qty = Math.max(1,v); }
  }
  if(t.id==='addr') st.co.addr = t.value; if(t.id==='cphone') st.co.phone = t.value; if(t.id==='cname') st.co.name = t.value;
});
document.addEventListener('submit', e => {
  e.preventDefault();
  if(e.target.id==='srchf'){ go('katalog'); return; }
  if(e.target.dataset.role==='elon'){
    if(needAuth('elon')) return;
    const post = {title:$('e-title').value.trim()||'Usta kerak', spec:$('e-spec').value, vol:$('e-vol').value.trim()||'—', dist:$('e-dist').value, budget:+$('e-budget').value||0, smeta:$('e-sm').checked, resp:[]};
    st.posts.unshift(post); st.utab='elonlar'; st.elonSmeta=false; go('ustalar'); toast('E’lon joylandi');
    const cands = MASTERS.filter(m=>m.spec===post.spec);
    setTimeout(()=>{ if(cands[0]){ post.resp.push({id:cands[0].id, text:`Ko‘rib chiqdim, ${post.vol} uchun ertaga obyektga borib o‘lchab beraman.`}); if(route()[0]==='ustalar') render(false); toast('Yangi taklif keldi'); } }, 3500);
    setTimeout(()=>{ if(cands[1]){ post.resp.push({id:cands[1].id, text:'Shu hafta boshlashim mumkin, narxni o‘lchovdan keyin aytaman.'}); if(route()[0]==='ustalar') render(false); } }, 7000);
  }
});
function refreshPd(){ const p = PM[st.pd.id]; const inp = document.querySelector('[data-qty="pd"]'); if(inp) inp.value = st.pd.qty; $('pdt').innerHTML = pdTotal(p); $('pdw').textContent = `${p.unit} · ${fmtQ(p.w*st.pd.qty)} kg`; }
function placeOrder(){
  const G = groups(); let no = Math.max(1052, ...st.orders.map(o=>o.no)) + 1; const made = [];
  const sub = G.reduce((a,g)=>a+g.sub,0), ship = G.reduce((a,g)=>a+g.cost,0); let disc = promoDisc(sub, ship);
  const ad = st.user && (st.addrs.find(a=>a.id===st.co.addrId) || st.addrs.find(a=>a.def) || st.addrs[0]);
  G.forEach(g => {
    const own = g.sub + g.cost, dd = Math.min(disc, own); disc -= dd;
    st.orders.unshift({no, date:'Bugun, '+new Date().toTimeString().slice(0,5), base:g.base, mode:g.ship.mode, items:g.items.map(i=>({pid:i.pid, qty:i.qty, price:i.price})), ship:g.cost, disc:dd, status:1, fromSmeta:g.items.some(i=>i.src), code: g.ship.mode==='pickup' ? String(1000+Math.floor(Math.random()*9000)) : null, slot: g.ship.mode==='deliv' ? SLOTS[g.ship.slot] : null, pay:st.co.pay, addr: g.ship.mode==='deliv' ? (ad ? `${ad.text}, ${dname(ad.dist)} tumani` : (st.co.addr || distOf().name+' tumani')) : null});
    made.push(no++);
  });
  st.notif.unshift({id:Date.now(), ic:'check', t:`Buyurtma №${made[0]} qabul qilindi`, x:'Do‘kon 15 daqiqa ichida tasdiqlaydi', time:'Hozir', read:false, go:'#buyurtma-'+made[0]});
  st.cart = []; st.co.ship = {}; st.co.promo = null; st.lastMade = made; go('tayyor');
}

/* ===================== DEVICE ===================== */
function setDev(d){
  if(innerWidth < 720) d = 'desk';
  $('stage').classList.toggle('phone', d==='phone');
  document.querySelectorAll('[data-dev]').forEach(b=>b.setAttribute('aria-pressed', b.dataset.dev===d));
  scrollTopNow();
}
addEventListener('resize', ()=>{ if(innerWidth<720 && $('stage').classList.contains('phone')) setDev('desk'); });
addEventListener('hashchange', ()=>{ closeSheet(); render(); });
shell(); setDev(innerWidth<720 ? 'desk' : 'phone'); render();
