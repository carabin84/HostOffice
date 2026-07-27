/**
 * HostOffice v0.3.3 — Services
 * Catalogue, catégories et formulaire des services.
 * Module classique volontairement compatible avec une ouverture locale (file://).
 */

function serviceTable(){
  return `<div class="tablewrap"><table><thead><tr><th>Référence</th><th>Service</th><th>Catégorie</th><th>Prix HT</th><th>Périodicité</th><th></th></tr></thead><tbody>${db.services.map(s=>`<tr><td><span class="doc-number">${escapeHtml(s.ref)}</span></td><td><b>${escapeHtml(s.name)}</b></td><td><span class="doc-type">${escapeHtml(s.category||'Non classé')}</span></td><td>${fmt(s.price)}</td><td>${escapeHtml(s.period)}</td><td><button class="btn small" onclick="serviceForm(${s.id})">${uiIcons.edit}Modifier</button></td></tr>`).join('')}</tbody></table></div>`;
}

function categoryOptions(current=''){
  const categories=[...new Set([
    ...SERVICE_CATEGORIES,
    ...db.services.map(service=>service.category).filter(Boolean),
    current
  ].filter(Boolean))];

  return categories
    .map(category=>`<option value="${escapeHtml(category)}">${escapeHtml(category)}</option>`)
    .join('') + '<option value="__custom__">+ Catégorie personnalisée…</option>';
}

function toggleCustomCategoryField(){
  const select=document.getElementById('serviceCategory');
  const field=document.getElementById('customCategoryField');
  const input=document.getElementById('customCategory');
  if(!select||!field||!input)return;

  const customSelected=select.value==='__custom__';
  field.style.display=customSelected?'grid':'none';
  input.required=customSelected;
  if(!customSelected)input.value='';
  if(customSelected)setTimeout(()=>input.focus(),0);
}

function normalizeCategory(category){
  const cleaned=String(category||'').trim().replace(/\s+/g,' ');
  if(!cleaned)return '';
  const all=[...SERVICE_CATEGORIES,...db.services.map(service=>service.category).filter(Boolean)];
  return all.find(existing=>existing.toLocaleLowerCase('fr')===cleaned.toLocaleLowerCase('fr'))||cleaned;
}

function serviceForm(id){
  const service=db.services.find(item=>item.id===id)||{
    id:0,
    period:'Annuelle',
    vat:19,
    category:'Hébergement'
  };

  dialog.innerHTML=`
    <h2>${id?'Modifier':'Nouveau'} service</h2>
    <form id="sf" class="formgrid">
      <div class="field">
        <label>Référence</label>
        <input class="input" name="ref" value="${escapeHtml(service.ref||'')}" required>
      </div>
      <div class="field">
        <label>Nom</label>
        <input class="input" name="name" value="${escapeHtml(service.name||'')}" required>
      </div>
      <div class="field">
        <label>Catégorie</label>
        <select class="input" name="category" id="serviceCategory" onchange="toggleCustomCategoryField()" required>
          ${categoryOptions(service.category)}
        </select>
      </div>
      <div class="field custom-category-field" id="customCategoryField" style="display:none">
        <label>Catégorie personnalisée</label>
        <input class="input" type="text" name="customCategory" id="customCategory" maxlength="80" placeholder="Ex. Infogérance, Référencement SEO…">
        <small class="field-hint">La nouvelle catégorie sera automatiquement disponible dans la liste lors des prochaines saisies.</small>
      </div>
      <div class="field">
        <label>Prix HT</label>
        <input class="input" type="number" min="0" step=".01" name="price" value="${Number(service.price||0)}">
      </div>
      <div class="field">
        <label>Périodicité</label>
        <select class="input" name="period">
          <option>Mensuelle</option>
          <option>Trimestrielle</option>
          <option>Semestrielle</option>
          <option>Annuelle</option>
          <option>Ponctuelle</option>
        </select>
      </div>
      <div class="field">
        <label>TVA %</label>
        <input class="input" type="number" min="0" step=".01" name="vat" value="${Number(service.vat??19)}">
      </div>
      <div class="field full">
        <div class="toolbar">
          <button type="button" class="btn" onclick="closeModal()">Annuler</button>
          <button class="btn primary">Enregistrer</button>
        </div>
      </div>
    </form>`;

  sf.period.value=service.period||'Annuelle';
  sf.category.value=service.category||'Hébergement';

  sf.onsubmit=event=>{
    event.preventDefault();
    const data=Object.fromEntries(new FormData(sf));
    let category=data.category;

    if(category==='__custom__'){
      category=normalizeCategory(data.customCategory);
      if(!category){
        alert('Saisissez le nom de la catégorie personnalisée.');
        document.getElementById('customCategory')?.focus();
        return;
      }
    }

    const savedService={
      id:id||Date.now(),
      ref:String(data.ref||'').trim(),
      name:String(data.name||'').trim(),
      category:normalizeCategory(category),
      price:Number(data.price||0),
      period:data.period||'Annuelle',
      vat:Number(data.vat||0)
    };

    if(id){
      db.services[db.services.findIndex(item=>item.id===id)]=savedService;
    }else{
      db.services.push(savedService);
    }

    save();
    closeModal();
    render.services();
  };

  openModal();
}
