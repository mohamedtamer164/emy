const $=s=>document.querySelector(s);
const stars=$('#stars');for(let i=0;i<75;i++){const s=document.createElement('i');s.style.left=Math.random()*100+'%';s.style.top=Math.random()*100+'%';s.style.animationDelay=Math.random()*3+'s';stars.appendChild(s)}
$('#enterBtn').addEventListener('click',()=>$('#story').scrollIntoView({behavior:'smooth'}));
const audio=$('#music'),soundBtn=$('#soundBtn');let playing=false;
soundBtn.addEventListener('click',async()=>{if(!playing){try{await audio.play();playing=true;soundBtn.innerHTML='♫ <span>Sound on</span>'}catch(e){soundBtn.innerHTML='♫ <span>Add music file</span>'}}else{audio.pause();playing=false;soundBtn.innerHTML='♫ <span>Sound off</span>'}});
function sparkle(){const box=$('#confetti');box.innerHTML='';for(let i=0;i<90;i++){const p=document.createElement('i');p.style.left=Math.random()*100+'%';p.style.animationDelay=Math.random()*1.8+'s';p.style.animationDuration=(3+Math.random()*2)+'s';p.style.transform=`rotate(${Math.random()*360}deg)`;box.appendChild(p)} }
$('#wishBtn').addEventListener('click',()=>{sparkle();$('#wishBtn').textContent='Your wish is on its way ✨';});
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('seen');observer.unobserve(e.target)}}),{threshold:.12});document.querySelectorAll('.person-card,.quote-section blockquote,.gallery-grid,.finale h2').forEach(el=>observer.observe(el));

const giftScene=document.querySelector('.together-scene');
if(giftScene){
 const giftObserver=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
   if(entry.isIntersecting){giftScene.classList.add('active-scene');giftObserver.disconnect();}
  });
 },{threshold:.28});
 giftObserver.observe(giftScene);
}
