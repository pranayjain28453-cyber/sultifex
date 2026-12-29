const player = document.getElementById('player');
const enemy = document.getElementById('enemy');
const inventory = document.getElementById('inventory');
const toast = document.getElementById('toast');
const status = document.getElementById('gameStatus');
let x = 47, defeated = 0, blocking = false;

function flash(text){status.textContent=text;status.classList.remove('flash');void status.offsetWidth;status.classList.add('flash')}
function action(name){
  document.querySelectorAll('.action').forEach(b=>b.classList.toggle('active',b.dataset.action===name));
  if(name==='inventory') return;
  if(name==='talk'){toast.textContent='Villager: “The gate needs your courage, guardian!”';toast.classList.add('show');setTimeout(()=>toast.classList.remove('show'),2200);flash('Speak to the town')}
  if(name==='strike'){player.style.transform='translateX(28px) rotate(8deg)';setTimeout(()=>player.style.transform='',180);enemy.style.transform='translateX(12px)';setTimeout(()=>enemy.style.transform='',180);defeated=Math.min(3,defeated+1);updateQuest();flash('Strike!')}
  if(name==='jump'){player.style.transform='translateY(-75px)';setTimeout(()=>player.style.transform='',500)}
  if(name==='dash'){x=Math.min(72,x+7);player.style.left=x+'%';player.style.transform='skewX(-8deg)';setTimeout(()=>player.style.transform='',300)}
  if(name==='block'){blocking=!blocking;flash(blocking?'Guard raised':'Guard lowered')}
  if(name==='spin'){player.style.transform='rotate(360deg)';setTimeout(()=>player.style.transform='',520)}
}
function updateQuest(){document.getElementById('progressBar').style.width=(defeated/3*100)+'%';document.getElementById('questCount').textContent=defeated+' / 3 guards defeated';if(defeated===3)flash('Quest complete!')}
document.querySelectorAll('.action').forEach(b=>b.addEventListener('click',()=>action(b.dataset.action)));
document.getElementById('inventoryBtn').addEventListener('click',()=>inventory.classList.toggle('open'));
document.getElementById('playBtn').addEventListener('click',()=>{toast.textContent='The dragon circle approaches';toast.classList.add('show');setTimeout(()=>toast.classList.remove('show'),2400);flash('Defend Sultifex')});
const keys={t:'talk',j:'strike',k:'jump',l:'dash',h:'block',o:'spin'};
window.addEventListener('keydown',e=>{const key=e.key.toLowerCase();if(keys[key])action(keys[key]);if(e.key==='ArrowLeft'||e.key==='a'){x=Math.max(22,x-3);player.style.left=x+'%'}if(e.key==='ArrowRight'||e.key==='d'){x=Math.min(72,x+3);player.style.left=x+'%'}});
