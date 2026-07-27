/**
 * HostOffice v0.3.3 — Application
 * Navigation, thème, modales et initialisation.
 * Module classique volontairement compatible avec une ouverture locale (file://).
 */

function applyTheme(theme){document.documentElement.dataset.theme=theme;localStorage.setItem('ho_theme',theme);const b=document.getElementById('themeToggle');if(b){const dark=theme==='dark';b.title=dark?'Activer le mode clair':'Activer le mode sombre';b.setAttribute('aria-label',b.title);b.innerHTML=dark?'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.42-1.42M17.66 6.34l1.41-1.41"/></svg>':'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>'}}
function toggleTheme(){applyTheme(document.documentElement.dataset.theme==='dark'?'light':'dark')}
function toggleMenu(force){document.body.classList.toggle('menu-open',typeof force==='boolean'?force:!document.body.classList.contains('menu-open'))}

document.querySelectorAll('[data-page]').forEach(b=>b.onclick=()=>show(b.dataset.page));
function refreshSideSummary(){let unpaid=db.invoices.filter(i=>(i.type||'Facture')==='Facture'&&i.status!=='Annulée').reduce((s,i)=>s+Math.max(0,i.total-(i.paid||0)),0),el=document.getElementById('sideUnpaid');if(el)el.textContent=fmt(unpaid)}
function show(p){document.querySelectorAll('[data-page]').forEach(x=>x.classList.toggle('active',x.dataset.page===p));pageTitle.textContent=titles[p][0];pageSub.textContent=titles[p][1];render[p]();refreshSideSummary();toggleMenu(false);window.scrollTo({top:0,behavior:'smooth'})}

function openModal(){
  modal.classList.add('open');
  document.body.style.overflow='hidden';
}

function closeModal(){
  modal.classList.remove('open');
  document.body.style.overflow='';
}

modal.onclick=event=>{
  if(event.target===modal)closeModal();
};

document.addEventListener('keydown',event=>{
  if(event.key==='Escape'){
    closeModal();
    toggleMenu(false);
  }
});

todayLabel.textContent=new Intl.DateTimeFormat('fr-DZ',{
  day:'2-digit',
  month:'long',
  year:'numeric'
}).format(new Date());

applyTheme(
  localStorage.getItem('ho_theme')||
  (window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light')
);

show('dashboard');
