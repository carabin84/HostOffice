/**
 * HostOffice v0.3.3 — Utilitaires
 * Formatage, calculs, numérotation et fonctions UI réutilisables.
 * Module classique volontairement compatible avec une ouverture locale (file://).
 */

function escapeHtml(value){
  return String(value??'').replace(/[&<>"']/g,char=>({
    '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#039;'
  })[char]);
}

function emptyState(title,text){return `<div class="empty-state"><div><div class="empty-icon">${uiIcons.empty}</div><strong>${title}</strong><p>${text}</p></div></div>`}
function statusClass(status){let s=(status||'').toLowerCase();return s.includes('valid')?'validated':s.includes('annul')?'cancelled':'draft'}
const fmt=n=>new Intl.NumberFormat('fr-DZ',{minimumFractionDigits:2,maximumFractionDigits:2}).format(Number(n||0))+' DZD';
function itemBase(item){return Math.max(0,Number(item?.qty||0)*Number(item?.price||0))}
function itemDiscount(item){const base=itemBase(item),value=Math.max(0,Number(item?.discountValue??item?.discount??0));return Math.min(base,item?.discountType==='percent'?base*value/100:value)}
function itemNet(item){return Math.max(0,itemBase(item)-itemDiscount(item))}
function discountLabel(item){const value=Math.max(0,Number(item?.discountValue??item?.discount??0));return item?.discountType==='percent'?`${value}%`:fmt(value)}
function clientRevenue(clientId){return db.invoices.filter(i=>String(i.clientId)===String(clientId)&&(i.type||'Facture')==='Facture'&&i.status!=='Annulée').reduce((sum,i)=>sum+Number(i.total||0),0)}
function nextDocumentNumber(type,year){const prefix=type==='Facture'?'F-':type==='Pro forma'?'PF-':'DEV-';const rx=new RegExp('^'+prefix+'(\\d{4})/'+year+'$');const max=db.invoices.filter(i=>(i.type||'Facture')===type).reduce((m,i)=>{const match=String(i.number||'').match(rx);return match?Math.max(m,Number(match[1])):m},0);return prefix+String(max+1).padStart(4,'0')+'/'+year}
