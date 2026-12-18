(function(){
var rm=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
var nav=document.querySelector(".site-nav");
function sc(){nav.classList.toggle("scrolled",window.scrollY>10)}sc();window.addEventListener("scroll",sc,{passive:true});
var els=document.querySelectorAll(".reveal");
if("IntersectionObserver" in window&&!rm){var io=new IntersectionObserver(function(e){e.forEach(function(x){if(x.isIntersecting){x.target.classList.add("in");io.unobserve(x.target)}})},{threshold:.12});els.forEach(function(el){io.observe(el)})}else{els.forEach(function(el){el.classList.add("in")})}
var role=document.querySelector("[data-typed]");
if(role){var rs=role.dataset.typed.split("|"),ri=0,ci=0,del=false;
if(rm){role.textContent=rs[0]}else{(function t(){var w=rs[ri];ci+=del?-1:1;role.firstChild?role.firstChild.nodeValue=w.slice(0,ci):role.appendChild(document.createTextNode(w.slice(0,ci)));var d=del?35:70;if(!del&&ci===w.length){del=true;d=1600}else if(del&&ci===0){del=false;ri=(ri+1)%rs.length;d=350}setTimeout(t,d)})()}}
var term=document.querySelector("[data-lines]");
if(term){var L=term.dataset.lines.split("§"),body=term.querySelector(".term-body");
function esc(s){return s.replace(/&/g,"&amp;").replace(/</g,"&lt;")}
function line(s){var d=document.createElement("div");if(s.indexOf("$ ")===0){d.innerHTML='<span class="c">$ </span>';d.dataset.cmd=s.slice(2)}else{d.className="o";d.innerHTML=esc(s).replace(/(\d+\/tcp)/,'<span class="h">$1</span>')}return d}
if(rm){L.forEach(function(s){var d=line(s);if(d.dataset.cmd)d.appendChild(document.createTextNode(d.dataset.cmd));body.appendChild(d)})}
else{var i=0;(function nx(){if(i>=L.length)return;var s=L[i++],d=line(s);body.appendChild(d);if(d.dataset.cmd){var k=0,c=d.dataset.cmd,n=document.createTextNode("");d.appendChild(n);(function ty(){n.nodeValue=c.slice(0,++k);if(k<c.length)setTimeout(ty,38);else setTimeout(nx,350)})()}else setTimeout(nx,160)})()}}
var cv=document.getElementById("net");
if(cv&&!rm){var x=cv.getContext("2d"),W,H,P=[],m={x:-999,y:-999};
function rs2(){W=cv.width=cv.offsetWidth;H=cv.height=cv.offsetHeight;var n=Math.min(70,Math.floor(W*H/17000));P=[];for(var i=0;i<n;i++)P.push({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.4,vy:(Math.random()-.5)*.4})}
rs2();window.addEventListener("resize",rs2);
cv.parentNode.addEventListener("mouseleave",function(){m.x=m.y=-999});
cv.parentNode.addEventListener("mousemove",function(e){var r=cv.getBoundingClientRect();m.x=e.clientX-r.left;m.y=e.clientY-r.top});
(function f(){x.clearRect(0,0,W,H);P.forEach(function(p,i){p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>W)p.vx*=-1;if(p.y<0||p.y>H)p.vy*=-1;x.fillStyle="#2dd4bf";x.beginPath();x.arc(p.x,p.y,2,0,6.3);x.fill();for(var j=i+1;j<P.length;j++){var q=P[j],d=Math.hypot(p.x-q.x,p.y-q.y);if(d<130){x.strokeStyle="rgba(45,212,191,"+(1-d/130)*.35+")";x.beginPath();x.moveTo(p.x,p.y);x.lineTo(q.x,q.y);x.stroke()}}var dm=Math.hypot(p.x-m.x,p.y-m.y);if(dm<260){x.strokeStyle="rgba(245,165,36,"+(1-dm/260)*.9+")";x.lineWidth=1.3;x.beginPath();x.moveTo(p.x,p.y);x.lineTo(m.x,m.y);x.stroke();x.lineWidth=1}});requestAnimationFrame(f)})()}
var fb=document.querySelectorAll(".filters button");
fb.forEach(function(b){b.addEventListener("click",function(){fb.forEach(function(o){o.classList.remove("on");o.setAttribute("aria-pressed","false")});b.classList.add("on");b.setAttribute("aria-pressed","true");var f=b.dataset.filter;document.querySelectorAll(".p-item").forEach(function(c){c.classList.toggle("hide",f!=="all"&&c.dataset.cat!==f)})})});
})();
/* Curseur façon osu! : traînée lumineuse + anneau qui suit la souris */
(function(){
if(!window.matchMedia("(pointer: fine)").matches||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;
var c=document.createElement("canvas");c.setAttribute("aria-hidden","true");
c.style.cssText="position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:3000";
document.body.appendChild(c);
var x=c.getContext("2d"),W,H,D=Math.min(window.devicePixelRatio||1,2);
function rs(){W=window.innerWidth;H=window.innerHeight;c.width=W*D;c.height=H*D;x.setTransform(D,0,0,D,0,0)}
rs();window.addEventListener("resize",rs);
var T=[],mx=-100,my=-100,lx=null,ly=null,rx=-100,ry=-100,sc=1,tsc=1,LIFE=300;
document.addEventListener("mousemove",function(e){
mx=e.clientX;my=e.clientY;var now=performance.now();
if(lx!==null){var dx=mx-lx,dy=my-ly,d=Math.hypot(dx,dy),n=Math.floor(d/4);
for(var i=1;i<=n;i++)T.push({x:lx+dx*i/n,y:ly+dy*i/n,t:now})}
T.push({x:mx,y:my,t:now});lx=mx;ly=my;
var el=e.target.closest&&e.target.closest("a,button,.card-x,.chip,input");tsc=el?1.5:1;
});
document.addEventListener("mouseleave",function(){lx=null;mx=my=-100});
(function f(){
var now=performance.now();x.clearRect(0,0,W,H);x.globalCompositeOperation="lighter";
T=T.filter(function(p){return now-p.t<LIFE});
T.forEach(function(p){var k=1-(now-p.t)/LIFE,r=1+4.5*k,col="45,212,191";
var g=x.createRadialGradient(p.x,p.y,0,p.x,p.y,r);
g.addColorStop(0,"rgba("+col+","+(.4*k)+")");g.addColorStop(1,"rgba("+col+",0)");
x.fillStyle=g;x.beginPath();x.arc(p.x,p.y,r,0,6.2832);x.fill()});
x.globalCompositeOperation="source-over";
rx=mx;ry=my;sc+=(tsc-sc)*.2;
if(mx>-100){x.strokeStyle="rgba(45,212,191,.6)";x.lineWidth=1;x.beginPath();x.arc(rx,ry,8*sc,0,6.2832);x.stroke();
}
requestAnimationFrame(f)})();
})();
