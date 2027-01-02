// Pendientes que dicen qué hacer y llevan al lugar exacto, y un solo botón para cargar algo nuevo
const nomPd=l=>l.map(o=>o.c),deR=l=>l.map(c=>rutOf(c)?salF(c):`Reparto ${c.id}`);
// qué hacer, cómo se hace, cuáles son, qué botón se toca y, si hace falta, cómo se abre
const GT={
trans:{t:n=>`Validar ${u1(n,'transferencia','transferencias')}`,c:'Tocá "Buscar en tu banco" o subí el extracto. Las que coinciden se validan solas.',l:()=>tfP().map(x=>`${x.c}, ${$$(x.a)}`),b:'Buscar en tu banco'},
activ:{t:n=>`Hacer ${u1(n,'actividad','actividades')}`,c:'Leé cada una y hacela. Después tocá "Listo, la hice".',l:()=>atP().map(a=>a.t),b:'Listo, la hice'},
hoja:{t:n=>mineC(['reparto']).length?'Seguir con las entregas':mineC(['rendir']).length?'Rendir el reparto':'Salir a repartir',c:'Tocá con qué te pagó y pasa sola a la que sigue.',l:()=>mineC(['reparto','listo','rendir']).flatMap(c=>c.st==='reparto'?nomPd(pendR(c)):[ST[c.st]]),b:'Ir con el GPS',o:()=>ir(mineC(['reparto']).length?'hoja':mineC(['rendir']).length?'rend':'cargac')},
cargac:{t:()=>'Controlar la carga y salir',c:'Compará con lo que subiste al vehículo y tocá "Carga completa, salgo a repartir".',l:()=>mineC(['listo']).map(c=>`Reparto ${c.id}, ${c.v.toLowerCase()}`),b:'Carga completa'},
rend:{t:()=>'Rendir el reparto',c:'Contá el efectivo. Si coincide, un toque y listo.',l:()=>mineC(['rendir']).map(c=>`Reparto ${c.id}`),b:'Entrego'},
pick:{t:n=>`Juntar ${u1(n,'producto','productos')}`,c:'Andá a la posición que dice, juntá la cantidad y tocá "Listo".',l:()=>S.cons.filter(c=>c.st==='picking').flatMap(c=>c.l).filter(l=>l.who===me().id&&l.got==null).map(l=>pr(l.p).name),b:'Listo'},
pickc:{t:n=>`Controlar ${u1(n,'reparto que ya juntaron','repartos que ya juntaron')}`,c:'Contá cada producto. Si coincide, tocá "Está bien".',l:()=>deR(S.cons.filter(c=>c.st==='control')),b:'Está bien'},
ingr:{t:n=>`Recibir ${u1(n,'ingreso de mercadería','ingresos de mercadería')}`,c:'En Compras tocá "Recibir" y contá. En Devoluciones, "Volvió todo en buen estado".',l:()=>[...S.ocs.filter(o=>['enviada','parcial'].includes(o.st)).map(o=>`Compra a ${prv(o.pv)?.n}`),...S.cons.filter(c=>c.st==='revisar').map(c=>`Lo que volvió con ${salF(c)}`),...S.rec.filter(r=>r.dev==='espera').map(r=>`Devolución de ${cid(r.c)?.n}`)],b:'Recibir',o:()=>{ir('ingr');if(!S.ocs.some(o=>['enviada','parcial'].includes(o.st)))S.fq.ri='d'}},
repos:{t:n=>can('tare')?`Repartir ${u1(n,'tarea de depósito','tareas de depósito')}`:`Hacer ${u1(n,'tarea de depósito','tareas de depósito')}`,c:()=>can('tare')?'Con "Repartir parejo entre el equipo" se asignan todas juntas.':'Bajá lo que dice y tocá "Ya lo repuse" o "Terminé".',l:()=>[...misT().map(txT),...sinT().map(p=>'Reponer '+p.name)],b:()=>can('tare')?'Repartir parejo':'Ya lo repuse'},
rute:{t:n=>`Armar la ruta de ${u1(n,'pedido','pedidos')}`,c:'Elegí el día y el fletero. Tocá los clientes en el mapa y confirmá la ruta.',l:()=>nomPd(free())},
consol:{t:n=>`Mandar a juntar ${u1(n,'reparto','repartos')}`,c:'Tocá "Repartir el armado y mandar a juntar" y cada uno recibe lo suyo.',l:()=>deR(S.cons.filter(c=>c.st==='armado')),b:'Repartir el armado',o:()=>ir(pue('sali')?'sali':'consol')},
tare:{t:n=>`Mandar a juntar ${u1(n,'reparto','repartos')}`,c:'Elegí quién junta y confirmá.',l:()=>deR(S.cons.filter(c=>c.st==='armado')),b:'Repartir'},
sali:{t:n=>`Imprimir los papeles de ${u1(n,'reparto','repartos')}`,c:'Tocá "Imprimir todo": salen planillas, facturas y remitos juntos.',l:()=>deR(salL().filter(c=>c.st==='listo'&&!c.imp)),s:()=>`[data-h="sap:${salL().find(c=>c.st==='listo'&&!c.imp)?.id}"]`},
remi:{t:n=>`Emitir los remitos de ${u1(n,'reparto','repartos')}`,c:'Tocá "Emitir remitos". También salen solos al imprimir en Salidas.',l:()=>deR(S.cons.filter(c=>c.st==='listo'&&inC(c).some(o=>!o.rm))),b:'Emitir remitos'},
vivo:{t:n=>`Responder ${u1(n,'pedido que llega de la calle','pedidos que llegan de la calle')}`,c:'El fletero está esperando. Autorizá o rechazá.',l:()=>pend2().map(s=>ped(s.o).c),s:()=>'#ub .cc .go'},
liqp:{t:n=>`Liquidar ${u1(n,'reparto','repartos')}`,c:'Recibí el efectivo y tocá "Está todo, liquidar". Sólo te muestra lo que no coincide.',l:()=>deR(S.cons.filter(c=>c.st==='liquidar')),b:'Está todo',o:()=>{const c=S.cons.find(c=>c.st==='liquidar');ir('liqp');if(c)S.lq=c.id}},
liqa:{t:n=>`Aprobar ${u1(n,'reparto liquidado','repartos liquidados')}`,c:'Mirá el resumen y tocá "Aprobar".',l:()=>deR(S.cons.filter(c=>c.st==='aprobar')),b:'Aprobar'},
apro:{t:n=>`Decidir ${u1(n,'autorización','autorizaciones')}`,c:'Cada tarjeta dice quién lo pide y por qué. El botón negro autoriza.',l:()=>APR().map(x=>`${x[1]}: ${x[2].length}`),s:()=>'#ub .cc .go'},
apoc:{t:n=>`Aprobar ${u1(n,'compra','compras')}`,c:'Marcá los cuatro controles y se habilita el botón.',l:()=>[...S.ocs.filter(o=>o.st==='aprobar'),...verP()].map(o=>prv(o.pv)?.n)},
paga:{t:n=>`Autorizar ${u1(n,'pago','pagos')} a proveedores`,c:'Elegí de dónde sale la plata y tocá "Autorizar y pagar".',l:()=>S.fp.filter(f=>f.st==='pide').map(f=>prv(f.pv)?.n),b:'Autorizar y pagar'},
crep:{t:n=>`Autorizar ${u1(n,'crédito','créditos')}`,c:'Tocá "Autorizar" o "Rechazar".',b:'Autorizar'},
apcl:{a:()=>S.clis.some(c=>c.id===S.cv&&!c.ok),t:n=>`Revisar ${u1(n,'cliente nuevo o permiso','clientes nuevos o permisos')}`,c:'Abrí el cliente, poné el límite y los días, y aprobalo.',l:()=>[...S.clis.filter(c=>!c.ok).map(c=>c.n),...S.peds.filter(o=>o.ax?.st==='pide').map(o=>o.c)],o:()=>{const c=S.clis.find(c=>!c.ok);ir('apcl');if(c&&!S.peds.some(o=>o.ax?.st==='pide'))S.cv=c.id}},
desa:{t:n=>`Autorizar ${u1(n,'descuento','descuentos')}`,c:'Tocá "Autorizar" o "Dejar sin descuento".',l:()=>nomPd(S.peds.filter(o=>o.hold)),b:'Autorizar'},
ajus:{t:n=>`Aprobar ${u1(n,'ajuste de stock','ajustes de stock')}`,c:'Mirá el motivo y tocá "Aprobar" o "Rechazar".',l:()=>S.aj.filter(a=>a.st==='pide').map(a=>pr(a.p)?.name),b:'Aprobar'},
cont:{t:n=>`Resolver ${u1(n,'diferencia de conteo','diferencias de conteo')}`,c:'Si el conteo está bien, tocá "Ajustar stock". Si dudás, "Volver a contar".',l:()=>S.cnt.filter(c=>c.st==='pide').map(c=>pr(c.p)?.name),b:'Ajustar stock'},
fact:{t:n=>`Emitir ${u1(n,'comprobante','comprobantes')}`,c:'Con "Facturar todo" salen todas las facturas juntas. Las notas de crédito, una por una.',l:()=>[...nomPd(porF()),...porN().map(x=>x.c)],b:()=>porF().length?'Facturar todo':'Emitir'},
pago:{t:n=>`Cargar ${u1(n,'factura de proveedor','facturas de proveedores')}`,c:'Copiá el número y el total de la factura que llegó con la mercadería.',l:()=>porP().map(o=>`${prv(o.pv)?.n}, orden ${o.id}`),h:'Cargar factura, orden'},
pflt:{t:n=>`Pagarle a ${u1(n,'fletero','fleteros')}`,c:'Abrí el fletero y tocá "Pagar".',l:()=>flF().filter(u=>vencF(u.id)>.5).map(u=>u.n)},
visita:{t:n=>`Visitar ${u1(n,'cliente','clientes')}`,c:'Tocá "Llegué" al entrar al negocio. Después tomás el pedido o anotás por qué no compró.',l:()=>S.clis.filter(c=>(me().r.includes('pop')||c.vd===me().id)&&c.dia===(new Date().getDay()||1)&&!hecha(c)).map(c=>c.n),b:'Llegué'},
recl:{a:()=>S.rec.some(r=>r.id===S.rv&&r.st!=='resuelto'),t:n=>`Resolver ${u1(n,'reclamo','reclamos')}`,c:'Tomalo, hablá con el cliente y elegí la solución.',l:()=>S.rec.filter(r=>r.st!=='resuelto').map(r=>cid(r.c)?.n),o:()=>{const r=S.rec.find(r=>r.st!=='resuelto');ir('recl');if(r)S.rv=r.id}},
ordc:{t:n=>`Pedir ${u1(n,'producto que se está terminando','productos que se están terminando')}`,c:'Con "Generar" se arma la orden de cada proveedor, con las cantidades sugeridas.',l:()=>bajo().map(p=>p.name),b:'Generar'},
enva:{t:n=>`Contar los envases de ${u1(n,'reparto','repartos')}`,c:'Contá los vacíos que volvieron y confirmá.',l:()=>deR(enPe()),b:'Confirmar lo que conté',o:()=>{ir('enva');S.fq.ev='d'}},
turn:{t:n=>`Recibir ${u1(n,'descarga de hoy','descargas de hoy')}`,c:'Cuando el camión esté en la puerta, tocá "Llegó".',b:'Llegó'},
depo:{a:()=>S.trv||fq('dk')==='t',t:n=>`Recibir ${u1(n,'traslado','traslados')} de otro depósito`,c:'Abrí el traslado y confirmá lo que llegó.',o:()=>{ir('depo');S.fq.dk='t'}},
prom:{r:1,t:n=>`Revisar ${u1(n,'oferta propuesta','ofertas propuestas')}`,c:'Son productos que vencen pronto. Tocá "Activar" si estás de acuerdo.',l:()=>S.promo.filter(p=>p.prop&&!p.on).map(p=>pr(p.p)?.name),b:'Activar'},
clien:{r:1,a:()=>S.dc,t:n=>`Completar los datos de ${u1(n,'cliente','clientes')}`,c:()=>{const c=S.dc?.id&&cid(S.dc.id),f=c?faltan(c):[];return f.length?`A ${c.n} le falta: ${f.join(', ')}. Completalo y tocá Guardar.`:'Tocá "Seguir" y se abre el próximo.'},l:()=>incC().map(c=>c.n),o:()=>{const c=incC()[0];if(c)ACT.cedit(c.id);else ir('clien')}},
prec:{r:1,t:n=>`Ponerle precio a ${u1(n,'producto','productos')}`,c:'Sin precio no se puede vender. Escribilo y se guarda solo.',l:()=>S.prods.filter(p=>!pOf(p,'u')).map(p=>p.name)},
ctac:{r:1,a:()=>venC().some(c=>c.id===S.cv),t:n=>`Cobrarle a ${u1(n,'cliente con deuda vencida','clientes con deuda vencida')}`,c:'Mandale el recordatorio por WhatsApp o registrá el cobro ahí mismo.',l:()=>venC().map(c=>`${c.n}, ${$$(venc(c.n))}`),o:()=>{const c=venC()[0];ir('ctac');if(c)S.cv=c.id}},
cheq:{r:1,t:n=>`Depositar ${u1(n,'cheque','cheques')}`,c:'Tocá "Depositar" cuando lo lleves al banco.',l:()=>S.chq.filter(c=>c.st==='cartera').map(c=>`${$$(c.a)}`),b:'Depositar'},
lote:{r:1,t:n=>`Mover ${u1(n,'lote que vence pronto','lotes que vencen pronto')}`,c:'Proponé una oferta para venderlo antes, o bloquealo si ya no sirve.',l:()=>[...new Set(S.lot.filter(l=>l.q>0&&l.v&&!l.bl&&dd(l.v)<=30&&pr(l.p)).sort((a,b)=>a.v<b.v?-1:1).map(l=>`${pr(l.p).name} (${df(l.v)})`))]},
veh:{r:1,t:n=>`Poner al día los papeles de ${u1(n,'vehículo','vehículos')}`,c:'Abrí "Actualizar datos" del vehículo y cargá el seguro o la revisión técnica.',l:()=>S.veh.filter(papV).map(v=>`${v.n} ${v.pat||''}`),b:'Actualizar datos'},
presu:{r:1,t:n=>`Cerrar ${u1(n,'presupuesto abierto','presupuestos abiertos')}`,c:'Llamá al cliente. Si acepta, tocá "Pasar a pedido".',l:()=>S.pre.filter(p=>!p.st&&p.v>=hoy()&&p.by===me().id).map(p=>cid(p.c)?.n),b:'Pasar a pedido'},
inte:{r:1,t:n=>`Volver a hablar con ${u1(n,'posible cliente','posibles clientes')}`,c:'Escribile, y después tocá "Hablé con ellos" para anotar qué te dijo.',l:()=>itP().map(x=>x.n),b:'Hablé con ellos'},
obje:{r:1,t:n=>`Mirar ${u1(n,'objetivo atrasado','objetivos atrasados')}`,c:'Te muestra cuánto falta. No hay que cargar nada: avanza solo con tus ventas.',v:1}};
const incC=()=>S.clis.filter(c=>faltan(c).length&&!c.cf&&(c.vd===me().id||!me().r.some(r=>['ven1','ven2'].includes(r)))),venC=()=>S.clis.filter(c=>venc(c.n)>0).sort((a,b)=>venc(b.n)-venc(a.n));
const fnT=x=>typeof x==='function'?x():x;
// tareas que son de otro puesto, si en la empresa hay alguien que las haga
const DEPT=['pick','pickc','ingr','repos','cont','turn','depo','lote','enva','tare'];
const pendL=()=>{const u=me(),t2=top2(u.r),hd=!t2&&u.r.includes('log')&&!u.r.some(r=>/^dep/.test(r))&&S.users.some(x=>x.on&&x.id!==u.id&&x.r.some(r=>/^dep/.test(r)));
 return mias().filter(i=>GT[i]&&!(pue('apro')&&[...ENAP,...(t2?['vivo']:[])].includes(i))&&!(pue('apro')&&i==='vivo')&&!(i==='rend'&&pue('hoja'))&&!(i==='cargac'&&pue('hoja'))&&!(i==='remi'&&pue('sali'))&&!(i==='tare'&&pue('sali'))).map(i=>[i,cuantos(i)]).filter(x=>x[1]).map(([i,n])=>[i,n,t2&&!DEC.includes(i)||hd&&DEPT.includes(i)?2:GT[i].r?1:0]).sort((a,b)=>a[2]-b[2]||OR(a[0])-OR(b[0]))};
