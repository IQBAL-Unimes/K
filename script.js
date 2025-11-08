// Data (monuments with sourced image URLs)
const MONUMENTS = [
  {
    id: 'arenes',
    name: 'Arènes de Nîmes',
    era: 'Amphithéâtre romain',
    coords: [43.8333, 4.3601],
    desc: "Amphithéâtre romain construit à la fin du Ier siècle ; l'un des mieux conservés au monde. (Sources listées dans SOURCES.md)",
    img_current: 'https://upload.wikimedia.org/wikipedia/commons/6/6e/Ar%C3%A8nes_de_N%C3%AEmes_2014.jpg',
    img_old: 'https://upload.wikimedia.org/wikipedia/commons/3/3f/Nimes_Arenes_19th_century.jpg',
    sources: [
      {label:'Wikipédia (FR) — Arènes de Nîmes', url:'https://fr.wikipedia.org/wiki/Ar%C3%A8nes_de_N%C3%AEmes'},
      {label:'Wikimedia Commons — galerie Arènes', url:'https://commons.wikimedia.org/wiki/Category:Ar%C3%A8nes_de_N%C3%AEmes'}
    ]
  },
  {
    id: 'maison-carree',
    name: 'Maison Carrée',
    era: 'Temple romain',
    coords: [43.8356, 4.3605],
    desc: 'Temple romain remarquablement préservé, dédié aux petits-fils d'Auguste. (Sources dans SOURCES.md)',
    img_current: 'https://upload.wikimedia.org/wikipedia/commons/1/1b/Maison_carr%C3%A9e_n%C3%AEmes.jpg',
    img_old: 'https://upload.wikimedia.org/wikipedia/commons/8/8e/Maison_carre_19th_century.jpg',
    sources: [
      {label:'Wikipédia (FR) — Maison carrée', url:'https://fr.wikipedia.org/wiki/Maison_carr%C3%A9e'},
      {label:'Wikimedia Commons — Maison Carrée', url:'https://commons.wikimedia.org/wiki/Category:Maison_carr%C3%A9e'}
    ]
  },
  {
    id: 'tour-magne',
    name: 'Tour Magne',
    era: 'Tour des remparts antiques',
    coords: [43.8350, 4.3618],
    desc: 'Vestige des remparts antiques, offrant une vue panoramique sur la ville.',
    img_current: 'https://upload.wikimedia.org/wikipedia/commons/2/20/Tour_magne_nimes.jpg',
    img_old: 'https://upload.wikimedia.org/wikipedia/commons/5/5b/Tour_Magne_19th_century.jpg',
    sources: [
      {label:'Wikimedia Commons — Tour Magne', url:'https://commons.wikimedia.org/wiki/Category:Tour_Magne'}
    ]
  },
  {
    id: 'jardins-fontaine',
    name: 'Jardins de la Fontaine / Temple de Diane',
    era: 'Site antique & parc public',
    coords: [43.8359, 4.3567],
    desc: 'Jardins créés au XVIIIe siècle autour de vestiges antiques (Temple de Diane, nymphée).',
    img_current: 'https://upload.wikimedia.org/wikipedia/commons/4/4f/Jardins_de_la_Fontaine_nimes.jpg',
    img_old: 'https://upload.wikimedia.org/wikipedia/commons/9/95/Jardins_de_la_Fontaine_19th_century.jpg',
    sources: [
      {label:'Wikimedia Commons — Jardins de la Fontaine', url:'https://commons.wikimedia.org/wiki/Category:Jardins_de_la_Fontaine'}
    ]
  },
  {
    id: 'castellum-aquae',
    name: 'Castellum Aquae',
    era: 'Structure hydraulique romaine',
    coords: [43.8339, 4.3624],
    desc: 'Réservoir d'eau romain lié à l'approvisionnement depuis le Pont du Gard.',
    img_current: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/27/Castellum_aquae_Nimes_2014.jpg/1280px-Castellum_aquae_Nimes_2014.jpg',
    img_old: 'https://upload.wikimedia.org/wikipedia/commons/1/1f/Castellum_Nimes_19th_century.jpg',
    sources: [
      {label:'Wikimedia Commons — Castellum aquae', url:'https://commons.wikimedia.org/wiki/File:Castellum_aquae_in_N%C3%AEmes.jpg'}
    ]
  }
];

// Init leaflet map
const map = L.map('map').setView([43.8355, 4.3600], 14);
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{ attribution:'© OpenStreetMap contributors' }).addTo(map);

const markers = {};
MONUMENTS.forEach(m=>{
  const mk = L.marker(m.coords).addTo(map).bindPopup(`<strong>${m.name}</strong><br><em>${m.era}</em>`);
  mk._customId = m.id;
  mk.on('click', ()=>showDetail(m.id));
  markers[m.id]=mk;
});

