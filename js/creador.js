// Panel del creador: todas las empresas en un solo lugar, aparte de lo que ve cada una
const CRE={on:0,id:0,q:'',f:'',o:'v',l:null,d:null,m:'',nk:null,t:'res',w:0,en:0},MEM={};
const LS={g:k=>{try{const v=localStorage.getItem(k);if(v!=null)return v}catch(e){}return MEM[k]??null},s:(k,v)=>{MEM[k]=v;try{localStorage.setItem(k,v)}catch(e){}},d:k=>{delete MEM[k];try{localStorage.removeItem(k)}catch(e){}}};
// ---------- Empresas de ejemplo de la demostración
const EJE=[{id:'demo',n:'Distribuidora Central',f:1,t:3,al:420},{id:'sur',n:'Mayorista del Sur',f:1.9,t:3,al:310,w:0,arx:1},{id:'dulce',n:'Golosinas Andinas',f:.55,t:2,al:180,w:1,men:[4,10],caida:.55},{id:'pedro',n:'Almacén Don Pedro',f:.22,t:1,al:95,w:2,men:[2,4,6,9,10,11,14,18],arx:1},{id:'puente',n:'Bebidas El Puente',f:.4,t:2,al:260,w:3,men:[4,6,10,14],sus:1,uso:41},{id:'valle',n:'Frutos del Valle',nue:1,t:2,al:2}];
const NEJ=['Rocío M.|Darío P.|Lucas V.|Emilia S.|Fabián T.|Norma G.|Julián A.|Vanesa R.|Omar D.|Cintia L.|Esteban Q.|Paola B.|Rubén C.|Sofía N.|Alicia H.|Mario F.|Diego W.|Teresa K.','Walter S.|Noelia F.|Matías G.|Lorena P.|Sergio B.|Ana C.|Ramiro L.|Belén T.|Claudio M.|Judith R.|Víctor N.|Eliana D.|Jorge A.|Mónica V.|Patricia O.|Ernesto H.|Gisela Q.|Alberto Z.','Pedro A.|Susana A.|Leandro C.|Irma T.|Kevin D.|Rosa B.|Martín E.|Delia F.|Hernán G.|Yanina P.|Oscar R.|Liliana S.|Bruno V.|Marta N.|Aldo M.|Graciela L.|Facundo Q.|Inés W.','Ariel B.|Tamara D.|Nicolás E.|Viviana G.|Gastón H.|Débora J.|Ulises L.|Carina M.|Félix N.|Olga O.|Sandro P.|Miriam Q.|Alan R.|Betina S.|Ciro T.|Dora U.|Ezequiel V.|Fernanda W.'].map(x=>x.split('|'));
const CEJ=['La Ribera|El Faro|Los Tilos|San Telmo|La Unión|El Molino|Santa Rita|Los Álamos|La Plaza|El Progreso|Don Luis|La Estación|El Trébol|San Martín|Las Rosas|El Puerto|La Loma|Los Pinos|La Colmena|El Sauce|Santa Ana|La Amistad','El Andén|Los Hermanos|La Cumbre|El Cerro|San Roque|La Terminal Vieja|El Nogal|Los Cedros|La Merced|El Mirador|Doña Elsa|La Rotonda|El Jardín|San Cayetano|Las Lomas|El Paso|La Vereda|Los Robles|La Pérgola|El Ombú|Santa Lucía|La Paz','Vecina Marta|Los Nietos|La Cuadra|El Timbre|San José Obrero|La Escuela|El Patio|Los Primos|La Curva|El Farol|Doña Tita|La Placita|El Gallo|San Pedro|Las Flores|El Atajo|La Esquinita|Los Gómez|La Siesta|El Fogón|Santa Fe|La Yapa','El Dique|Los Sauces|La Bajada|El Muelle|San Antonio|La Costanera|El Aljibe|Los Naranjos|La Vuelta|El Remanso|Doña Pepa|La Isla|El Ancla|San Lorenzo|Las Garzas|El Bote|La Orilla|Los Ceibos|La Barranca|El Cauce|Santa Clara|La Balsa'].map(x=>x.split('|'));
const conS=(x,f)=>{const a=S;S=x;syncV();try{return f()}finally{S=a;syncV()}},keyE=i=>i==='demo'?'gestion-alimentos-3':i==='mia'?'gestion-mi-empresa':'gestion-emp-'+i,idA=()=>KEY==='gestion-alimentos-3'?'demo':KEY==='gestion-mi-empresa'?'mia':KEY.slice(12);
const regE=()=>{let r;try{r=JSON.parse(LS.g('gestion-empresas'))}catch(e){}return{e:{},n:[],...(r||{})}},regG=(i,o)=>{const r=regE();r.e[i]={...r.e[i],...o};LS.s('gestion-empresas',JSON.stringify(r))},actE=i=>regE().e[i]?.act??!EJE.find(e=>e.id===i)?.sus;
// una empresa de ejemplo se arma a partir de la principal, con otra gente, otros clientes y otro volumen
function fresE(i){const j=EJE.find(e=>e.id===i);if(!j||i==='demo')return JSON.parse(CERO);if(j.nue){const x=vacia(j.n,'Valeria C.','RI',j.t);x.jor=[];return x}
 let t=conS(JSON.parse(CERO),()=>{mejorar2();mejorar3();mejorar4();mejorar7();mejorar8();return JSON.stringify(S)});const o=JSON.parse(t),cb=[],P=NEJ[j.w],C=CEJ[j.w];o.clis.forEach((c,k)=>cb.push([c.n,c.n.split(' ')[0]+' '+C[k%C.length]+(k>=C.length?' 2':'')]));let k=0;o.users.forEach(u=>{if(!u.gen&&!u.r.some(r=>['cli','admin','con'].includes(r))){const n=P[k++%P.length];cb.push([u.n,n],[u.n.split(' ')[0],n.split(' ')[0]])}});
 cb.sort((a,b)=>b[0].length-a[0].length).forEach(([a],n)=>{t=t.split(a).join('\u0001'+n+'\u0002')});cb.forEach(([,b],n)=>{t=t.split('\u0001'+n+'\u0002').join(b)});const x=JSON.parse(t),q=(v,f)=>Math.max(1,Math.round(v*f));
 x.emp={...x.emp,n:j.n,logo:'',cuit:j.arx?['30111111118','30222222229'][j.w/2]:'',dir:'',tel:''};x.mods=preset(j.t);x.log=[];if(j.men)x.users=x.users.filter(u=>!j.men.includes(u.id));if(j.f<1)x.clis=x.clis.filter(c=>c.n.startsWith('Consumidor')||x.peds.some(o=>o.c===c.n)||x.fac.some(o=>o.c===c.n));const cor=ago(j.sus?j.uso:0),a28=ago(27);
 x.his=x.his.filter(r=>!j.sus||r.d<=cor);x.hvr=x.hvr.filter(r=>!j.sus||r.d<=cor);x.his.forEach(r=>r.l.forEach(l=>{if(!l[1])return;const n=q(l[1],j.f*(j.caida&&r.d>=a28?j.caida:1)),z=n/l[1];l[1]=n;l[2]=Math.round(l[2]*z);l[3]=Math.round(l[3]*z)}));x.hga.forEach(g=>g.a=Math.round(g.a*j.f));x.ojs.forEach(g=>{if(g.t!=='efec')g.m=q(g.m,j.f)});x.clis.forEach(c=>(c.ini||[]).forEach(y=>y.a=Math.round(y.a*j.f)));if(j.sus)x.users.forEach(u=>u.ini=0);if(j.arx)x.arx={csr:1,cert:1,vence:Date.now()+(j.w?20:500)*864e5,pv:4,activa:1};if(!j.sus)x.log=x.peds.slice(-3).reverse().map((o,n)=>({t:Date.now()-(n*47+j.w*13+9)*6e4,w:(x.users.find(u=>u.id===o.by)||x.users[0]).n,x:`Cargó el pedido ${o.id}`}));x.in=0;return x}