const nomT=(i,k=3)=>{let l=[];try{l=(GT[i].l?.()||[]).filter(Boolean)}catch(e){}return l.length?l.slice(0,k).join(', ')+(l.length>k?` y ${l.length-k} más`:''):''};
const tarjT=([i,n],k)=>{const g=GT[i],x=nomT(i);return`<button class="pdt" data-n="hacer:${i}"><span class="ti">${ico(PAN[i][2])}</span><span><b>${g.t(n)}</b>${x?`<br><span class="mut">${esc(x)}</span>`:''}</span><span class="hz">${g.v?'Ver':'Hacer'}</span></button>`};
// en el inicio: lo primero, sin mezclar
const pendH=()=>{const l=pendL(),m=l.filter(x=>x[2]<2),v=m.filter(x=>x[0]!=='cald'||me().r.includes('admin')&&!pdH()).slice(0,4);return`<section><h3>${m.length?'Tus pendientes':'Estás al día'}</h3>${m.length?`<p class="mut">Empezá por el primero. Al tocarlo te lleva al lugar y te dice qué hacer.</p><div class="pdl">${v.map(tarjT).join('')}</div>${l.length>v.length?`<button class="wide" data-n="hojas:p" style="margin-top:8px">${m.length>v.length?`Ver mis ${m.length} pendientes`:`Ver también los del equipo: ${l.length-m.length}`}</button>`:''}`:`<p class="mut">No hay nada esperándote.</p>${l.length?`<button data-n="hojas:p">Ver lo que tiene tu equipo: ${l.length}</button>`:''}`}</section>`};
const pendV=()=>{const l=pendL(),G=[['Primero esto','Frena el trabajo de otros.',0],['Cuando tengas un rato','Puede esperar.',1],[top2(me().r)?'Lo hace tu equipo':'Lo hace depósito','Está para que lo sigas. Si querés, también lo podés hacer vos.',2]];return l.length?G.map(([t,s,k])=>{const x=l.filter(y=>y[2]===k);return x.length?`<h4>${t}</h4><p class="mut">${s}</p><div class="pdl">${x.map(tarjT).join('')}</div>`:''}).join(''):vacio('badge-check','Estás al día. No hay nada esperándote.')};

