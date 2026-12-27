const boyfriendName = "My Favourite Person";
document.getElementById("boyfriendName").textContent = boyfriendName;

const nav = document.getElementById("nav");
function showPage(id){
  document.querySelectorAll(".page").forEach(p=>p.classList.toggle("active",p.id===id));
  document.querySelectorAll(".nav-link").forEach(b=>b.classList.toggle("active",b.dataset.page===id));
  nav.classList.remove("open");window.scrollTo({top:0,behavior:"smooth"});
}
document.querySelectorAll("[data-page]").forEach(el=>el.addEventListener("click",e=>{e.preventDefault();showPage(el.dataset.page)}));
document.querySelectorAll("[data-go]").forEach(el=>el.addEventListener("click",()=>showPage(el.dataset.go)));
document.getElementById("menuToggle").addEventListener("click",()=>nav.classList.toggle("open"));

const toast=msg=>{const t=document.getElementById("toast");t.textContent=msg;t.classList.add("show");clearTimeout(toast.timer);toast.timer=setTimeout(()=>t.classList.remove("show"),2300)};




document.querySelectorAll('input[type="file"][data-target]').forEach(input=>{
  input.addEventListener("change",()=>{
    const file=input.files&&input.files[0];if(!file)return;
    if(!file.type.startsWith("image/"))return toast("Please choose an image file.");
    const reader=new FileReader();reader.onload=e=>{document.getElementById(input.dataset.target).src=e.target.result;toast("Photo preview added ♡")};
    reader.readAsDataURL(file);
  });
});

function addHeart(){
 const h=document.createElement("span");h.className="heart";h.textContent=["♡","♥","✦"][Math.floor(Math.random()*3)];
 h.style.left=Math.random()*100+"%";h.style.fontSize=(12+Math.random()*18)+"px";h.style.animationDuration=(8+Math.random()*8)+"s";
 document.getElementById("hearts").appendChild(h);setTimeout(()=>h.remove(),17000);
}
setInterval(addHeart,1050);

document.getElementById("giftBtn").addEventListener("click",()=>{
 const msg=document.getElementById("giftMessage");const open=msg.hidden;msg.hidden=!open;
 document.getElementById("giftBtn").setAttribute("aria-expanded",String(open));
 document.querySelector(".gift-box b").textContent=open?"Your little gift is open ♡":"Tap to open your gift";
 if(open)toast("A little wish, just for you 💗");
});

const canvas=document.getElementById("fireworks"),ctx=canvas.getContext("2d");let particles=[];
function resize(){const d=Math.min(devicePixelRatio||1,2);canvas.width=innerWidth*d;canvas.height=innerHeight*d;ctx.setTransform(d,0,0,d,0,0)}
resize();addEventListener("resize",resize);
function burst(x,y){
 const colors=["#ffb5dc","#d8b8ff","#fff0a8","#ff8fc5","#b8a4ff"];
 for(let i=0;i<70;i++){const a=Math.PI*2*i/70,s=1+Math.random()*4;particles.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,life:85,max:85,c:colors[Math.floor(Math.random()*colors.length)]})}
}
function animate(){ctx.clearRect(0,0,innerWidth,innerHeight);particles=particles.filter(p=>p.life>0);particles.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.vy+=.025;p.life--;ctx.globalAlpha=p.life/p.max;ctx.fillStyle=p.c;ctx.beginPath();ctx.arc(p.x,p.y,2,0,Math.PI*2);ctx.fill()});ctx.globalAlpha=1;requestAnimationFrame(animate)}
animate();
document.getElementById("fireworksBtn").addEventListener("click",()=>{
 for(let i=0;i<7;i++)setTimeout(()=>burst(innerWidth*(.12+Math.random()*.76),innerHeight*(.12+Math.random()*.58)),i*230);
 toast("Happy New Year! May your wishes come true ✨");
});