const CHE={},stE=i=>{if(KEY===keyE(i)&&S)return S;const r=LS.g(keyE(i));if(CHE[i]&&CHE[i].r===r)return CHE[i].x;let x=null;try{x=JSON.parse(r)}catch(e){}x=x?.ver===2?{...JSON.parse(CERO),...base7(x)}:fresE(i);CHE[i]={r,x};return x};
// resumen de la empresa que está cargada
const resE=()=>{const v=(a,b)=>sum1(filas(a,b).map(net)),nu=S.modo==='mia',pm=PM();return{ul:(S.log||[]).slice(0,6),us:S.users.filter(u=>u.on&&!u.bo&&!u.gen&&!u.r.some(r=>['cli','admin'].includes(r))).length,cl:S.clis.length,pr:S.prods.length,pe:S.peds.filter(o=>!o.dl).length,v:Math.round(v(ago(27),hoy())),va:Math.round(v(ago(55),ago(28))),deu:Math.round(sum1(S.clis.map(c=>Math.max(0,bal(c.n))))),arca:arOn()?1:0,arv:arD().vence||0,er:'',pm:nu?[pm.filter(x=>x[2]).length,pm.length]:null}};
const CDL={vt:'Ventas sin IVA',
list:async()=>{const r=regE(),h=Date.now();return[...EJE.filter(e=>!r.e[e.id]?.x),...(LS.g(keyE('mia'))?[{id:'mia'}]:[]),...r.n].map(j=>{const x=stE(j.id),y=r.e[j.id]||{};return{id:j.id,n:x.emp.n,logo:x.emp.logo||'',cuit:x.emp.cuit||'',act:actE(j.id)?1:0,al:j.t0||(j.al?h-j.al*864e5:0),uso:y.uso||(j.uso?h-j.uso*864e5:j.nue?0:h-36e5),mods:x.mods,...conS(x,resE)}})},
det:async i=>{const x=stE(i);return{us:x.users.filter(u=>!u.bo&&!u.gen).map(u=>({id:u.id,n:u.n,r:u.r,on:u.on,ac:u.r.includes('admin')?'':accE(i,u)})),log:(x.log||[]).slice(0,20)}},
// guarda un cambio en una empresa sin entrar en ella
_c:(i,f,t)=>{const x=stE(i);f(x);x.log=[{t:Date.now(),w:gA().n+' (ADMIN)',x:t},...(x.log||[])];LS.s(keyE(i),JSON.stringify(x));delete CHE[i]},
estado:async(i,on)=>{regG(i,{act:!!on});logA(`${on?'Activó':'Suspendió'} la empresa`,i)},datos:async(i,d)=>CDL._c(i,x=>{Object.assign(x.emp,d)},'Cambió los datos de la empresa'),modulos:async(i,m,t)=>CDL._c(i,x=>{x.mods=m},t),nombre:async(i,n)=>CDL._c(i,x=>{x.emp.n=n},`Cambió el nombre de la empresa a ${n}`),
persona:async(i,u,on)=>CDL._c(i,x=>{const p=x.users.find(p=>p.id===u);p.on=on;if(!on)p.ini=0},`${on?'Activó':'Suspendió'} a ${stE(i).users.find(p=>p.id===u)?.n}`),
crear:async(n,u,t)=>{const r=regE(),id='c'+Date.now().toString(36);r.n.push({id,t0:Date.now()});LS.s('gestion-empresas',JSON.stringify(r));LS.s(keyE(id),JSON.stringify(vacia(n,u,'RI',t)));logA('Creó la empresa',id);return{id}},
entrar:async i=>{abrirEm(i);regG(i,{uso:Date.now()});const a=S.users.find(u=>u.r.includes('admin'));a.on=1;Object.assign(S,{act:a.id,tour:-1});CRE.on=0;a.n=gA().n+' (ADMIN)';note('Entró ADMIN');entrar(a.id)},
legal:async()=>regE().lg||{},legalG:async d=>{const r=regE();r.lg=d;LS.s('gestion-empresas',JSON.stringify(r))},
borrar:async(i,n)=>{if(i==='demo')throw new Error('Distribuidora Central es la empresa principal de la demostración y no se borra.');if(quita(n)!==quita(stE(i).emp.n))throw new Error('El nombre no coincide.');logA(`Eliminó la empresa ${stE(i).emp.n} con todos sus datos`);if(idA()===i){KEY=keyE('demo');guarda('demo');S=null;S=stE('demo');delete CHE.demo;syncV();save()}LS.d(keyE(i));delete CHE[i];const r=regE();r.n=r.n.filter(y=>y.id!==i);if(EJE.some(e=>e.id===i))r.e[i]={x:1};else delete r.e[i];LS.s('gestion-empresas',JSON.stringify(r))},
salir:async()=>{CRE.on=0;CRE.ad='';LS.d('gestion-admin');S.in=0;aIng();users();scrollTo(0,0)}};
const apP=async(m,b)=>{let r;try{r=await fetch('/api/panel/'+m,b?{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(b)}:{})}catch(e){throw new Error('No hay conexión con el servidor.')}const j=await r.json().catch(()=>({}));if(!r.ok)throw Object.assign(new Error(j.error||'Algo falló. Probá otra vez.'),{s:r.status});return j};
// antes de salir de la empresa espera que se guarde lo último
const vaciaC=async()=>{if(window.TEC)for(let n=0;n<20&&(n<2||TEC.cola.length);n++)await new Promise(r=>setTimeout(r,250))};
const CDS={srv:1,vt:'Facturado sin IVA',list:()=>apP('empresas'),det:i=>apP('empresa?id='+i),estado:(i,on)=>apP('estado',{id:i,on}),modulos:(i,m)=>apP('modulos',{id:i,mods:m}),nombre:(i,n)=>apP('nombre',{id:i,nombre:n}),persona:(i,u,on)=>apP('persona',{id:i,uid:u,on}),crear:(n,u)=>apP('empresa',{nombre:n,usuario:u}),clave:(i,u)=>apP('clave',{id:i,uid:u}),legal:()=>apP('legal'),legalG:d=>apP('legal',d),borrar:(i,n)=>apP('borrar',{id:i,nombre:n}),entrar:async i=>{await vaciaC();await apP('adentro',{id:i});location.href='/entrar'},salir:async()=>{await apP('salir',{});location.href='/entrar'}};
const CD=window.SRV?CDS:CDL;
const abrirEm=i=>{LS.s(KEY,JSON.stringify(S));const x=stE(i);KEY=keyE(i);guarda(i);S=x;delete CHE[i];syncV();if(i!=='demo'||S.modo==='mia'){mejorar2();mejorar3();mejorar4();mejorar7()}save()};