// ---------- Cargar algo nuevo
// abre el formulario escondido en una pantalla y lo muestra
const abreD=t=>{const q=quita(t),e=[...document.querySelectorAll('#ub summary,#ub h4,#ub h3')].find(x=>quita(x.textContent).trim().startsWith(q))||[...document.querySelectorAll('#ub button')].find(x=>quita(x.textContent).trim().startsWith(q));if(!e)return;if(e.tagName==='BUTTON'){e.click();return}const d=e.closest('details'),c=d||e.closest('.cc')||e.parentElement;if(d)d.open=true;marca(c);const f=c.querySelector('input:not([type=hidden]):not([type=checkbox]),select');if(f&&matchMedia('(min-width:960px)').matches)f.focus({preventScroll:true})};
const marca=(e,q)=>{if(!e)return;const r=e.getBoundingClientRect();if(!q&&(r.top<70||r.bottom>innerHeight-200))scrollTo({top:Math.max(0,scrollY+r.top-90),behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});e.classList.add('mira');setTimeout(()=>e.classList.remove('mira'),3200)};
const enP=(s,t)=>()=>{ir(s);if(t)abreD(t)};
// grupo, nombre, ícono, pantalla, permiso, otras palabras, cómo se abre, ayuda
const NU=[
['Ventas','Pedido','shopping-cart','venta','pedi','venta encargo','',enP('venta')],
['Ventas','Cliente','user-plus','clien','acli','alta comercio negocio almacén kiosco','',()=>{ir('clien');abreC();users()}],
['Ventas','Posible cliente','users','inte','inte','interesado prospecto negocio','',enP('inte','Anotar un negocio')],
['Ventas','Venta en el mostrador','store','most','most','local contado','',enP('most')],
['Ventas','Presupuesto','file-text','venta','pres','cotización','Elegí el cliente y los productos. Al final tocá "Guardar como presupuesto".',enP('venta')],
['Ventas','Promoción','tag','prom','prom','oferta descuento','',enP('prom','Nueva promoción')],
['Ventas','Objetivo','target','obje','obje','meta','',()=>{ir('obje');ACT.onuevo?.();users()}],
['Ventas','Reclamo','message-circle','recl','recl','queja devolución','',enP('recl','Cargar un reclamo')],
['Plata','Cobro de un cliente','hand-coins','ctac','cobr','recibo pago deuda cuenta corriente','Tocá el cliente que pagó y registrá el cobro.',enP('ctac')],
['Plata','Gasto','fuel','gast','gast','combustible compra chica','',enP('gast','Registrar un gasto')],
['Plata','Pago a un proveedor','landmark','ctap','pago','pagar factura','Tocá el proveedor para ver qué se le debe.',enP('ctap')],
['Plata','Vencimiento','calendar-clock','agen','agen','impuesto alquiler servicio recordatorio','',enP('agen','Agregar un vencimiento')],
['Plata','Movimiento de caja','coins','caja','caja','ingreso egreso retiro','',enP('caja','Cargar un ingreso')],
['Plata','Transferencia que llegó','badge-check','trans','conc','validar pago banco','',enP('trans','Anotar uno a mano')],
['Productos y stock','Producto','package-open','prods','prec','artículo mercadería','',()=>{ACT.np1();users()}],
['Productos y stock','Precio','tags','prec','prec','aumento lista cambiar','Escribí el precio nuevo y se guarda solo.',enP('prec')],
['Productos y stock','Conteo de stock','calculator','cont','cont','inventario contar','Tocá un producto o escaneá su código.',enP('cont')],
['Productos y stock','Ajuste de stock','boxes','ajus','ajus','rotura faltante merma','',enP('ajus','Nuevo ajuste')],
['Productos y stock','Traslado entre depósitos','warehouse','depo','tras','mover sucursal','',enP('depo','Mandar mercadería')],
['Productos y stock','Envase retornable','recycle','enva','enva','cajón botella','',()=>{ir('enva');S.fq.ev='t';users();abreD('Envase nuevo')}],
['Productos y stock','Equipo en comodato','snowflake','enva','enva','heladera freezer exhibidor préstamo','',()=>{ir('enva');S.fq.ev='c';users();abreD('Prestar un equipo')}],
['Compras','Orden de compra','clipboard-list','ordc','ordc','pedido proveedor','',enP('ordc','Nueva orden de compra')],
['Compras','Día de pedido a un proveedor','calendar-clock','cald','prove','calendario recordatorio pedir web enlace','Elegí el proveedor y poné qué días se le pide y cómo.',enP('cald')],
['Compras','Proveedor','building-2','prove','prove','alta','',()=>{ir('prove');ACT.pvn?.();users()}],
['Compras','Factura de un proveedor','receipt','pago','pago','servicio luz gas alquiler','',enP('pago','Cargar factura')],
['Compras','Factura en PDF','file-text','lfac','lfac','leer costos importar','',enP('lfac')],
['Reparto','Salida para vender en el camino','truck','sali','sali','autoventa camión','',enP('sali','Nueva salida sólo')],
['Reparto','Vehículo','truck','veh','veh','camión furgón patente','',enP('veh','Agregar vehículo')],
['Reparto','Zona','map','zona','zona','barrio mapa','',enP('zona','Dibujar una zona')],
['Empresa','Actividad para una persona','list-todo','activ','acta','tarea encargar pedir trabajo','',enP('activ','Nueva actividad')],
['Empresa','Persona del equipo','users','equipo','usua','usuario empleado vendedor fletero contraseña alta','',enP('equipo','Crear usuario')]];
const nuL=()=>NU.filter(x=>pue(x[3])&&(can(x[4])||!Object.values(FN).flat(2).includes(x[4])));
const nuB=x=>`<button class="nub" data-n="nuevo:${NU.indexOf(x)}">${ico(IC[x[2]]?x[2]:'plus',22)}<span>${x[1]}</span></button>`;
const nueV=()=>{const l=nuL();return[...new Set(l.map(x=>x[0]))].map(g=>`<h4>${g}</h4><div class="nug">${l.filter(x=>x[0]===g).map(nuB).join('')}</div>`).join('')};
// buscar como se habla: "cómo cargo un cliente nuevo"
const PVAC=/^(como|cargo|cargar|crear|creo|agregar|agrego|dar|doy|de|del|alta|un|una|uno|el|la|los|las|a|para|nuevo|nueva|nuevos|hacer|hago|quiero|registrar|registro|anotar|anoto|poner|donde|esta|se|al|en|mi|que|puedo)$/,raizP=w=>w.length>4?w.replace(/(es|s)$/,''):w;
const hallN=(q,L=nuL())=>{const all=quita(q).split(/[^a-z0-9ñ]+/).filter(Boolean),w=all.filter(x=>!PVAC.test(x)).map(raizP);if(!all.length)return[];if(!w.length)return all.some(x=>x.length>3)?L.slice(0,8):[];const h=x=>quita(x[1]+' '+x[5]+' '+tr(x[1]));return L.filter(x=>w.every(y=>h(x).includes(y))).sort((a,b)=>quita(b[1]).startsWith(w[0])-quita(a[1]).startsWith(w[0]))};

