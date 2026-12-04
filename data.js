window.LANGS=[['en','English'],['ar','العربية'],['zh','中文'],['fil','Filipino'],['es','Español']];
window.UI={
 en:{sub:'PROVISIONS & REQUISITION',vessel:'VESSEL: SYNTHETIC DEMO VESSEL',crew:'Crew on board',cost:'Daily food cost',stock:'Stock remaining',days:'Days',offline:'Offline mode · Local data on this PC',newreq:'NEW REQUISITION · DRAFT',review:'Review & export Excel',recipebook:'RECIPE BOOK',allc:'All cuisines',recipe:'RECIPE',servings:'Servings',crewu:'crew',addall:'Add all to requisition',note:'Quantities rescale to crew on board. Photo credit and licence shown here for every real photo.',about:'ABOUT & CREDITS',back:'Back',export:'Export Excel',total:'Total',item:'Item',qty:'Qty',price:'Price',soon:'Planned for a later release.',settings:'SETTINGS',reports:'ACTIVITY LOG',void:'voided',added:'added from recipe',changed:'changed',credits:'About & credits',save:'Save',min:'min',home:'Home',cuisine:'Cuisine',lang:'Language'},
 ar:{sub:'التموين والطلبات',vessel:'السفينة: سفينة تجريبية',crew:'الطاقم على السفينة',cost:'تكلفة الغذاء اليومية',stock:'المخزون المتبقي',days:'يوم',offline:'بدون إنترنت · البيانات على هذا الجهاز',newreq:'طلب جديد · مسودة',review:'مراجعة وتصدير Excel',recipebook:'كتاب الوصفات',allc:'كل المطابخ',recipe:'وصفة',servings:'عدد الأفراد',crewu:'فرد',addall:'أضف الكل إلى الطلب',note:'تتغير الكميات حسب عدد الطاقم.',about:'حول والمصادر',back:'رجوع',export:'تصدير Excel',total:'الإجمالي',item:'الصنف',qty:'الكمية',price:'السعر',soon:'مخطط لإصدار لاحق.',settings:'الإعدادات',reports:'سجل النشاط',void:'ملغى',added:'أضيف من وصفة',changed:'تغيّر',credits:'حول والمصادر',save:'حفظ',min:'د',home:'الرئيسية',cuisine:'مطبخ',lang:'اللغة'},
 zh:{sub:'供应与请购',vessel:'船舶：演示船',crew:'船员人数',cost:'每日伙食费',stock:'剩余库存',days:'天',offline:'离线模式 · 数据保存在本设备',newreq:'新请购单 · 草稿',review:'检查并导出 Excel',recipebook:'食谱',allc:'全部菜系',recipe:'食谱',servings:'份数',crewu:'人',addall:'全部加入请购单',note:'用量按船员人数换算。',about:'关于与致谢',back:'返回',export:'导出 Excel',total:'合计',item:'品名',qty:'数量',price:'单价',soon:'计划在后续版本。',settings:'设置',reports:'操作记录',void:'已作废',added:'由食谱添加',changed:'已修改',credits:'关于与致谢',save:'保存',min:'分钟',home:'首页',cuisine:'菜系',lang:'语言'},
 fil:{sub:'PROVISIONS AT REQUISITION',vessel:'BARKO: DEMO NA BARKO',crew:'Crew sakay',cost:'Gastos sa pagkain kada araw',stock:'Natitirang stock',days:'Araw',offline:'Offline · Nasa device na ito ang data',newreq:'BAGONG REQUISITION · DRAFT',review:'Suriin at i-export ang Excel',recipebook:'LIBRO NG RESIPE',allc:'Lahat ng lutuin',recipe:'RESIPE',servings:'Servings',crewu:'crew',addall:'Idagdag lahat sa requisition',note:'Nag-aadjust ang dami ayon sa crew.',about:'TUNGKOL AT CREDITS',back:'Bumalik',export:'I-export ang Excel',total:'Kabuuan',item:'Item',qty:'Dami',price:'Presyo',soon:'Nakaplano sa susunod na bersyon.',settings:'SETTINGS',reports:'TALA NG GAWAIN',void:'na-void',added:'idinagdag mula sa resipe',changed:'binago',credits:'Tungkol at credits',save:'I-save',min:'min',home:'Home',cuisine:'Lutuin',lang:'Wika'},
 es:{sub:'PROVISIONES Y PEDIDOS',vessel:'BUQUE: BUQUE DE DEMOSTRACIÓN',crew:'Tripulación a bordo',cost:'Coste diario de comida',stock:'Existencias restantes',days:'Días',offline:'Sin conexión · Datos en este dispositivo',newreq:'NUEVO PEDIDO · BORRADOR',review:'Revisar y exportar Excel',recipebook:'LIBRO DE RECETAS',allc:'Todas las cocinas',recipe:'RECETA',servings:'Raciones',crewu:'tripulantes',addall:'Añadir todo al pedido',note:'Las cantidades se ajustan a la tripulación.',about:'ACERCA DE Y CRÉDITOS',back:'Volver',export:'Exportar Excel',total:'Total',item:'Artículo',qty:'Cant.',price:'Precio',soon:'Previsto para una versión posterior.',settings:'AJUSTES',reports:'REGISTRO DE ACTIVIDAD',void:'anulado',added:'añadido desde receta',changed:'modificado',credits:'Acerca de y créditos',save:'Guardar',min:'min',home:'Inicio',cuisine:'Cocina',lang:'Idioma'}
};
window.TILES=[['req','Requisition','طلب التموين'],['inv','Food Inventory','المخزون'],['rec','Recipe Book','كتاب الوصفات'],['plan','Meal Planner','مخطط الوجبات'],['bud','Food Budget','ميزانية الطعام'],['sup','Suppliers','الموردون'],['saf','Food Safety','سلامة الغذاء'],['rep','Reports','التقارير'],['set','Settings','الإعدادات']];
// items: color, unit, price, default qty at 21 crew, base (shown in grid)
window.ITEMS=[
 {id:'chicken',c:'#e9b27a',u:'kg',p:3.5,q:30,base:1,n:{en:'Chicken',ar:'دجاج',zh:'鸡肉',fil:'Manok',es:'Pollo'}},
 {id:'beef',c:'#c0504d',u:'kg',p:8,q:23,base:1,n:{en:'Beef',ar:'لحم بقري',zh:'牛肉',fil:'Baka',es:'Ternera'}},
 {id:'rice',c:'#f1ede4',u:'kg',p:1.2,q:50,base:1,n:{en:'Rice',ar:'أرز',zh:'大米',fil:'Bigas',es:'Arroz'}},
 {id:'potatoes',c:'#d9b36a',u:'kg',p:0.9,q:27,base:1,n:{en:'Potatoes',ar:'بطاطس',zh:'土豆',fil:'Patatas',es:'Patatas'}},
 {id:'eggs',c:'#e9c9a0',u:'pcs',p:0.2,q:120,base:1,n:{en:'Eggs',ar:'بيض',zh:'鸡蛋',fil:'Itlog',es:'Huevos'}},
 {id:'tomatoes',c:'#dc4632',u:'kg',p:1.1,q:18,base:1,n:{en:'Tomatoes',ar:'طماطم',zh:'西红柿',fil:'Kamatis',es:'Tomates'}},
 {id:'onions',c:'#c98fb0',u:'kg',p:0.8,q:0,n:{en:'Onions',ar:'بصل',zh:'洋葱',fil:'Sibuyas',es:'Cebollas'}},
 {id:'tpaste',c:'#b8352a',u:'kg',p:2.4,q:0,n:{en:'Tomato paste',ar:'معجون طماطم',zh:'番茄酱',fil:'Tomato paste',es:'Concentrado de tomate'}},
 {id:'spices',c:'#a8742c',u:'kg',p:9,q:0,n:{en:'Spices',ar:'بهارات',zh:'香料',fil:'Pampalasa',es:'Especias'}},
 {id:'oil',c:'#e6c84a',u:'L',p:2.1,q:0,n:{en:'Oil',ar:'زيت',zh:'食用油',fil:'Mantika',es:'Aceite'}},
 {id:'noodles',c:'#e0c37a',u:'kg',p:1.6,q:0,n:{en:'Noodles',ar:'نودلز',zh:'面条',fil:'Noodles',es:'Fideos'}},
 {id:'lentils',c:'#b98a52',u:'kg',p:1.3,q:0,n:{en:'Lentils',ar:'عدس',zh:'扁豆',fil:'Lentil',es:'Lentejas'}},
 {id:'soy',c:'#5a3a2a',u:'L',p:2.2,q:0,n:{en:'Soy sauce',ar:'صلصة الصويا',zh:'酱油',fil:'Toyo',es:'Salsa de soja'}},
 {id:'vinegar',c:'#d8d3b8',u:'L',p:1.1,q:0,n:{en:'Vinegar',ar:'خل',zh:'醋',fil:'Suka',es:'Vinagre'}},
 {id:'zucchini',c:'#7aa65a',u:'kg',p:1.4,q:0,n:{en:'Eggplant',ar:'باذنجان',zh:'茄子',fil:'Talong',es:'Berenjena'}}
];
// recipes: ingredients are quantities for 21 crew (synthetic demo amounts)
window.RECIPES=[
 {id:'kabsa',cu:'Arabic',c:'#e9b27a',bg:'#f4e4d0',min:60,n:{en:'Chicken Kabsa',ar:'كبسة الدجاج',zh:'鸡肉卡布萨',fil:'Chicken Kabsa',es:'Kabsa de pollo'},
  ing:[['chicken',18],['rice',12],['onions',4],['tpaste',1.5],['spices',0.6],['oil',1.2]],
  steps:['Brown onions in oil.','Add chicken, spices, tomato paste.','Add rice and water, cook covered 20 min.']},
 {id:'adobo',cu:'Filipino',c:'#c8853c',bg:'#eddfd2',min:50,n:{en:'Chicken Adobo',ar:'دجاج أدوبو',zh:'菲式鸡肉阿多波',fil:'Chicken Adobo',es:'Pollo adobo'},
  ing:[['chicken',16],['soy',1.5],['vinegar',1.2],['onions',2],['rice',10],['oil',0.6]],
  steps:['Simmer chicken in soy sauce, vinegar and onions.','Cook until the sauce thickens.','Serve with steamed rice.']},
 {id:'noodles',cu:'Chinese',c:'#d9a24a',bg:'#e8eddf',min:35,n:{en:'Beef Noodles',ar:'نودلز باللحم',zh:'牛肉面',fil:'Beef Noodles',es:'Fideos con ternera'},
  ing:[['beef',6],['noodles',6],['soy',0.8],['onions',2],['oil',0.5]],
  steps:['Stir-fry beef and onions in oil.','Add soy sauce and water, simmer.','Add boiled noodles and mix.']},
 {id:'paella',cu:'Spanish',c:'#e3ae3c',bg:'#f5ecd0',min:55,n:{en:'Spanish Paella',ar:'باييا إسبانية',zh:'西班牙海鲜饭',fil:'Spanish Paella',es:'Paella'},
  ing:[['chicken',8],['rice',10],['tomatoes',3],['onions',2],['oil',0.8],['spices',0.3]],
  steps:['Fry chicken and onions, add tomatoes.','Add rice, spices and water.','Cook uncovered until the rice is dry.']},
 {id:'koshari',cu:'Egyptian',c:'#bf6a43',bg:'#f0e0df',min:60,n:{en:'Koshari',ar:'كشري',zh:'埃及库沙里',fil:'Koshari',es:'Koshari'},
  ing:[['rice',6],['lentils',4],['noodles',3],['tomatoes',4],['onions',4],['oil',1]],
  steps:['Boil rice, lentils and noodles separately.','Make tomato sauce with onions.','Layer and serve with fried onions.']},
 {id:'moussaka',cu:'Greek',c:'#7aa65a',bg:'#e2e9f1',min:75,n:{en:'Moussaka',ar:'مسقعة',zh:'希腊茄盒',fil:'Moussaka',es:'Musaka'},
  ing:[['zucchini',8],['beef',5],['potatoes',5],['tomatoes',3],['onions',2],['oil',1]],
  steps:['Fry eggplant and potato slices.','Cook beef with onions and tomatoes.','Layer and bake 40 min.']}
];