// ---------- Lo que se ve
const diasU=t=>Math.floor((Date.now()-t)/864e5),usoT=t=>!t?'Nunca entró nadie':diasU(t)<1?'Se usó hoy':diasU(t)===1?'Se usó ayer':`Último uso hace ${diasU(t)} días`,vaE=e=>e.va?Math.round((e.v/e.va-1)*100):null,estC=e=>!e.act?['Suspendida','ro']:e.pm&&e.pm[0]<e.pm[1]?['En puesta en marcha','pm']:['Activa','ok'];
const aleE=e=>{if(!e.act)return[];const l=[],v=vaE(e);if(e.er)l.push('Tiene un problema con ARCA');if(e.pm&&e.pm[0]<e.pm[1])l.push(`Puesta en marcha: ${e.pm[0]} de ${e.pm[1]} pasos`);if(e.uso&&diasU(e.uso)>=7)l.push(`Nadie la usa hace ${diasU(e.uso)} días`);if(v!==null&&v<=-20)l.push(`Vende ${-v} % menos que los 28 días anteriores`);if(e.arca&&e.arv&&e.arv-Date.now()<30*864e5)l.push(`El certificado de ARCA vence en ${Math.max(0,Math.ceil((e.arv-Date.now())/864e5))} días`);if(!e.arca&&!(e.pm&&e.pm[0]<e.pm[1]))l.push('Todavía no conectó ARCA');return l};
const lgE=e=>e.logo?`<img class="lge" src="${esc(e.logo)}" alt="">`:`<span class="lge lgi" data-nt aria-hidden="true">${esc(e.n.split(/\s+/).filter(x=>x.length>2&&x!=='del').slice(0,2).map(x=>x[0]).join('').toUpperCase()||e.n[0])}</span>`,TM=()=>Object.values(M).filter(m=>!m.s).length;
const cb=(a,t,c='',x='')=>`<button data-c2="${a}" class="${c}" ${CRE.w?'disabled':''} ${x}>${t}</button>`;
const filC=()=>{const q=quita(CRE.q),k={v:(a,b)=>b.v-a.v,n:(a,b)=>a.n.localeCompare(b.n),u:(a,b)=>b.uso-a.uso,a:(a,b)=>b.al-a.al}[CRE.o];return CRE.l.filter(e=>(!q||quita(e.n+' '+e.cuit+' '+(e.slug||'')).includes(q))&&(!CRE.f||(CRE.f==='act'?e.act:CRE.f==='sus'?!e.act:CRE.f==='pm'?e.act&&e.pm&&e.pm[0]<e.pm[1]:aleE(e).length))).sort(k)};
const tarE=(e,mx)=>{const[s,c]=estC(e),v=vaE(e),al=aleE(e);return`<article class="cc cem ${e.act?'':'sus'}"><div class="ceh">${lgE(e)}<span><b>${esc(e.n)}</b><br><span class="mut">${usoT(e.uso)}</span></span>${chip(s,c)}</div><div class="cev"><span>${CD.vt}, 28 días</span><b>$ ${corto(e.v)}</b>${v===null?'':`<span class="${v<0?'bad':'pos'}">${v<0?'↓':'↑'} ${Math.abs(v)} %</span>`}<div class="rit"><i style="width:${mx?Math.round(e.v/mx*100):0}%"></i></div></div><p class="mut">${u1(e.us,'persona','personas')}. ${u1(e.cl,'cliente','clientes')}. ${u1(e.pr,'producto','productos')}. ${e.mods.length} de ${TM()} módulos.</p>${al.length?`<ul class="cea">${al.map(a=>`<li>${esc(a)}</li>`).join('')}</ul>`:''}<div class="row">${e.sin?'':cb('entrar:'+e.id,`${ico('chevron-right',18)}Entrar`,'go')}${cb('ver:'+e.id,'Administrar')}</div></article>`};
function lisC(){const l=filC(),mx=Math.max(1,...CRE.l.map(e=>e.v));return l.length?`<div class="ceg">${l.map(e=>tarE(e,mx)).join('')}</div>`:'<p class="mut">No hay empresas con esos filtros.</p>'}
const datN=n=>`<div class="cc"><h4 style="margin-top:0">Pasale estos datos</h4><p>Dirección: ${esc(location.origin)}/e/${esc(n.empresa)}<br>Empresa: <b>${esc(n.empresa)}</b><br>Usuario: <b>${esc(n.usuario)}</b><br>Contraseña temporal: <b>${esc(n.clave)}</b></p><p class="mut">Se muestra una sola vez.</p>${cb('copd','Copiar')}</div>`;
const ultCr=()=>{const l=CRE.l.flatMap(e=>(e.ul||[]).map(x=>[x,e])).sort((a,b)=>b[0].t-a[0].t).slice(0,CRE.um?20:5);return l.length?`<h2>Lo último</h2><div class="cc">${l.map(([x,e])=>`<button class="ulc" data-c2="ver:${e.id}"><b>${esc(x.x)}</b><br><span class="mut">${esc(e.n)}. ${hm(x.t)}. ${esc(x.w)}</span></button>`).join('')}${l.length>=5?cb('um',CRE.um?'Ver menos':'Ver más','lin'):''}</div>`:''};
const legC=()=>{const d=CRE.lg||{},f=prF(d);return`<h2>Política de privacidad</h2><details class="cc" ${CRE.lo?'open':''}><summary>${f.length?`Faltan ${f.length} datos del titular`:'Datos del titular completos'}</summary><form id="cr-g"><p class="mut">Con estos datos la página de privacidad queda completa. Hasta entonces dice que es un borrador.</p>${PRC.map(([k,n,x])=>campo('cg-'+k,n,`${x} value="${esc(d[k]||'')}"`)).join('')}<button class="go wide" style="margin-top:12px">Guardar</button></form></details><p><a href="${CD.srv?'/privacidad':'#privacidad'}" ${CD.srv?'target="_blank"':''}>Ver la página de privacidad</a></p>`};
function inC2(){const l=CRE.l,ac=l.filter(e=>e.act),v=sum1(ac.map(e=>e.v)),va=sum1(ac.map(e=>e.va)),al=ac.filter(e=>aleE(e).length);
 return`<div class="ks">${kpi('Empresas activas',`${ac.length} de ${l.length}`)}${kpi(CD.vt+', 28 días','$ '+corto(v))}${kpi('Contra los 28 anteriores',va?`${v>=va?'↑':'↓'} ${nf(Math.abs(v/va-1)*100,0)} %`:'Sin datos',v<va?'bad':'')}${kpi('Personas que la usan',nf(sum1(ac.map(e=>e.us))))}</div>
${CRE.nk?datN(CRE.nk):''}<details class="cc" ${l.length?'':'open'}><summary>${ico('plus',18)} Empresa nueva</summary><form id="cr-n">${campo('cr-a','Nombre de la empresa','maxlength="40" required')}${CD.srv?campo('cr-b','Usuario de quien la va a administrar','autocapitalize="none" required'):campo('cr-b','Nombre de quien la va a administrar','maxlength="40" required')+elegir('cr-t','Tamaño',[[1,'Comercio'],[2,'Distribuidora'],[3,'Mayorista grande']],2)}<button class="go wide" style="margin-top:12px">Crear</button></form></details>
<h2>Empresas</h2><div class="fils">${`<label class="fil">Buscar<input id="cr-q" type="search" value="${esc(CRE.q)}" placeholder="Nombre o CUIT"></label><label class="fil">Mostrar<select id="cr-f">${opt([['','Todas'],['act','Activas'],['al',`Necesitan atención (${al.length})`],['pm','En puesta en marcha'],['sus','Suspendidas']],CRE.f)}</select></label><label class="fil">Ordenar por<select id="cr-o">${opt([['v','Ventas'],['n','Nombre'],['u','Último uso'],['a','Más nuevas']],CRE.o)}</select></label>`}</div><div class="row" style="margin:12px 0">${cb('xls',ico('file-spreadsheet',18)+'Excel')}${cb('pdf',ico('file-text',18)+'PDF')}</div><div id="cr-l">${lisC()}</div>${ultCr()}${legC()}`}
const TBC=()=>[['res','Resumen'],['mod','Módulos'],['per','Personas'],['cam','Cambios'],...(CD.srv?[['cop','Copias']]:[]),['aju','Ajustes']];
function deC(e){const d=CRE.d,t=CRE.t,[s,c]=estC(e),al=aleE(e),v=vaE(e);
 return`${CD.srv?cb('lista','Volver a todas las empresas'):''}<div class="ceh" style="margin-top:18px">${lgE(e)}<h2 style="margin:0">${esc(e.n)}</h2>${chip(s,c)}</div><div class="row" style="margin:14px 0">${e.sin?'<p class="mut">Todavía no empezó. Vas a poder entrar cuando su gerente haga la puesta en marcha.</p>':cb('entrar:'+e.id,`${ico('chevron-right',18)}Entrar a esta empresa`,'go')}</div>${CRE.nk?datN(CRE.nk):''}<div class="chips w" role="tablist">${TBC().map(([k,n])=>cb('t:'+k,n,t===k?'on':'',`role="tab" aria-selected="${t===k}"`)).join('')}</div>
${t==='res'?`<div class="cc">${al.length?`<ul class="cea">${al.map(a=>`<li>${esc(a)}</li>`).join('')}</ul>`:''}${kv(CD.vt+', 28 días',$$(e.v))}${kv('Los 28 días anteriores',$$(e.va)+(v===null?'':` <span class="${v<0?'bad':'pos'}">${v<0?'↓':'↑'} ${Math.abs(v)} %</span>`))}${e.deu==null?'':kv('Le deben sus clientes',$$(e.deu))}${kv('Pedidos sin entregar',nf(e.pe))}${kv('Personas',nf(e.us))}${kv('Clientes',nf(e.cl))}${kv('Productos',nf(e.pr))}${kv('Módulos activos',`${e.mods.length} de ${TM()}`)}${kv('ARCA',e.arca?'Conectada':'Sin conectar')}${e.er?`<p class="bad">${esc(e.er)}</p>`:''}${kv('CUIT',e.cuit?fdoc(e.cuit):'Sin cargar')}${e.slug?kv('Código para entrar',esc(e.slug)):''}${kv('Creada',e.al?df(iso(new Date(e.al))):'')}${kv('Uso',usoT(e.uso))}</div>`
:t==='mod'?e.sin?'<p class="mut">Los módulos se eligen cuando la empresa empieza.</p>':`<p class="mut">Lo que apagues deja de verse para toda la empresa. Los datos no se borran.</p><div class="row" style="margin:10px 0">${SZ.map((s,i)=>cb('sz:'+(i+1),s,preset(i+1).length===e.mods.length&&preset(i+1).every(x=>e.mods.includes(x))?'on':'')).join('')}</div>${G.map(([g,ms])=>`<div class="cc"><h4 style="margin-top:0">${g}</h4>${ms.filter(m=>!m[5]).map(m=>`<label class="sw"><input type="checkbox" id="cm-${m[0]}" data-cm="${m[0]}" ${e.mods.includes(m[0])?'checked':''} ${CRE.w?'disabled':''}><span><b>${m[1]}</b><br><span class="mut">${m[2]}</span></span></label>`).join('')}</div>`).join('')}`
:t==='per'?!d?'<p class="mut">Un momento…</p>':`${CD.srv?'':`<p class="row" style="margin:10px 0">${cb('gus:'+e.id,'Crear, editar o eliminar usuarios','go')}</p>`}<div class="cc">${d.us.filter(u=>!u.r.includes('admin')).map(u=>`<div class="us"><span><b>${esc(u.n)}</b><br><span class="mut">${names(u.r.filter(r=>R[r]))}${u.ac?`. Usuario: ${esc(u.ac)}`:CD.srv?'. Sin usuario para entrar':''}${u.on?'':'. Suspendido'}</span></span><span class="row">${CD.srv&&u.ac?cb('clave:'+u.id,'Nueva contraseña'):''}${e.sin?'':cb(`per:${u.id}.${u.on?0:1}`,u.on?'Suspender':'Activar')}</span></div>`).join('')||'<p class="mut">Todavía no hay personas.</p>'}</div>`
:t==='cam'?!d?'<p class="mut">Un momento…</p>':`<div class="cc">${d.log.map(x=>`<p class="fi"><b>${esc(x.x)}</b><br><span class="mut">${hm(x.t)}. ${esc(x.w)}</span></p>`).join('')||'<p class="mut">Todavía no hay cambios registrados.</p>'}</div>`
:t==='cop'?!d?'<p class="mut">Un momento…</p>':`<div class="cc"><p class="mut">Se guarda una por día, sola. Quedan las últimas 21.</p>${(d.cop||[]).map(c=>`<div class="us"><span>${hm(c.t)}${/^antes/.test(c.d)?'<br><span class="mut">Como estaba antes de volver atrás</span>':''}</span><span class="row"><a class="bt" href="/api/panel/bajar?id=${e.id}&d=${encodeURIComponent(c.d)}">Descargar</a>${cb('volver:'+esc(c.d),'Volver a esta')}</span></div>`).join('')||'<p>Todavía no hay copias.</p>'}${e.sin?'':cb('copia','Hacer una copia ahora','wide','style="margin-top:12px"')}</div>`
:`<div class="cc"><form id="cr-m">${campo('cr-nom','Nombre de la empresa',`maxlength="40" required value="${esc(e.n)}"`)}${CD.srv?'':(z=>campo('cr-cu','CUIT (opcional)',`inputmode="numeric" maxlength="13" value="${z.cuit?fdoc(z.cuit):''}"`)+campo('cr-di','Dirección (opcional)',`maxlength="80" value="${esc(z.dir||'')}"`)+campo('cr-te','Teléfono (opcional)',`maxlength="30" inputmode="tel" value="${esc(z.tel||'')}"`))(stE(e.id).emp)}<button class="wide" style="margin-top:12px">${CD.srv?'Guardar el nombre':'Guardar los datos'}</button></form></div><div class="cc"><h4 style="margin-top:0">${e.act?'Suspender la empresa':'La empresa está suspendida'}</h4><p class="mut">${e.act?'Nadie de esa empresa va a poder entrar. Los datos quedan guardados y la podés activar cuando quieras.':'Al activarla, todos vuelven a entrar con sus usuarios.'}</p>${cb('est:'+(e.act?0:1),e.act?CRE.cs?'Tocá otra vez para confirmar':'Suspender':'Activar',e.act?'wide':'go wide','style="margin-top:10px"')}</div>${e.id==='demo'?'':`<div class="cc"><h4 style="margin-top:0">Borrar la empresa</h4>${e.act?'<p class="mut">Para borrarla, primero suspendela.</p>':`<p class="mut">Se borran sus datos, usuarios y copias de seguridad. No se puede deshacer.</p>${CD.srv&&!e.sin?`<p style="margin-top:10px"><a class="bt" href="/api/panel/todo?id=${e.id}">Descargar todo antes de borrar</a></p>`:''}<form id="cr-x">${campo('cr-xn',`Escribí ${esc(e.n)} para confirmar`,'autocomplete="off" required')}<button class="wide bad" style="margin-top:12px">Borrar para siempre</button></form>`}</div>`}`}`}
function pintaC(){const A=$('app'),f=document.activeElement?.id,e=CRE.id&&CRE.l?.find(x=>String(x.id)===String(CRE.id));$('tour').hidden=true;document.body.classList.remove('con-tour');if(!CD.srv){A.className='';MG.u=MG.l=null;if(CRE.m){PGE.E.m=CRE.m;CRE.m=''}if(PGE.E.p==='det'&&!e)PGE.E.p='ent';A.innerHTML=PGE.html();if(f)$(f)?.focus({preventScroll:true});return}A.className='crea';
 A.innerHTML=`<header class="crh"><div class="ew">${logo(40)}<span><b>ADMIN</b><small>Todas las empresas</small></span>${CRE.l?cb('salir',`${ico('log-out',18)}Salir`):''}</div></header><main class="ew crm">${CRE.m?`<p class="nota" role="status">${esc(CRE.m)}</p>`:''}${CRE.log?`<form class="cc" id="cr-e" style="max-width:420px"><label class="f">Contraseña del panel<input id="cr-c" type="password" autocomplete="current-password" required></label><button class="go wide" style="margin-top:12px">Entrar</button></form>`:!CRE.l?'<p class="mut">Un momento…</p>':e?deC(e):inC2()}${!e?`<footer class="mut" style="margin-top:30px">${selLg('cr-lg')}${!window.SRV&&CRE.l?`<p style="margin-top:14px">Las empresas son de ejemplo. Podés entrar, cambiarlas y crear otras: queda todo en este navegador.</p>${cb('cero',CRE.ce?'Tocá otra vez para confirmar':'Volver todas a los datos de ejemplo','','style="margin-top:10px"')}`:''}</footer>`:''}</main>`;if(f&&f!=='cr-q')$(f)?.focus({preventScroll:true})}