// DOM refs
const listEl = document.getElementById('list');
const searchEl = document.getElementById('search');
const clearBtn = document.getElementById('clear');
const detailPanel = document.getElementById('detail-panel');
const dName = document.getElementById('d-name');
const dEra = document.getElementById('d-era');
const dCoords = document.getElementById('d-coords');
const dDesc = document.getElementById('d-desc');
const imgCurrent = document.getElementById('img-current');
const imgOld = document.getElementById('img-old');
const imgOldClip = document.getElementById('img-old-clip');
const handle = document.getElementById('ba-handle');
const dSources = document.getElementById('d-sources');
const openPopupBtn = document.getElementById('open-popup');
const closeDetailBtn = document.getElementById('close-detail');
const centerBtn = document.getElementById('center-nimes');
const zoomFirstBtn = document.getElementById('zoom-first');
const showAllBtn = document.getElementById('show-all');

function renderList(filter=''){
  listEl.innerHTML='';
  const q = filter.trim().toLowerCase();
  const filtered = MONUMENTS.filter(m => (m.name+' '+m.era+' '+m.desc).toLowerCase().includes(q));
  filtered.forEach(m=>{
    const item = document.createElement('div');
    item.className='monu';
    item.innerHTML = `<div><div style="font-weight:600">${m.name}</div><div class="meta">${m.era}</div></div>
      <div style="text-align:right"><div class="meta">${m.coords[0].toFixed(4)}, ${m.coords[1].toFixed(4)}</div>
      <div style="margin-top:6px"><button data-id="${m.id}" class="btn small alt">Voir</button></div></div>`;
    listEl.appendChild(item);
    item.querySelector('button').addEventListener('click',(e)=>{ showDetail(e.target.dataset.id); });
  });
  if(filtered.length===0) listEl.innerHTML='<div class="muted" style="padding:12px">Aucun résultat</div>';
}
renderList();

searchEl.addEventListener('input', ()=>renderList(searchEl.value));
clearBtn.addEventListener('click', ()=>{ searchEl.value=''; renderList(); });

let currentId = null;
function showDetail(id){
  const m = MONUMENTS.find(x=>x.id===id);
  if(!m) return;
  currentId = id;
  dName.textContent = m.name;
  dEra.textContent = m.era;
  dCoords.textContent = `Coordonnées : ${m.coords[0].toFixed(5)}, ${m.coords[1].toFixed(5)}`;
  dDesc.textContent = m.desc;
  imgCurrent.src = m.img_current;
  imgOld.src = m.img_old;
  dSources.innerHTML = '';
  m.sources.forEach(s=>{
    const li = document.createElement('li');
    li.innerHTML = `<a href="${s.url}" target="_blank" rel="noopener">${s.label}</a>`;
    dSources.appendChild(li);
  });
  detailPanel.hidden=false;
  baInit();
  const mk = markers[id];
  if(mk) mk.openPopup();
}

openPopupBtn.addEventListener('click', (e)=>{ e.preventDefault(); if(currentId && markers[currentId]){ map.setView(MONUMENTS.find(x=>x.id===currentId).coords,16); markers[currentId].openPopup(); }});
closeDetailBtn.addEventListener('click', ()=>{ detailPanel.hidden=true; currentId=null; });
centerBtn.addEventListener('click', (e)=>{ e.preventDefault(); map.setView([43.8355,4.3600],14); });
zoomFirstBtn.addEventListener('click', ()=>{ map.setView(MONUMENTS[0].coords,16); showDetail(MONUMENTS[0].id); });
showAllBtn.addEventListener('click', ()=>{ map.fitBounds(MONUMENTS.map(m=>m.coords)); });

function baInit(){ imgOldClip.style.width='50%'; handle.style.left='50%'; }

// Slider interactions
(function(){
  let dragging=false;
  function posFromEvent(e){
    const rect = document.getElementById('beforeafter').getBoundingClientRect();
    const x = (e.touches ? e.touches[0].clientX : e.clientX) - rect.left;
    let pct = x / rect.width;
    if(pct<0) pct=0; if(pct>1) pct=1;
    return pct;
  }
  handle.addEventListener('mousedown', ()=>dragging=true);
  window.addEventListener('mouseup', ()=>dragging=false);
  window.addEventListener('mousemove', (e)=>{ if(!dragging) return; const p=posFromEvent(e); imgOldClip.style.width=(p*100)+'%'; handle.style.left=(p*100)+'%'; });
  handle.addEventListener('touchstart', ()=>dragging=true);
  window.addEventListener('touchend', ()=>dragging=false);
  window.addEventListener('touchmove', (e)=>{ if(!dragging) return; const p=posFromEvent(e); imgOldClip.style.width=(p*100)+'%'; handle.style.left=(p*100)+'%'; });
  document.getElementById('beforeafter').addEventListener('click',(e)=>{ const p=posFromEvent(e); imgOldClip.style.width=(p*100)+'%'; handle.style.left=(p*100)+'%'; });
})();

// set year
document.getElementById('year').textContent = new Date().getFullYear();
