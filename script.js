const $=s=>document.querySelector(s), scenes=[...document.querySelectorAll('.scene')];
function go(n){scenes.forEach((s,i)=>s.classList.toggle('on',i===n));}
document.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>go(+b.dataset.go));
$('#replay').onclick=()=>{reset();go(0)};
const bgm=$('#bgm');
$('#mus').onclick=e=>{if(bgm.paused){bgm.play();e.target.textContent='❚❚'}else{bgm.pause();e.target.textContent='▶'}};
// pin lock — change CODE to your own secret code
const CODE='031209';let typed='';
const dots=$('#pdots'),keys=$('#keys');
dots.innerHTML=[...CODE].map(()=>'<i></i>').join('');
keys.innerHTML=[1,2,3,4,5,6,7,8,9,'×',0,'✓'].map(k=>`<button data-k="${k}"${k==='✓'?' class="ok"':''}>${k}</button>`).join('');
function paint(){[...dots.children].forEach((d,i)=>d.classList.toggle('f',i<typed.length))}
function press(k){
  if(k==='×')typed=typed.slice(0,-1);
  else if(k==='✓'){
    if(typed===CODE){$('#lock').classList.add('off');$('#bgm').play()}
    else{const p=$('#pad');p.classList.remove('shake');void p.offsetWidth;p.classList.add('shake');typed=''}
  }else if(typed.length<CODE.length)typed+=k;
  paint();
}
keys.onclick=e=>{const b=e.target.closest('button');if(b)press(b.dataset.k)};
addEventListener('keydown',e=>{if($('#lock').classList.contains('off'))return;
  if(/^\d$/.test(e.key))press(e.key);else if(e.key==='Backspace')press('×');else if(e.key==='Enter')press('✓')});

// photos (kept in memory only)
const photos=[];
$('#s1 input').onchange=e=>{const f=e.target.files[0];if(!f)return;const u=URL.createObjectURL(f);const ph=$('#s1 .ph');ph.style.backgroundImage=`url(${u})`;ph.textContent=''};

// matcha builder
const labels=['Add the Ice','Pour the Milk','Pour the Matcha','Add the Finishing Touch'];
const icons=['🧊','🥛','🍵','♡'];
let step=0;
$('#steps').innerHTML=icons.map(i=>`<div class="dot">${i}</div>`).join('');
function setLayer(id,y,h){const r=$(id);r.setAttribute('y',y);r.setAttribute('height',h);r.style.transition='all .8s';}
function render(){
  [...$('#steps').children].forEach((d,i)=>{d.className='dot'+(i<step?' done':'')+(i===step?' cur':'')});
  $('#pb').style.width=step*25+'%';$('#pt').textContent=step+'/4';
  $('#brew').textContent=labels[step]||'';
  $('#mk').classList.toggle('done',step===4);
  
  setLayer('#l-milk',step>=2?150:240,step>=2?90:0);
  setLayer('#l-mat',step>=3?96:240,step>=3?54:0);
  $('#ice').setAttribute('opacity',step>=1?1:0);
  $('#straw').setAttribute('opacity',step>=1?1:0);
  $('#top').setAttribute('opacity',step>=4?1:0);
}
$('#brew').onclick=()=>{if(step<4){step++;render()}};
$('#again').onclick=()=>{step=0;render()};
function reset(){step=0;render();idx=0;showMem();$('#letter').classList.remove('show');$('#openLetter').style.display=''}
render();

// memories
const caps=['A little sweetness','In full bloom','Golden hour','Made with love','Forever favorite'];
const imgs=Array(5).fill(null);let idx=0;
function showMem(){
  $('#cap').textContent=caps[idx];$('#cnt').textContent=`${idx+1} / 5`;
  const p=$('#pic');p.style.backgroundImage=imgs[idx]?`url(${imgs[idx]})`:'';p.firstChild.textContent=imgs[idx]?'':'Tap to add a photo';
  $('#pol').style.transform=`rotate(${idx%2?-2:2}deg)`;
}
$('#prev').onclick=()=>{idx=(idx+4)%5;showMem()};$('#next').onclick=()=>{idx=(idx+1)%5;showMem()};
$('#pic input').onchange=e=>{const f=e.target.files[0];if(!f)return;imgs[idx]=URL.createObjectURL(f);showMem()};
showMem();

// letter
$('#openLetter').onclick=e=>{e.currentTarget.style.display='none';$('#letter').classList.add('show');setTimeout(()=>$('#letter').scrollIntoView({behavior:'smooth',block:'center'}),100)};
// floating flowers
const fx=$('#fx'),fl=['🌸','🌻','🌺','🌼'];
for(let i=0;i<14;i++){const s=document.createElement('span');s.textContent=fl[i%fl.length];
  s.style.cssText=`left:${Math.random()*100}%;font-size:${14+Math.random()*14}px;animation-duration:${14+Math.random()*14}s;animation-delay:-${Math.random()*20}s;--dx:${(Math.random()-.5)*160}px`;fx.appendChild(s)}

// ===== FOTO =====
// Taruh foto di folder "foto" dengan nama: utama, 1, 2, 3, 4, 5
// Ekstensi bebas: jpg, jpeg, png, webp (HEIC dari iPhone TIDAK bisa dibaca browser)
const FOTO_UTAMA='foto/utama';
const FOTO_POLAROID=['foto/1','foto/2','foto/3','foto/4','foto/5'];
const EXT=['jpg','jpeg','png','webp','JPG','JPEG','PNG'];
function cek(base,ok,i=0){
  if(i>=EXT.length){console.warn('Foto tidak ketemu:',base);return}
  const im=new Image();
  im.onload=()=>ok(`${base}.${EXT[i]}`);
  im.onerror=()=>cek(base,ok,i+1);
  im.src=`${base}.${EXT[i]}`;
}
cek(FOTO_UTAMA,s=>{const ph=$('#s1 .ph');ph.style.backgroundImage=`url('${s}')`;ph.textContent=''});
FOTO_POLAROID.forEach((b,n)=>cek(b,src=>{imgs[n]=src;showMem()}));