const carC=async()=>{try{[CRE.l,CRE.lg]=await Promise.all([CD.list(),CD.legal()]);CRE.log=0}catch(e){if(e.s===401)CRE.log=1;else CRE.m=e.message}};
const carD=async()=>{CRE.d=await CD.det(CRE.id)};
async function panIni(){CRE.on=1;CRE.id=0;CRE.d=null;if(window.PANEL){save=()=>{};S.in=0;S.emp={...S.emp,n:'Tablón Empresas',logo:'',dir:'',tel:''}}users();await carC();users()}
// hace algo contra los datos y vuelve a dibujar
const hazC=async(f,m)=>{if(CRE.w)return;CRE.w=1;CRE.m='';users();try{const r=await f();if(CRE.on){await carC();if(CRE.id)await carD()}CRE.m=typeof m==='function'?m(r):m||''}catch(e){CRE.m=e.message;if(e.s===401){CRE.l=null;CRE.log=1}}CRE.w=0;users();if(CRE.on&&CRE.m)scrollTo({top:0})};
const modT=(l,i,on)=>{const s=new Set(l),ch=[],add=k=>{if(!s.has(k)){s.add(k);if(k!==i)ch.push(M[k].n)}M[k].d.forEach(add)},del=k=>{if(s.delete(k)&&k!==i)ch.push(M[k].n);Object.keys(M).forEach(j=>{if(s.has(j)&&M[j].d.includes(k))del(j)})};on?add(i):del(i);return[[...s],ch]};
const docC=()=>({t:'Empresas',s:hoy(),c:['Empresa','CUIT','Estado','Creada','Último uso','Personas','Clientes','Productos','Módulos','$'+CD.vt+', 28 días','$28 días anteriores','Variación (%)',...(CD.srv?[]:['$Le deben']),'ARCA'],r:filC().map(e=>[e.n,e.cuit?fdoc(e.cuit):'',estC(e)[0],e.al?df(iso(new Date(e.al))):'',e.uso?df(iso(new Date(e.uso))):'',e.us,e.cl,e.pr,e.mods.length,e.v,e.va,vaE(e)??'',...(CD.srv?[]:[e.deu]),e.arca?'Conectada':'Sin conectar'])});
const bajC=async x=>{const d=x==='pdf'?enPap(()=>trD(docC())):trD(docC()),n='empresas-'+hoy()+'.'+x;const b=x==='pdf'?conS({...S,emp:{...S.emp,n:'Tablón Empresas',logo:'',dir:'',tel:''}},()=>{prepL();return pdf([d])}):xlsx([[d.t,[d.c.map(h=>h.replace(/^\$/,'')),...d.r]]]);prepL();await guardar(n,b)};
addEventListener('click',e=>{const b=e.target.closest?.('[data-c2]');if(!b||b.disabled)return;const[a,...z]=b.dataset.c2.split(':'),x=z.join(':'),E=CRE.l?.find(y=>String(y.id)===String(CRE.id));if(a!=='est')CRE.cs=0;if(a!=='cero')CRE.ce=0;if(!['copd'].includes(a)&&a!=='clave')CRE.nk=null;
 if(a==='adm'){CRE.ad=x;LS.s('gestion-admin',x);LS.s(KEY,JSON.stringify(S));const r=regA();r.ad.find(u=>u.id===x).ult=Date.now();gA0(r);logA('Entró al panel');PGE.E.p='ini';PGE.E.m=PGE.E.er='';CRE.m='';panIni();scrollTo(0,0)}
 else if(a==='olv'){const m=CTE.nor(V('in-u'));if(CTE.em(m))CTE.clave(m);else toast(`Escribí tu mail arriba y tocá otra vez. Los usuarios de prueba entran con ${CLA}.`)}
 else if(a==='gus')PGE.ir('usu',{uq:'',ur:'',ue:x,us:''});
 else if(a==='panel'){if(window.SRV)vaciaC().then(()=>location.href='/panel');else{LS.s(KEY,JSON.stringify(S));CRE.m='';panIni();scrollTo(0,0)}}
 else if(a==='salir')CD.salir().catch(e=>{CRE.m=e.message;users()});
 else if(a==='entrar')hazC(()=>CD.entrar(CDid(x)));
 else if(a==='ver'){Object.assign(CRE,{id:CDid(x),d:null,t:'res',m:''});users();scrollTo(0,0);carD().then(users).catch(e=>{CRE.m=e.message;users()})}
 else if(a==='um'){CRE.um=!CRE.um;users()}
 else if(a==='lista'){CRE.id=0;CRE.m='';if(!CD.srv)PGE.E.p='ent';users();scrollTo(0,0)}
 else if(a==='t'){CRE.t=x;CRE.m='';users()}
 else if(a==='sz')hazC(()=>CD.modulos(E.id,preset(+x),`Dejó los módulos de ${SZ[x-1].toLowerCase()}`),`Listo. ${E.n} quedó con los módulos de ${SZ[x-1].toLowerCase()}.`);
 else if(a==='per'){const[u,on]=x.split('.').map(Number);hazC(()=>CD.persona(E.id,u,on),'Listo. '+(on?'Ya puede entrar.':'Ya no puede entrar.'))}
 else if(a==='clave'){if(confirm(tr('¿Generar otra contraseña? La anterior deja de servir.')))hazC(async()=>{CRE.nk={empresa:E.slug,...await CD.clave(E.id,+x)}},'Contraseña nueva lista.')}
 else if(a==='est'){if(x==='0'&&!CRE.cs){CRE.cs=1;users();return}CRE.cs=0;hazC(()=>CD.estado(E.id,+x),x==='1'?`Listo. ${E.n} está activa.`:`Listo. ${E.n} quedó suspendida.`)}
 else if(a==='copia')hazC(()=>apP('copia',{id:E.id}),'Copia guardada.');
 else if(a==='volver'){if(!confirm(tr('¿Volver a esa copia? Lo que cargaron después se saca, y queda guardado en otra copia.')))return;hazC(async()=>{try{await apP('volver',{id:E.id,d:x})}catch(y){if(y.s!==409||!confirm(y.message+' '+tr('¿Volver igual?')))throw y;await apP('volver',{id:E.id,d:x,si:1})}},'Listo, volvió a esa copia.')}
 else if(a==='copd'){const n=CRE.nk;copiar(`Tablón Empresas\n${location.origin}/e/${n.empresa}\nEmpresa: ${n.empresa}\nUsuario: ${n.usuario}\nContraseña temporal: ${n.clave}`,'Copiado.')}
 else if(a==='cero'){if(!CRE.ce){CRE.ce=1;users();return}CRE.ce=0;hazC(async()=>{const r=regE();[...EJE,...r.n].forEach(j=>{LS.d(keyE(j.id));delete CHE[j.id]});LS.d('gestion-empresas');if(idA()!=='mia'){KEY=keyE('demo');guarda('demo');S=JSON.parse(CERO);syncV();save()}},'Listo. Volvieron los datos de ejemplo.')}
 else if(a==='xls'||a==='pdf')bajC(a==='xls'?'xlsx':'pdf').catch(e=>{console.error(e);toast('No se pudo armar el archivo.')})});
