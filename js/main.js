// L’Atelier Quantique — V2
const root = document.documentElement;
const menuToggle = document.getElementById('menuToggle');
const menuBackdrop = document.getElementById('menuBackdrop');
const siteMenu = document.getElementById('siteMenu');
const currentPageLabel = document.getElementById('currentPageLabel');
const pageLabels = {accueil:'Accueil',cours:'Cours',exercices:'Exercices',articles:'Articles',programmation:'Programmation',simulations:'Simulations', 'a-propos':'À propos'};

function setMenu(open){
  document.body.classList.toggle('menu-open',open);
  menuToggle?.setAttribute('aria-expanded',String(open));
  menuToggle?.setAttribute('aria-label',open?'Fermer le menu':'Ouvrir le menu');
}
menuToggle?.addEventListener('click',()=>setMenu(menuToggle.getAttribute('aria-expanded')!=='true'));
menuBackdrop?.addEventListener('click',()=>setMenu(false));
document.addEventListener('keydown',event=>{if(event.key==='Escape')setMenu(false)});

function showPage(name,updateHash=true){
  if(!pageLabels[name]) name='accueil';
  document.querySelectorAll('[data-view]').forEach(view=>{view.hidden=view.dataset.view!==name;});
  document.querySelectorAll('.menu-links [data-page]').forEach(link=>{
    const active=link.dataset.page===name;
    link.classList.toggle('active',active);
    if(active) link.setAttribute('aria-current','page'); else link.removeAttribute('aria-current');
  });
  currentPageLabel.textContent=pageLabels[name];
  if(updateHash && location.hash!==`#${name}`) history.pushState({page:name},'',`#${name}`);
  setMenu(false);
  window.scrollTo({top:0,behavior:'smooth'});
}
document.querySelectorAll('[data-page]').forEach(link=>link.addEventListener('click',event=>{
  event.preventDefault();showPage(link.dataset.page);
}));
window.addEventListener('popstate',()=>showPage(location.hash.slice(1)||'accueil',false));
const initialPage=location.hash.slice(1);
showPage(pageLabels[initialPage]?initialPage:'accueil',false);

const themeToggle=document.getElementById('themeToggle');
let savedTheme=null;
try{savedTheme=localStorage.getItem('atelier-theme')}catch(error){}
if(savedTheme==='dark'||savedTheme==='light') root.dataset.theme=savedTheme;
function updateThemeButton(){themeToggle?.setAttribute('aria-label',root.dataset.theme==='dark'?'Activer le thème clair':'Activer le thème sombre')}
updateThemeButton();
themeToggle?.addEventListener('click',()=>{
  const next=root.dataset.theme==='dark'?'light':'dark';root.dataset.theme=next;
  try{localStorage.setItem('atelier-theme',next)}catch(error){}
  updateThemeButton();
});

document.querySelectorAll('[data-level]').forEach(button=>button.addEventListener('click',()=>{
  document.querySelectorAll('[data-level]').forEach(item=>item.setAttribute('aria-pressed',String(item===button)));
  document.querySelectorAll('[data-level-card]').forEach(card=>{card.hidden=button.dataset.level!=='tous'&&card.dataset.levelCard!==button.dataset.level;});
}));

const theta=document.getElementById('theta');
function updateQubit(){
  if(!theta)return;
  const angle=Number(theta.value);
  const p0=Math.round(Math.cos(angle*Math.PI/360)**2*100);
  const p1=100-p0;
  document.getElementById('angleValue').textContent=`${angle}°`;
  document.getElementById('prob0').textContent=`${p0} %`;
  document.getElementById('prob1').textContent=`${p1} %`;
  document.getElementById('bar0').style.width=`${p0}%`;
  document.getElementById('bar1').style.width=`${p1}%`;
  theta.setAttribute('aria-valuetext',`${angle} degrés`);
}
theta?.addEventListener('input',updateQubit);updateQubit();
document.getElementById('year').textContent=new Date().getFullYear();