// si no es tarea de este puesto, dice quién la hace
const hallO=q=>{const x=hallN(q,NU)[0];if(!x||nuL().includes(x)||q.trim().length<5)return'';const l=S.users.filter(u=>u.on&&!top2(u.r)&&ufn(u).includes(x[4]));return`<p><b>${x[1]}</b><br><span class="mut">Tu puesto no carga esto.</span>${l.length?`<br><span class="mut">Pedíselo a:</span>${l.slice(0,3).map(u=>`<br>${esc(u.n)}, <span>${names(u.r)}</span>`).join('')}`:''}</p>`};

// ---------- Hojas que se abren encima y ayuda mientras se hace un pendiente
const hojV=()=>S.hjs?`<div class="dlg hjs" role="dialog" aria-label="${S.hjs==='p'?'Pendientes':'Cargar algo nuevo'}"><div><h2>${S.hjs==='p'?'Pendientes':'¿Qué querés cargar?'}</h2><button data-n="hojas:" aria-label="Cerrar">${ico('x')}</button><div class="hjc">${S.hjs==='p'?pendV():nueV()}</div></div></div>`:'';
const guiaV=()=>{if(S.tour>=0||S.hjs||S.bus||S.avi||S.mn)return'';if(S.gay)return`<div id="gui" role="status"><p>${esc(S.gay)}</p><button data-n="gno" aria-label="Cerrar ayuda">${ico('x',18)}</button></div>`;const i=S.gp,g=GT[i];if(!g||!PAN[i])return'';const n=pendL().find(x=>x[0]===i)?.[1]||0,sg=pendL().filter(x=>x[2]<2&&x[0]!==i)[0];
 return n?`<div id="gui"><p><b>${g.t(n)}</b><span>${esc(fnT(g.c))}</span></p><button data-n="gno" aria-label="Cerrar ayuda">${ico('x',18)}</button><div class="row">${g.b||g.s||g.h||g.o&&!g.a?.()?`<button class="go" data-n="hacer:${i}">${g.b||g.s||g.h?'Mostrame dónde':'Seguir'}</button>`:''}<button data-n="hojas:p">Otros pendientes</button></div></div>`:`<div id="gui" class="ok" role="status"><p><b>Listo, este pendiente está hecho.</b>${sg?`<span>Lo que sigue:</span><span>${GT[sg[0]].t(sg[1])}</span>`:'<span>Ya no te queda nada urgente.</span>'}</p><button data-n="gno" aria-label="Cerrar ayuda">${ico('x',18)}</button><div class="row">${sg?`<button class="go" data-n="hacer:${sg[0]}">Hacer el que sigue</button>`:'<button data-n="ir:">Ir al inicio</button>'}</div></div>`};