const CDid=x=>CD.srv?+x:x;
addEventListener('submit',e=>{const i=e.target.id;if(!/^cr-[nemgx]$/.test(i))return;e.preventDefault();if(i==='cr-g'){const d={};PRC.forEach(([k])=>d[k]=V('cg-'+k));if(d.cuit&&dig(d.cuit).length!==11)return CRE.m='El CUIT tiene 11 números.',CRE.lg=d,CRE.lo=1,users(),scrollTo(0,0);if(d.mail&&!/^\S+@\S+\.\S+$/.test(d.mail))return CRE.m='Ese correo no parece válido.',CRE.lg=d,CRE.lo=1,users(),scrollTo(0,0);d.f=new Date().toLocaleDateString('es-AR',{day:'numeric',month:'long',year:'numeric'});CRE.lo=0;return hazC(()=>CD.legalG(d),prF(d).length?'Guardado. Todavía faltan datos.':'Listo. La política de privacidad quedó completa.')}if(i==='cr-x'){const E=CRE.l.find(y=>String(y.id)===String(CRE.id)),n=V('cr-xn');if(quita(n)!==quita(E.n)){CRE.m='El nombre no coincide.';users();return scrollTo(0,0)}return hazC(async()=>{await CD.borrar(E.id,n);CRE.id=0},`Listo. ${E.n} se borró con todos sus datos.`)}if(i==='cr-e'){const c=$('cr-c').value;hazC(()=>apP('entrar',{clave:c}))}
 else if(i==='cr-n'){const n=V('cr-a'),u=V('cr-b'),t=$('cr-t')?+V('cr-t'):2;if(!n||!u)return;if(CRE.l.some(y=>quita(y.n)===quita(n))){CRE.m='Ya hay una empresa con ese nombre.';return users()}hazC(async()=>{const r=await CD.crear(n,u,t);if(r.clave)CRE.nk=r;return r},`Listo. ${n} ya está creada.`)}
 else{const E=CRE.l.find(y=>String(y.id)===String(CRE.id)),n=V('cr-nom');if(!CD.srv){const c=dig(V('cr-cu'));if(!n)return;if(c&&!esCuit(c)){CRE.m='El CUIT no es válido.';return users()}if(CRE.l.some(y=>y!==E&&quita(y.n)===quita(n))){CRE.m='Ya hay una empresa con ese nombre.';return users()}return hazC(()=>CD.datos(E.id,{n,cuit:c,dir:V('cr-di'),tel:V('cr-te')}),'Datos guardados.')}if(n&&n!==E.n)hazC(()=>CD.nombre(E.id,n),'Nombre cambiado.')}});
addEventListener('input',e=>{const t=e.target;if(t.id==='cr-q'){CRE.q=t.value;$('cr-l').innerHTML=lisC()}});
addEventListener('change',e=>{const t=e.target;if(t.id==='cr-f'||t.id==='cr-o'){CRE[t.id==='cr-f'?'f':'o']=t.value;$('cr-l').innerHTML=lisC()}
 else if(t.dataset.cm){const E=CRE.l.find(y=>String(y.id)===String(CRE.id)),[m,ch]=modT(E.mods,t.dataset.cm,t.checked),n=M[t.dataset.cm].n;hazC(()=>CD.modulos(E.id,m,`${t.checked?'Activó':'Apagó'} un módulo: ${n}`),`${t.checked?'Módulo activado':'Módulo apagado'}: ${n}.${ch.length?` También: ${ch.join(', ')}.`:''}`)}
 else if(t.id==='cr-s'){if(t.value)hazC(()=>CD.entrar(CDid(t.value)))}});
// adentro de una empresa, el creador siempre ve dónde está y puede pasar a otra
let BAC=0;const barCCr=()=>{if(!me()?.r.includes('admin')){if(window.SRV||!S.in||!can('usua')||S.scr==='equipo')return'';const n=pedE(idA()).length;return n?`<div class="crb"><span>${n===1?'1 persona quiere entrar':n+' personas quieren entrar'}</span><button data-n="ir:equipo">Ver</button></div>`:''}if(!CRE.l&&!BAC){BAC=1;CD.list().then(l=>{CRE.l=l;users()}).catch(()=>{})}const a=window.SRV?S.emp.n:idA();return`<div class="crb"><b>ADMIN</b>${CRE.l?`<select id="cr-s" aria-label="Pasar a otra empresa">${CRE.l.filter(e=>!e.sin).map(e=>`<option value="${e.id}" ${(window.SRV?e.n:e.id)===a?'selected':''}>${esc(e.n)}${e.act?'':' (suspendida)'}</option>`).join('')}</select>`:`<span>${esc(S.emp.n)}</span>`}${cb('panel','Todas las empresas')}</div>`};

