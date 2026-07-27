/**
 * HostOffice v0.3.3 — Stockage
 * Chargement, migration et sauvegarde LocalStorage.
 * Module classique volontairement compatible avec une ouverture locale (file://).
 */

const db={clients:JSON.parse(localStorage.getItem('ho_clients')||'[]'),services:JSON.parse(localStorage.getItem('ho_services')||'[]'),invoices:JSON.parse(localStorage.getItem('ho_invoices')||'[]'),payments:JSON.parse(localStorage.getItem('ho_payments')||'[]')};
db.invoices.forEach(i=>{if(!i.type)i.type='Facture';if(i.type==='Facture'&&/^\d{4}\/\d{4}$/.test(i.number||''))i.number='F-'+i.number;(i.items||[]).forEach(item=>{if(!item.discountType)item.discountType='fixed';if(item.discountValue==null)item.discountValue=Number(item.discount||0);item.discount=itemDiscount(item)});i.grossHt=(i.items||[]).reduce((s,item)=>s+itemBase(item),0);i.discountTotal=(i.items||[]).reduce((s,item)=>s+itemDiscount(item),0);i.ht=(i.items||[]).reduce((s,item)=>s+itemNet(item),0);if(i.type==='Facture'){i.vat=i.ht*.19;i.ttc=i.ht+i.vat;i.stamp=i.payment==='Espèces'?i.ttc*.01:0;i.total=i.ttc+i.stamp}else{i.vat=0;i.ttc=i.ht;i.stamp=0;i.total=i.ht}});
if(!db.services.length)db.services=[{id:1,ref:'HEB-BUS',name:'Hébergement web PACK BUSINESS',category:'Hébergement',price:18000,period:'Annuelle'},{id:2,ref:'DOM',name:'Nom de domaine',category:'Domaine',price:0,period:'Annuelle'},{id:3,ref:'VPS',name:'Serveur VPS',category:'VPS',price:0,period:'Mensuelle'}];
function save(){for(const k in db)localStorage.setItem('ho_'+k,JSON.stringify(db[k]))}save();