const busT=t=>{const q=quita(t);return[...document.querySelectorAll('#ub button,#ub summary')].find(x=>!x.disabled&&x.offsetParent&&!x.closest('.tabs')&&quita(x.textContent).trim().startsWith(q))};
function hacer(i){const g=GT[i];if(!g||!pue(i))return;const ya=S.gp===i;S.hjs='';if(g.o)g.o();else ir(i);S.gp=i;S.gay='';users();const e=g.s?document.querySelector(g.s()):g.b?busT(fnT(g.b)):g.h?[...document.querySelectorAll('#ub h4')].find(x=>x.textContent.startsWith(g.h))?.closest('.cc'):null;if(e)marca(e,!ya);save()}
addEventListener('click',e=>{const b=e.target.closest('[data-n]');if(!b){if(e.target.classList?.contains('hjs')){S.hjs='';users()}return}const[a,x]=b.dataset.n.split(':');
 if(a==='hacer')hacer(x);else if(a==='hojas'){S.hjs=S.hjs===x?'':x;S.mn=S.bus=0;users();document.querySelector('.hjs button')?.focus()}else if(a==='gno'){S.gp='';S.gay='';users()}
 else if(a==='nuevo'){const n=NU[+x];if(!n||!nuL().includes(n))return;S.hjs='';S.bus=0;n[7]();S.gay=n[6];if(n[6])users();save()}});
addEventListener('keydown',e=>{if(e.key==='Escape'&&S.hjs){S.hjs='';users()}});