// ---------- Administradores generales, usuarios y auditoría de todas las empresas (demostración)
const CLA='tablon',MG={u:null,l:null},regA=()=>{const r=regE();r.ad??=[{id:'g1',u:'general',n:'Marcos',m:'marcos@ejemplo.com',pri:1,on:1,ult:Date.now()-3*36e5},{id:'g2',u:'general2',n:'Carolina',on:1,ult:Date.now()-26*36e5}];r.gl??=[];return r},gA0=r=>LS.s('gestion-empresas',JSON.stringify(r)),
gA=()=>{const l=regA().ad,i=CRE.ad||(CRE.ad=LS.g('gestion-admin')||'g1');return l.find(u=>u.id===i&&u.on)||l[0]},logA=(x,e='')=>{const r=regA();r.gl.unshift({t:Date.now(),w:gA().n,x,e,en:e?stE(e).emp.n:''});r.gl.length=Math.min(r.gl.length,300);gA0(r)},
slu=s=>quita(s.split(' ')[0]).replace(/[^a-z0-9]/g,'')||'usuario',
// el usuario para entrar: el que se cargó o el nombre de pila con el código de la empresa
accE=(i,u)=>{if(u.ac)return u.ac;const l=stE(i).users,b=slu(u.n),x=i==='demo'?'':'.'+i;return(l.find(y=>!y.ac&&slu(y.n)===b&&!y.gen&&!y.r.includes('admin'))===u?b:b+u.id)+x},
idsE=()=>{const r=regE();return[...EJE.filter(e=>!r.e[e.id]?.x).map(e=>e.id),...(LS.g(keyE('mia'))?['mia']:[]),...r.n.map(y=>y.id)]},
genU=()=>idsE().flatMap(i=>{const x=stE(i);return x.users.filter(u=>!u.bo&&!u.gen&&!u.r.includes('admin')).map(u=>({id:i+':'+u.id,u:accE(i,u),n:u.n,r:u.r[0],rs:u.r,rn:names(u.r.filter(k=>R[k])),e:i,en:x.emp.n,on:u.on,ult:u.ult||u.ini||0,tmp:u.tmp,m:u.ml||MLE[i+u.id]||'',h:u.h}))}),
todU=()=>MG.u??=[...regA().ad.map(u=>({...u,adm:1,r:'ADMIN',rn:'ADMIN',en:'Todo el sistema'})),...genU()],
err=x=>{throw new Error(x)},tocA=i=>{const y=gA();if(i===y.id)err('No podés hacer esto con tu propio usuario.');const u=regA().ad.find(u=>u.id===i);if(u&&(!y.pri||u.pri))err('A un administrador general sólo lo maneja el principal.');return u},
// cambia un usuario, sea administrador general o de una empresa
camU=(i,f,t)=>{if(!i.includes(':')){const r=regA(),u=r.ad.find(u=>u.id===i);f(u,r);gA0(r);logA(t);return u}const[e,n]=i.split(':');let u;CDL._c(e,x=>{u=x.users.find(u=>u.id===+n);f(u,x)},t);return u},
usN=i=>todU().find(u=>u.id===i),crU=(n,u,c)=>({cred:{n,u,c,url:location.origin.startsWith('http')?location.origin+location.pathname+'#ingresar':''}}),libA=(u,e)=>{if(todU().some(x=>x.u===u&&!(e&&u.includes('@')&&x.e!==e)))err(`El usuario «${u}» ya existe. Probá con otro.`)},
PGE=AGEN({marca:'Tablón Empresas',logo:()=>logo(40),ent:['Empresa','Empresas'],fem:1,esc,on:()=>!!CRE.on&&!CD.srv,pinta:()=>{const y=scrollY;users();scrollTo(0,y)},yo:gA,
ents:()=>CRE.l&&CRE.l.map(e=>{const v=vaE(e);return{id:e.id,n:e.n,logo:e.logo,sub:`${e.cuit?'CUIT '+fdoc(e.cuit):'Sin CUIT'}. Código: ${codE(e)}`,cuit:e.cuit,on:e.act,us:todU().filter(u=>u.e===e.id).length,uso:e.uso,al:aleE(e),pm:e.pm&&e.pm[0]<e.pm[1],cl:nf(e.cl),mo:`${e.mods.length} de ${TM()}`,ve:e.v?`$ ${corto(e.v)}${v===null?'':` <span class="${v<0?'ag-e':''}">${v<0?'↓':'↑'} ${Math.abs(v)} %</span>`}`:'Sin ventas'}}),
usu:todU,roles:Object.keys(R).filter(k=>k!=='admin').map(k=>[k,R[k].n]),
log:()=>MG.l??=[...regA().gl,...idsE().flatMap(i=>{const x=stE(i);return(x.log||[]).slice(0,60).map(l=>({t:l.t,w:l.w,x:l.x,e:i,en:x.emp.n}))})].sort((a,b)=>b.t-a.t),
cols:[['cl','Clientes'],['mo','Módulos'],['ve','Ventas en 28 días']],stats:()=>[['$ '+corto(sum1(CRE.l.filter(e=>e.act).map(e=>e.v))),'Ventas de todas, 28 días']],abrir:i=>{Object.assign(CRE,{id:i,d:null,t:'res',m:''});PGE.ir('det');carD().then(users)},
phE:'Nombre o CUIT',preU:()=>solEm(''),nuevo:{t:2},camposN:[['n','Nombre de la empresa',{r:1,m:40}],['p','Nombre de quien la administra',{r:1,m:40}],['u','Su mail o usuario',{r:1,m:80,x:'autocapitalize="none" autocorrect="off" spellcheck="false"',h:'Con esto entra. Si es un mail, también puede usar Google.'}],['t','Tamaño',{o:[[1,'Comercio'],[2,'Distribuidora'],[3,'Mayorista grande']]}]],
pie:()=>selLg('lg3'),pieE:()=>`<div class="ag-r">${cb('xls',ico('file-spreadsheet',18)+'Excel')}${cb('pdf',ico('file-text',18)+'PDF')}${cb('cero',CRE.ce?'Tocá otra vez para confirmar':'Volver todas a los datos de ejemplo')}</div>`,nota:'Las empresas y las personas son de ejemplo. Lo que cambies queda sólo en este navegador.',
extra:[{k:'pri',t:'Privacidad',x:'Los datos del titular que se ven en la política de privacidad.',html:legC},{k:'det',t:'Empresa',oc:'ent',html:()=>{const e=CRE.l?.find(x=>String(x.id)===String(CRE.id));return e?`<div class="crm">${deC(e)}</div>`:''}}],copia:t=>copiar(t,'Copiado.'),
op:{salir:()=>CD.salir(),entrar:i=>{logA('Entró a la empresa',i);return CD.entrar(i)},
creE:async d=>{const u=d.u.toLowerCase();if(!usuOk(u))err('El usuario es un mail, o entre 3 y 30 letras, números, puntos o guiones, sin espacios ni acentos.');if(CRE.l.some(y=>quita(y.n)===quita(d.n)))err('Ya hay una empresa con ese nombre.');libA(u,'nueva');const{id}=await CD.crear(d.n,d.p,+d.t||2),c=clavT();CDL._c(id,x=>{const g=x.users[0];g.ac=u;if(u.includes('@'))g.ml=u;g.h=huella(u,c);g.tmp=1},`Creó el usuario ${u}`);await carC();return crU(d.p,u,c)},
borE:async(i,n)=>{await CD.borrar(i,n);await carC()},estE:async(i,on)=>{await CD.estado(i,on);await carC()},
creU:async d=>{const y=gA(),ad=d.r==='ADMIN',c=clavT();if(ad&&!y.pri)err('Sólo el administrador general principal puede crear otros.');if(d.n.length<2)err('Falta el nombre.');libA(d.u,ad?0:d.e);if(ad){const r=regA();r.ad.push({id:'g'+Date.now(),u:d.u,n:d.n,m:d.m,on:1,ult:0,h:huella(d.u,c),tmp:1});gA0(r);logA(`Creó el usuario ${d.u}, administrador general`)}else{if(!idsE().includes(d.e)||!R[d.r]||d.r==='admin')err('Elegí el rol y la empresa.');CDL._c(d.e,x=>{x.users.push({id:x.nu++,n:d.n,r:[d.r],on:1,ini:0,ac:d.u,h:huella(d.u,c),tmp:1,ml:d.m})},`Creó el usuario ${d.u}: ${R[d.r].n}`)}await carC();return crU(d.n,d.u,c)},
ediU:async(i,d)=>{const y=gA();if(i!==y.id)tocA(i);if(d.n.length<2)err('Falta el nombre.');const a=usN(i).u;camU(i,u=>{if(i.includes(':')){u.ac=a;u.ml=d.m;if(d.r&&R[d.r]&&d.r!=='admin'&&d.r!==u.r[0])u.r=[d.r,...u.r.slice(1).filter(k=>k!==d.r)]}else u.m=d.m;u.n=d.n},`Cambió los datos del usuario ${a}`);await carC()},
claU:async i=>{tocA(i);const a=usN(i),c=clavT();camU(i,u=>{if(i.includes(':'))u.ac=a.u;u.h=huella(a.u,c);u.tmp=1},`Blanqueó la clave de ${a.u}`);return crU(a.n,a.u,c)},
estU:async(i,on)=>{tocA(i);const a=usN(i).u;camU(i,u=>{u.on=on;if(!on)u.ini=0},`${on?'Activó':'Desactivó'} el usuario ${a}`);await carC()},
// lo que hizo esa persona sigue con su nombre: se saca su usuario, no su historia
borU:async i=>{tocA(i);const a=usN(i).u;if(i.includes(':'))camU(i,u=>{Object.assign(u,{on:0,ini:0,bo:1,ac:'-'+u.id,h:''})},`Eliminó el usuario ${a}`);else{const r=regA();r.ad=r.ad.filter(u=>u.id!==i);gA0(r);logA(`Eliminó el usuario ${a}`)}await carC()}}});
// ---------- Cuentas con mail: sólo identifican. Lo que cada uno ve lo decide quien lo carga o lo acepta
const MLE={demo16:'gustavo@ejemplo.com',demo8:'dos.trabajos@ejemplo.com',sur16:'dos.trabajos@ejemplo.com'},codE=e=>quita(e.n).replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,''),pedE=i=>(regA().sol||[]).filter(x=>!i||x.e===i),
CTE=CTAS({esc,ent:'Empresa',fem:1,clave:CLA,ejCod:'mayorista-del-sur',cliente:'',pinta:()=>users(),ctas:()=>regA().ctas||{},
guarda:(m,o)=>{const r=regA();(r.ctas??={})[m]={...r.ctas[m],...o};if(o.h)r.ad.forEach(u=>{if(u.u===m&&!u.tmp)u.h=o.h});gA0(r);if(o.h)todU().filter(u=>!u.adm&&u.u===m&&!u.tmp).forEach(u=>tocaU(u.id,x=>{x.h=o.h}));MG.u=null},
ej:[['gustavo@ejemplo.com','Es gerente de una empresa'],['dos.trabajos@ejemplo.com','Trabaja en dos empresas'],['nuevo@ejemplo.com','Todavía no está en ninguna']],
perf:m=>{MG.u=null;return todU().filter(u=>u.m===m||u.u===m).map(u=>{const no=!u.on?'Este usuario está desactivado. Hablá con quien administra.':!u.adm&&!actE(u.e)?'La empresa está suspendida. Comunicate con Tablón.':'';return{id:u.id,n:u.n,u:u.u,h:u.h,on:!no,no,rol:u.adm?'Administrador general':u.rn,lug:u.en}})},
entra:(id,m)=>{MG.u=null;const u=todU().find(u=>u.id===id);if(u.tmp&&!m){IGR.c=u;IGR.e='';return users()}if(u.tmp)tocaU(id,x=>{delete x.tmp;if(u.u===m&&regA().ctas?.[m]?.h)x.h=regA().ctas[m].h});pasaU(u)},
pedidos:m=>pedE().filter(x=>x.m===m&&idsE().includes(x.e)).map(x=>stE(x.e).emp.n),
pide:(c,m,n)=>{const k=quita(c).trim().replace(/\/+$/,'').split(/[\/#]/).at(-1),i=idsE().find(i=>codE(stE(i).emp)===k&&actE(i));if(!i)return{er:'No encontramos ese código. Pedíselo de nuevo a quien te invitó.'};if(!pedE(i).some(x=>x.m===m)){const r=regA();(r.sol??=[]).push({id:'p'+Date.now(),m,n,e:i,t:Date.now()});r.gl.unshift({t:Date.now(),w:n,x:'Pidió entrar a la empresa',e:i,en:stE(i).emp.n});gA0(r)}nomX.add(stE(i).emp.n);return{n:stE(i).emp.n}},
crea:(n,m,q)=>{if(idsE().some(i=>quita(stE(i).emp.n)===quita(n)))return{er:'Ya hay una empresa con ese nombre.'};const r=regA(),id='c'+Date.now().toString(36),x=vacia(n,q,'RI',2);Object.assign(x.users[0],{ac:m,ml:m,h:r.ctas?.[m]?.h||''});r.n.push({id,t0:Date.now()});r.gl.unshift({t:Date.now(),w:q,x:'Registró su empresa',e:id,en:n});gA0(r);LS.s(keyE(id),JSON.stringify(x));MG.u=null;return{id:id+':'+x.users[0].id}}}),
// cambia un usuario sin anotarlo como hecho por un ADMIN
tocaU=(id,f)=>{MG.u=null;if(!id.includes(':')){const r=regA();f(r.ad.find(u=>u.id===id));return gA0(r)}const[i,n]=id.split(':'),x=stE(i);f(x.users.find(u=>u.id===+n));LS.s(keyE(i),JSON.stringify(x));if(x!==S)delete CHE[i]},
rolS=()=>CRE.on?Object.keys(R).filter(k=>k!=='admin'):makes(),
solEm=i=>{const l=pedE(i).filter(x=>idsE().includes(x.e));return l.length?`<div class="cc sole"><h3 style="margin-top:0">${l.length===1?'1 persona quiere entrar':l.length+' personas quieren entrar'}</h3>${l.map(x=>`<div><p><b>${esc(x.n)}</b><br><span class="mut"><span data-nt>${esc(x.m)}</span>${i?'':'. '+esc(stE(x.e).emp.n)}</span></p>${elegir('sr-'+x.id,'Qué va a hacer',rolS().map(k=>[k,R[k].n]),'ven1')}<div class="row" style="margin-top:10px">${cb('solsi:'+x.id,'Aceptar','go')}${cb('solno:'+x.id,'Rechazar')}</div></div>`).join('')}</div>`:''},
invE=()=>`<div class="cc"><h3 style="margin-top:0">Sumar a alguien a la empresa</h3><p class="mut">Pasale este código. Crea su cuenta con su mail o con Google, lo escribe, y vos elegís su puesto.</p><p style="font-size:22px;font-weight:800;overflow-wrap:anywhere;margin:8px 0" data-nt>${esc(codE(S.emp))}</p>${cb('invc','Copiar el código')}</div>`;
if(!window.SRV){const e0=SCR.equipo;SCR.equipo=()=>(can('usua')?solEm(idA())+invE():'')+e0()}
addEventListener('click',e=>{const b=e.target.closest?.('[data-c2]');if(!b||b.disabled)return;const[a,i]=b.dataset.c2.split(':');if(a==='invc')return copiar(codE(S.emp),'Copiado.');if(a!=='solsi'&&a!=='solno')return;const x=pedE().find(x=>x.id===i);if(!x||!(CRE.on||can('usua')&&x.e===idA()))return;const q=$('sr-'+i)?.value;if(a==='solsi'&&!rolS().includes(q))return;
const r=regA(),h=r.ctas?.[x.m]?.h||'',t=a==='solsi'?`Aceptó a ${x.n}: ${R[q].n}`:`Rechazó el pedido de ${x.n}`;r.sol=r.sol.filter(y=>y.id!==i);gA0(r);const f=z=>{if(a==='solsi')z.users.push({id:z.nu++,n:x.n,r:[q],on:1,ini:0,ac:x.m,ml:x.m,h})};if(CRE.on)CDL._c(x.e,f,t);else{f(S);note(t);save()}MG.u=null;if(CRE.on)carC().then(users);else users();toast(a==='solsi'?`${x.n} ya puede entrar con su mail.`:'Pedido rechazado.')});
// ---------- Ingreso con usuario y contraseña: cada uno cae en su empresa y ve sólo lo suyo
const IGR={u:'',e:'',c:null},ingF=()=>window.SRV?'':CTE.E.p?`<div class="cc">${CTE.html()}</div>`:IGR.c?`<form class="cc" id="in-c"><h2 style="margin-top:0">Elegí tu contraseña</h2><p class="mut">La que te pasaron era temporal.</p>${campo('in-1','Contraseña nueva','autocomplete="new-password" required','password')}${campo('in-2','Repetila','autocomplete="new-password" required','password')}${IGR.e?`<p class="bad" role="alert">${esc(IGR.e)}</p>`:''}<button class="go wide" style="margin-top:12px">Guardar y entrar</button></form>`:`<form class="cc" id="in-f"><h2 style="margin-top:0">Ingresá a tu empresa</h2>${campo('in-u','Mail o usuario',`autocapitalize="none" autocorrect="off" spellcheck="false" autocomplete="username" required value="${esc(IGR.u)}"`)}${campo('in-p','Contraseña','autocomplete="current-password" required','password')}${IGR.e?`<p class="bad" role="alert">${esc(IGR.e)}</p>`:''}<button class="go wide" style="margin-top:12px">Ingresar</button><button type="button" class="lin" data-c2="olv" style="margin:10px 0">¿Olvidaste tu contraseña?</button><p class="cu-o" style="margin:0 0 12px"><span>o</span></p>${CTE.bot()}<p class="mut" style="margin-top:14px">Para probar: <b data-nt>general</b> ve todas las empresas; <b data-nt>${esc(todU().find(u=>u.e==='demo'&&u.rs.includes('ger'))?.u||'general')}</b> y <b data-nt>${esc(todU().find(u=>u.e==='sur'&&u.rs.includes('ger'))?.u||'general')}</b> son gerentes de empresas distintas. La contraseña es <b data-nt>${CLA}</b>.</p></form>`,
pasaU=u=>{IGR.e='';IGR.u='';IGR.c=null;if(u.adm){CRE.ad=u.id;LS.s('gestion-admin',u.id);LS.s(KEY,JSON.stringify(S));camU(u.id,x=>{x.ult=Date.now()},'Entró al panel');PGE.E.p='ini';PGE.E.m=PGE.E.er='';panIni();return scrollTo(0,0)}const[e,n]=u.id.split(':');if(idA()!==e)abrirEm(e);regG(e,{uso:Date.now()});const p=S.users.find(x=>x.id===+n);p.ult=Date.now();S.tour=-1;note('Entró a la app');entrar(p.id);save()};
addEventListener('submit',e=>{const k=e.target.id;if(k!=='in-f'&&k!=='in-c')return;e.preventDefault();if(k==='in-c'){const a=$('in-1').value,u=IGR.c;IGR.e=a.length<6?'Usá 6 caracteres o más.':a!==$('in-2').value?'Las dos no coinciden.':huella(u.u,a)===u.h?'Elegí una distinta de la temporal.':'';if(IGR.e)return users();MG.u=null;const f=x=>{x.h=huella(u.u,a);delete x.tmp};if(u.adm){const r=regA();f(r.ad.find(x=>x.id===u.id));gA0(r)}else{const[i,n]=u.id.split(':'),x=stE(i);f(x.users.find(y=>y.id===+n));LS.s(keyE(i),JSON.stringify(x));if(KEY!==keyE(i))delete CHE[i]}return pasaU(u)}
 const n=quita(V('in-u')).replace(/\s/g,''),c=$('in-p').value;{IGR.u=V('in-u');const m=CTE.login(V('in-u'),c);if(m===true){IGR.u='';return}if(m){IGR.e=m;return users()}}MG.u=null;const u=todU().find(u=>u.u===n);IGR.u=n;IGR.e=!u||(u.h?huella(u.u,c)!==u.h:c!==CLA)?'El usuario o la contraseña no coinciden.':!u.on?'Este usuario está desactivado. Hablá con quien administra.':!u.adm&&!actE(u.e)?'La empresa está suspendida. Comunicate con Tablón.':'';if(IGR.e)return users();if(u.tmp){IGR.c=u;IGR.e='';return users()}pasaU(u)});
dicc(`General|Geral|General
Auditoría|Auditoria|Audit log
Ve y maneja todo el sistema|Vê e gerencia todo o sistema|Sees and manages the whole system
ve y maneja todo el sistema|vê e gerencia todo o sistema|sees and manages the whole system
Cerrar sesión|Sair|Log out
Abrir menú|Abrir menu|Open menu
Administrador general|Administrador geral|General administrator
Administrador general principal:|Administrador geral principal:|Main general administrator:
Administrador general:|Administrador geral:|General administrator:
administrador general|administrador geral|general administrator
Administración general|Administração geral|General administration
Cada una entra y ve sólo lo suyo.|Cada uma entra e vê só o que é seu.|Each one logs in and sees only its own data.
Vos ves todas.|Você vê todas.|You see them all.
+ Nueva empresa|+ Nova empresa|+ New company
Nueva empresa|Nova empresa|New company
Nombre o CUIT|Nome ou CUIT|Name or CUIT
Necesitan atención|Precisam de atenção|Need attention
Ventas en # días|Vendas em # dias|Sales in # days
Ventas de todas,|Vendas de todas,|Sales of all,
Acciones|Ações|Actions
# usuarios de @|# usuários de @|# users of @
# usuarios|# usuários|# users
# usuario|# usuário|# user
Eliminar|Excluir|Delete
Sin ventas|Sem vendas|No sales
Nunca|Nunca|Never
Las empresas y las personas son de ejemplo.|As empresas e as pessoas são de exemplo.|The companies and people are examples.
Lo que cambies queda sólo en este navegador.|O que você mudar fica só neste navegador.|Your changes stay in this browser only.
Empresas activas|Empresas ativas|Active companies
Usuarios activos|Usuários ativos|Active users
Administradores generales|Administradores gerais|General administrators
Para mirar|Para conferir|Needs a look
Está suspendida:|Está suspensa:|It is suspended:
nadie puede entrar|ninguém pode entrar|nobody can log in
Lo último que pasó|O que aconteceu por último|Latest activity
Ver todo|Ver tudo|See all
Entró al panel|Entrou no painel|Opened the panel
Entró a la app|Entrou no app|Logged in
Entró a la empresa|Entrou na empresa|Entered the company
Creó la empresa|Criou a empresa|Created the company
Activó la empresa|Ativou a empresa|Activated the company
Suspendió la empresa|Suspendeu a empresa|Suspended the company
Cambió los datos de la empresa|Mudou os dados da empresa|Changed the company details
De todas las empresas,|De todas as empresas,|From every company,
y los administradores generales.|e os administradores gerais.|plus the general administrators.
+ Nuevo usuario|+ Novo usuário|+ New user
Nuevo usuario|Novo usuário|New user
Crear usuario|Criar usuário|Create user
nombre o correo|nome ou e-mail|name or email
Rol|Função|Role
Todos los roles|Todas as funções|All roles
Activos|Ativos|Active
Desactivados|Desativados|Deactivated
Desactivado|Desativado|Deactivated
Desactivar|Desativar|Deactivate
Último ingreso|Último acesso|Last login
Último uso|Último uso|Last used
Blanquear clave|Redefinir senha|Reset password
Blanquear|Redefinir|Reset
Todavía no cambió la contraseña|Ainda não mudou a senha|Has not changed the password yet
Todo el sistema|Todo o sistema|Whole system
Quién hizo qué y cuándo,|Quem fez o quê e quando,|Who did what and when,
en todo el sistema.|em todo o sistema.|across the system.
Qué pasó o quién lo hizo|O que aconteceu ou quem fez|What happened or who did it
A qué empresa pertenece|A que empresa pertence|Which company they belong to
Con esto entra.|Com isso entra.|They log in with this.
Sin espacios.|Sem espaços.|No spaces.
Correo (opcional)|E-mail (opcional)|Email (optional)
La contraseña la genera el sistema y la cambia cuando entra por primera vez.|A senha é gerada pelo sistema e a pessoa troca no primeiro acesso.|The system generates the password and they change it at first login.
Nombre de quien la administra|Nome de quem administra|Name of its administrator
Su usuario|Seu usuário|Their username
¿Eliminar @?|Excluir @?|Delete @?
¿Eliminar a @?|Excluir @?|Delete @?
¿Desactivar a @?|Desativar @?|Deactivate @?
¿Blanquear la clave de @?|Redefinir a senha de @?|Reset the password of @?
Se borran todos sus datos y sus # usuarios.|Todos os dados e os # usuários são apagados.|All its data and its # users are deleted.
No se puede deshacer.|Não dá para desfazer.|This cannot be undone.
Se borra su usuario.|O usuário é apagado.|Their user is deleted.
Lo que hizo sigue en la auditoría con su nombre.|O que fez continua na auditoria com seu nome.|What they did stays in the audit log under their name.
No va a poder entrar hasta que lo actives.|Não vai poder entrar até você ativar.|They cannot log in until you activate them.
Lo que hizo queda guardado.|O que fez fica guardado.|What they did is kept.
Para confirmar,|Para confirmar,|To confirm,
escribí @|escreva @|type @
Eliminar para siempre|Excluir para sempre|Delete forever
Se genera una contraseña nueva y la anterior deja de servir.|Uma senha nova é gerada e a anterior deixa de valer.|A new password is generated and the old one stops working.
Pasale estos datos a @|Passe estes dados para @|Give these details to @
Se muestran una sola vez.|Aparecem uma única vez.|Shown only once.
La primera vez que entre va a tener que elegir una contraseña propia.|No primeiro acesso vai ter que escolher uma senha própria.|They will have to choose their own password at first login.
Ya los guardé|Já guardei|I saved them
Cambios guardados.|Alterações salvas.|Changes saved.
Datos guardados.|Dados salvos.|Details saved.
Guardar los datos|Salvar os dados|Save details
Crear, editar o eliminar usuarios|Criar, editar ou excluir usuários|Create, edit or delete users
Ingresá a tu empresa|Entre na sua empresa|Log in to your company
Ingresar|Entrar|Log in
Guardar y entrar|Salvar e entrar|Save and log in
Elegí tu contraseña|Escolha sua senha|Choose your password
La que te pasaron era temporal.|A que passaram era temporária.|The one you were given was temporary.
Contraseña nueva|Senha nova|New password
Repetila|Repita|Repeat it
El usuario o la contraseña no coinciden.|O usuário ou a senha não conferem.|The username or password does not match.
Este usuario está desactivado.|Este usuário está desativado.|This user is deactivated.
Hablá con quien administra.|Fale com quem administra.|Talk to your administrator.
La empresa está suspendida.|A empresa está suspensa.|The company is suspended.
Comunicate con Tablón.|Fale com a Tablón.|Contact Tablón.
Usá # caracteres o más.|Use # caracteres ou mais.|Use # characters or more.
Las dos no coinciden.|As duas não conferem.|The two do not match.
Elegí una distinta de la temporal.|Escolha uma diferente da temporária.|Choose one different from the temporary one.
ve todas las empresas;|vê todas as empresas;|sees every company;
son gerentes de empresas distintas.|são gerentes de empresas diferentes.|are managers of different companies.
La contraseña es|A senha é|The password is
El nombre no coincide.|O nome não confere.|The name does not match.
Todo|Tudo|Everything
Volver todas a los datos de ejemplo|Voltar todas aos dados de exemplo|Reset all to sample data`);
voseo(`comunicate|comunícate
repetila|repítela`);
dicc(`¿Con cuál querés entrar?|Com qual você quer entrar?|Which one do you want to use?
← Volver a ingresar|← Voltar para entrar|← Back to log in
Mail o usuario|E-mail ou usuário|Email or username
¿Olvidaste tu contraseña?|Esqueceu sua senha?|Forgot your password?
Continuar con Google|Continuar com o Google|Continue with Google
Crear cuenta con mi mail|Criar conta com meu e-mail|Create an account with my email
Para probar:|Para testar:|To try it out:
Creá tu cuenta|Crie sua conta|Create your account
Tu mail va a ser tu usuario.|Seu e-mail vai ser seu usuário.|Your email will be your username.
Si en una empresa ya te cargaron con ese mail,|Se uma empresa já te cadastrou com esse e-mail,|If a company already added you with that email,
entrás directo.|você entra direto.|you go straight in.
o con tu mail|ou com seu e-mail|or with your email
Mail|E-mail|Email
Mandame el código|Me mande o código|Send me the code
Acá se abriría Google para elegir tu cuenta.|Aqui o Google abriria para você escolher sua conta.|Google would open here for you to choose your account.
Elegí un mail para ver qué pasa:|Escolha um e-mail para ver o que acontece:|Choose an email to see what happens:
Es gerente de una empresa|É gerente de uma empresa|Manages a company
Trabaja en dos empresas|Trabalha em duas empresas|Works at two companies
Todavía no está en ninguna|Ainda não está em nenhuma|Not in any yet
Otro mail|Outro e-mail|Another email
Continuar|Continuar|Continue
Revisá tu mail|Veja seu e-mail|Check your email
No se mandó ningún mail.|Nenhum e-mail foi enviado.|No email was sent.
Código de # números|Código de # números|#-digit code
# letras o números como mínimo|no mínimo # letras ou números|at least # letters or numbers
Crear mi cuenta|Criar minha conta|Create my account
Tu cuenta está lista|Sua conta está pronta|Your account is ready
Entrás con|Você entra com|You log in with
Todavía no estás en ninguna empresa.|Você ainda não está em nenhuma empresa.|You are not in any company yet.
Trabajo en una empresa|Trabalho em uma empresa|I work at a company
Código que te pasaron|Código que te passaram|Code they gave you
Pedir entrar|Pedir para entrar|Ask to join
Quiero abrir mi empresa|Quero abrir minha empresa|I want to open my company
Nombre de tu empresa|Nome da sua empresa|Name of your company
Crear mi empresa|Criar minha empresa|Create my company
Elegí otra contraseña|Escolha outra senha|Choose another password
Te mandamos un código para confirmar que el mail es tuyo.|Enviamos um código para confirmar que o e-mail é seu.|We send you a code to confirm the email is yours.
Ese mail no parece válido.|Esse e-mail não parece válido.|That email does not look valid.
El código no es correcto.|O código não está correto.|The code is not correct.
No encontramos ese código.|Não encontramos esse código.|We could not find that code.
Pedíselo de nuevo a quien te invitó.|Peça de novo a quem te convidou.|Ask the person who invited you again.
Ya hay una empresa con ese nombre.|Já existe uma empresa com esse nome.|There is already a company with that name.
# persona quiere entrar|# pessoa quer entrar|# person wants to join
# personas quieren entrar|# pessoas querem entrar|# people want to join
Qué va a hacer|O que vai fazer|Their role
Aceptar|Aceitar|Accept
Rechazar|Recusar|Decline
Sumar a alguien a la empresa|Adicionar alguém à empresa|Add someone to the company
Pasale este código.|Passe este código.|Give them this code.
Copiar el código|Copiar o código|Copy the code
Pidió entrar a la empresa|Pediu para entrar na empresa|Asked to join the company
Registró su empresa|Cadastrou sua empresa|Registered their company
Su mail o usuario|Seu e-mail ou usuário|Their email or username
Si es un mail, también puede usar Google.|Se for um e-mail, também pode usar o Google.|If it is an email, they can also use Google.`);
