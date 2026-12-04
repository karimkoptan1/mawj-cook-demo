(function(){
'use strict';
var KEY='mawj_cook_v1';
var S=load();
function load(){try{var s=JSON.parse(localStorage.getItem(KEY));if(s&&s.req)return s}catch(e){}
 var r={};ITEMS.forEach(function(i){if(i.base)r[i.id]=i.q});
 return {lang:'en',crew:21,cost:8.5,stock:28,req:r,audit:[],view:'home',arg:null}}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
function T(k){return (UI[S.lang]||UI.en)[k]||UI.en[k]}
function item(id){return ITEMS.filter(function(i){return i.id===id})[0]}
function nm(o){return o.n[S.lang]||o.n.en}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function log(a){S.audit.push({t:new Date().toISOString(),a:a});save()}
var LOGO='<svg viewBox="0 0 60 50" fill="none" stroke="#1f7bc4" stroke-width="5" stroke-linecap="round"><path d="M5 12q6-7 12 0t12 0t12 0t12 0"/><path d="M5 26q6-7 12 0t12 0t12 0t12 0"/><path d="M5 40q6-7 12 0t12 0t12 0t12 0"/></svg>';
function head(sub){return '<div class="hd">'+LOGO+'<div class="t"><h1>MAWJ</h1><small>'+esc(sub)+'</small></div><button class="pill" data-a="lang"><i></i>'+esc(langName())+'</button></div>'}
function langName(){return LANGS.filter(function(l){return l[0]===S.lang})[0][1]}
function fmt(n){return (Math.round(n*100)/100).toString()}
function dotv(c,cls){return '<div class="ph '+(cls||'')+'" style="'+(cls?'background:'+cls:'')+'"></div>'}
function dot(c,bg,cls){return '<div class="ph '+(cls||'')+'"'+(bg?' style="background:'+bg+'"':'')+'><div class="dot" style="background:'+c+'"></div></div>'}
function render(){
 var v=S.view,h='';document.documentElement.dir=S.lang==='ar'?'rtl':'ltr';document.documentElement.lang=S.lang;
 var back='<button class="back" data-a="home">&larr; '+esc(T('back'))+'</button>';
 if(v==='home'){h='<div class="card">'+head(T('sub'))+'<div class="vessel">'+esc(T('vessel'))+'</div><div class="stats"><div class="stat"><span>'+esc(T('crew'))+'</span><b>'+S.crew+'</b></div><div class="stat"><span>'+esc(T('cost'))+'</span><b>$'+S.cost.toFixed(2)+'</b></div><div class="stat"><span>'+esc(T('stock'))+'</span><b>'+S.stock+' '+esc(T('days'))+'</b></div></div><div class="grid3">'+
 TILES.map(function(t){return '<button class="tile" data-a="go" data-v="'+t[0]+'"><i></i><b>'+t[1]+'</b><em>'+t[2]+'</em></button>'}).join('')+'</div><div class="foot">'+esc(T('offline'))+'</div></div>'}
 else if(v==='req'){var vis=ITEMS.filter(function(i){return i.base||S.req[i.id]>0});
  h='<div class="card">'+head(T('newreq'))+'<button class="sel" data-a="lang"><span>'+esc(langName())+'</span><span>&#8964;</span></button><div class="items">'+vis.map(function(i){var q=S.req[i.id]||0;
  return '<div class="it">'+dot(i.c)+'<h3>'+esc(nm(i))+'</h3><div class="ar">'+(S.lang==='ar'?'':esc(i.n.ar))+'</div><div class="pr" dir="ltr" style="text-align:start">$'+i.p+'/'+(i.u==='pcs'?'pc':i.u)+'</div><div class="qty"><button class="rb" data-a="dec" data-i="'+i.id+'">&minus;</button><b dir="ltr">'+q+' '+i.u+'</b><button class="rb" data-a="inc" data-i="'+i.id+'">+</button></div></div>'}).join('')+'</div><button class="btn" data-a="review">'+esc(T('review'))+'</button>'+back+'</div>'}
 else if(v==='review'){var tot=0;var rows=ITEMS.filter(function(i){return S.req[i.id]>0}).map(function(i){var q=S.req[i.id],l=q*i.p;tot+=l;return '<tr><td>'+esc(nm(i))+'</td><td class="n">'+q+' '+i.u+'</td><td class="n">$'+fmt(l)+'</td></tr>'}).join('');
  h='<div class="card">'+head(T('review'))+'<table><tr><th>'+esc(T('item'))+'</th><th class="n">'+esc(T('qty'))+'</th><th class="n">$</th></tr>'+rows+'<tr><th>'+esc(T('total'))+'</th><th></th><th class="n">$'+fmt(tot)+'</th></tr></table><button class="btn" data-a="export">'+esc(T('export'))+'</button><button class="back" data-a="req">&larr; '+esc(T('back'))+'</button></div>'}
 else if(v==='rec'){var cu=S.arg||'';var rs=RECIPES.filter(function(r){return !cu||r.cu===cu});var cus=['Arabic','Filipino','Chinese','Spanish','Egyptian','Greek'];
  h='<div class="card">'+head(T('recipebook')+' · '+UI.ar.recipebook)+'<select class="sel" data-a="cuisine"><option value="">'+esc(T('allc'))+'</option>'+cus.map(function(c){return '<option'+(c===cu?' selected':'')+'>'+c+'</option>'}).join('')+'</select><div class="rg">'+rs.map(function(r){return '<button class="rc" data-a="recipe" data-r="'+r.id+'">'+dot(r.c,r.bg)+'<b>'+esc(nm(r))+'</b><small>'+r.cu+' Cuisine</small></button>'}).join('')+'</div>'+back+'</div>'}
 else if(v==='recipe'){var r=RECIPES.filter(function(x){return x.id===S.arg.id})[0],sv=S.arg.sv,k=sv/21;
  h='<div class="card">'+head(T('recipe')+' · '+r.n.en.toUpperCase())+dot(r.c,r.bg,'big')+'<div class="rtitle">'+esc(r.n.en)+' <span>'+esc(r.n.ar)+'</span></div><div class="meta">'+r.cu+' Cuisine · '+r.min+' '+esc(T('min'))+'</div><div class="serv"><span>'+esc(T('servings'))+': '+sv+' '+esc(T('crewu'))+'</span><div><button class="rb" data-a="sv" data-d="-1">&minus;</button><button class="rb" data-a="sv" data-d="1">+</button></div></div>'+
  r.ing.map(function(g){var i=item(g[0]);return '<div class="ing"><span>'+esc(nm(i))+'</span><span><span class="a">'+(S.lang==='ar'?'':esc(i.n.ar))+'</span> <b dir="ltr">'+fmt(g[1]*k)+' '+i.u+'</b></span></div>'}).join('')+
  '<ol class="st">'+r.steps.map(function(s){return '<li>'+esc(s)+'</li>'}).join('')+'</ol><button class="btn" data-a="addall">'+esc(T('addall'))+'</button><div class="small">'+esc(T('note'))+'</div><button class="back" data-a="rec">&larr; '+esc(T('back'))+'</button></div>'}
 else if(v==='set'){h='<div class="card">'+head(T('settings'))+'<label class="field">'+esc(T('crew'))+'<input id="s_crew" type="number" min="1" value="'+S.crew+'"></label><label class="field">'+esc(T('cost'))+' ($)<input id="s_cost" type="number" step="0.01" min="0" value="'+S.cost+'"></label><label class="field">'+esc(T('stock'))+' ('+esc(T('days'))+')<input id="s_stock" type="number" min="0" value="'+S.stock+'"></label><button class="btn" data-a="savecfg">'+esc(T('save'))+'</button><button class="link" data-a="go" data-v="about">'+esc(T('credits'))+'</button><br>'+back+'</div>'}
 else if(v==='about'){h='<div class="card">'+head(T('about'))+'<p><b>Recipes:</b> Wikibooks Cookbook, CC BY-SA 4.0<br><b>Chinese:</b> HowToCook, Unlicense<br><b>Dataset:</b> UniTools open recipes, CC BY-SA 4.0<br><b>Old books:</b> public domain, rewritten<br><b>Photos:</b> Wikimedia Commons, author and licence under each photo, or images the company owns<br><b>Egyptian/Filipino:</b> written by the REK NAV Cook team</p><p>Recipe text stays under CC BY-SA. App code is not affected.</p><p class="small">This demo build uses synthetic recipes and placeholder pictures.</p><button class="back" data-a="set">&larr; '+esc(T('back'))+'</button></div>'}
 else if(v==='rep'){var a=S.audit.slice().reverse().slice(0,60);h='<div class="card">'+head(T('reports'))+(a.length?'<table>'+a.map(function(x){return '<tr><td>'+esc(x.t.slice(0,16).replace('T',' '))+'</td><td>'+esc(x.a)+'</td></tr>'}).join('')+'</table>':'<p class="meta">&mdash;</p>')+back+'</div>'}
 else{var t=TILES.filter(function(x){return x[0]===v})[0]||['','',''];h='<div class="card">'+head(t[1]+' · '+t[2])+'<p class="meta" style="margin-top:18px">'+esc(T('soon'))+'</p>'+back+'</div>'}
 document.getElementById('app').innerHTML=h;
}
function langMenu(){var m=document.createElement('div');m.className='menu';m.style.top='150px';m.innerHTML=LANGS.map(function(l){return '<div data-a="setlang" data-l="'+l[0]+'" style="'+(l[0]==='ar'?'text-align:right':'')+'">'+(l[0]===S.lang?'&#10003; ':'')+l[1]+'</div>'}).join('');document.getElementById('app').appendChild(m)}
function go(v,a){S.view=v;S.arg=a===undefined?null:a;save();render();window.scrollTo(0,0)}
function setq(id,q,why){var i=item(id),o=S.req[id]||0;S.req[id]=q;log(i.n.en+': '+o+' -> '+q+' '+i.u+(q===0?' ('+UI.en.void+')':' ('+why+')'));save()}
function crc(b){var t=crc.t;if(!t){t=crc.t=[];for(var n=0;n<256;n++){var c=n;for(var k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;t[n]=c>>>0}}var c2=0xFFFFFFFF;for(var i=0;i<b.length;i++)c2=t[(c2^b[i])&255]^(c2>>>8);return (c2^0xFFFFFFFF)>>>0}
function zip(files){var enc=new TextEncoder(),parts=[],cd=[],off=0;
 function u16(n){return [n&255,(n>>8)&255]}function u32(n){return [n&255,(n>>8)&255,(n>>16)&255,(n>>>24)&255]}
 files.forEach(function(f){var nb=enc.encode(f[0]),d=enc.encode(f[1]),c=crc(d);
  var lh=[].concat([0x50,0x4b,3,4],u16(20),u16(0x800),u16(0),u16(0),u16(0x21),u32(c),u32(d.length),u32(d.length),u16(nb.length),u16(0));
  parts.push(new Uint8Array(lh),nb,d);
  cd.push([].concat([0x50,0x4b,1,2],u16(20),u16(20),u16(0x800),u16(0),u16(0),u16(0x21),u32(c),u32(d.length),u32(d.length),u16(nb.length),u16(0),u16(0),u16(0),u16(0),u32(0),u32(off)),Array.from(nb));
  off+=lh.length+nb.length+d.length});
 var cds=0;cd.forEach(function(x){parts.push(new Uint8Array(x));cds+=x.length});
 parts.push(new Uint8Array([].concat([0x50,0x4b,5,6],u16(0),u16(0),u16(files.length),u16(files.length),u32(cds),u32(off),u16(0))));
 return new Blob(parts,{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'})}
function exportXlsx(){var rows=[['MAWJ Provisions & Requisition - DEMO (synthetic data)'],['Date',new Date().toISOString().slice(0,10)],['Crew',S.crew],[],['Item','Arabic','Qty','Unit','Unit price (USD)','Line total (USD)']],tot=0;
 ITEMS.forEach(function(i){var q=S.req[i.id];if(q>0){var l=Math.round(q*i.p*100)/100;tot+=l;rows.push([i.n.en,i.n.ar,q,i.u,i.p,l])}});rows.push([],['Total','','','','',Math.round(tot*100)/100]);
 function col(n){return String.fromCharCode(65+n)}
 var sd=rows.map(function(r,ri){return '<row r="'+(ri+1)+'">'+r.map(function(v,ci){var ref=col(ci)+(ri+1);return typeof v==='number'?'<c r="'+ref+'"><v>'+v+'</v></c>':'<c r="'+ref+'" t="inlineStr"><is><t>'+esc(v)+'</t></is></c>'}).join('')+'</row>'}).join('');
 var X='<?xml version="1.0" encoding="UTF-8" standalone="yes"?>';
 var b=zip([['[Content_Types].xml',X+'<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/></Types>'],
 ['_rels/.rels',X+'<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>'],
 ['xl/workbook.xml',X+'<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets><sheet name="Requisition" sheetId="1" r:id="rId1"/></sheets></workbook>'],
 ['xl/_rels/workbook.xml.rels',X+'<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/></Relationships>'],
 ['xl/worksheets/sheet1.xml',X+'<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetData>'+sd+'</sheetData></worksheet>']]);
 var n='MAWJ_Requisition_'+new Date().toISOString().slice(0,19).replace(/[-:T]/g,'')+'.xlsx';
 var a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=n;document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},1500);log('Exported '+n)}
document.addEventListener('click',function(e){var el=e.target.closest('[data-a]');var m=document.querySelector('.menu');if(!el){if(m)m.remove();return}
 var a=el.dataset.a;if(m&&a!=='setlang')m.remove();
 if(a==='go')go(el.dataset.v==='req'||el.dataset.v==='rec'||el.dataset.v==='set'||el.dataset.v==='rep'||el.dataset.v==='about'?el.dataset.v:el.dataset.v);
 else if(a==='home')go('home');else if(a==='req')go('req');else if(a==='rec')go('rec',S.arg&&typeof S.arg==='string'?S.arg:'');
 else if(a==='set')go('set');
 else if(a==='lang'){if(!m)langMenu()}
 else if(a==='setlang'){S.lang=el.dataset.l;save();render()}
 else if(a==='inc'){var i=item(el.dataset.i);setq(i.id,Math.round(((S.req[i.id]||0)+(i.u==='pcs'?10:1))*100)/100,'changed');render()}
 else if(a==='dec'){var i2=item(el.dataset.i);setq(i2.id,Math.max(0,Math.round(((S.req[i2.id]||0)-(i2.u==='pcs'?10:1))*100)/100),'changed');render()}
 else if(a==='review')go('review');else if(a==='export')exportXlsx();
 else if(a==='recipe')go('recipe',{id:el.dataset.r,sv:S.crew});
 else if(a==='sv'){var s=S.arg;s.sv=Math.max(1,s.sv+Number(el.dataset.d));render()}
 else if(a==='addall'){var r=RECIPES.filter(function(x){return x.id===S.arg.id})[0];r.ing.forEach(function(g){var q=Math.ceil(g[1]*S.arg.sv/21*10)/10;setq(g[0],Math.round(((S.req[g[0]]||0)+q)*100)/100,UI.en.added+': '+r.n.en)});go('req')}
 else if(a==='savecfg'){S.crew=Math.max(1,+document.getElementById('s_crew').value||21);S.cost=+document.getElementById('s_cost').value||0;S.stock=+document.getElementById('s_stock').value||0;log('Settings saved');go('home')}
});
document.addEventListener('change',function(e){if(e.target.dataset&&e.target.dataset.a==='cuisine'){S.arg=e.target.value;render()}});
if('serviceWorker' in navigator&&location.protocol.indexOf('http')===0)navigator.serviceWorker.register('sw.js').catch(function(){});
(function(){var h=location.hash.slice(1);if(!h)return;var o={};h.split('&').forEach(function(x){var k=x.split('=');o[k[0]]=k[1]});if(o.lang)S.lang=o.lang;if(o.v){S.view=o.v;S.arg=o.v==='recipe'?{id:o.r||'kabsa',sv:S.crew}:(o.v==='rec'&&o.c?o.c:null)}})();
render();
})();
