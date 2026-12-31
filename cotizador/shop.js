const el=id=>document.getElementById(id)
// Opciones del sitio que incrusta el cotizador. No afectan precios ni el número de WhatsApp.
const embed=globalThis.AREVSA_QUOTE||{}
const groups={1:'Boilers de gas',2:'Minisplit · Mantenimiento',3:'Minisplit · Reparación',4:'Minisplit · Instalación',5:'Electricidad residencial',6:'Estufas y plomería'}
const money=n=>'$'+n.toLocaleString('es-MX')
const lookup=id=>catalog.find(row=>row.sku===id)
const group=el('group'), item=el('item'), count=el('count')
for(const id of [2,3,4,1,5,6]) group.add(new Option(groups[id],id))
function render(){
 const id=Number(item.value)
 const multi=[201,202,203].includes(id)
 el('qty').hidden=!multi
 const n=multi ? Number(count.value) : 1
 const row=lookup(n>1?id+4:id)
 const price=(row.from?'Desde ':'')+money(row.mxn*n)+' MXN'
 const title=(multi?n+' × ':'')+lookup(id).name
 const unit=n>1?money(row.mxn)+' por equipo':row.unit.trim()
 el('tag').textContent='ESTIMADO · '+row.sku
 el('title').textContent=title
 el('price').textContent=price
 el('unit').textContent=unit
 el('detail').textContent=row.detail
 const message=['Hola AREVSA, vengo '+('de '+(embed.origin||'la tienda')).replace(/^de el /,'del ')+'.',groups[group.value]+' / '+row.sku+' · '+title,price+' '+unit,row.detail,el('zone').value.trim(),el('note').value.trim(),'¿Me confirman el total y la disponibilidad?'].filter(Boolean).join('\n')
 el('wa').href='https://wa.me/528130777662?text='+encodeURIComponent(message)
}
function list(sku){
 item.replaceChildren()
 for(const r of catalog) if(Math.floor(r.sku/100)==group.value && ![205,206,207].includes(r.sku)) item.add(new Option(r.name,r.sku))
 if(sku)item.value=sku
 count.value='1'
 render()
}
group.onchange=()=>list()
item.onchange=()=>{count.value='1';render()}
count.onchange=el('zone').oninput=el('note').oninput=render
const requested=Number(new URLSearchParams(location.search).get('s'))
const start=lookup(requested)?requested:lookup(embed.defaultSku)?embed.defaultSku:201
group.value=Math.floor(start/100)
const pack=[205,206,207].includes(start)
list(pack?start-4:start)
if(pack){count.value='2';render()}
