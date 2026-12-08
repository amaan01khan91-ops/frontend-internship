(function(){
var B=document.body,R=B.dataset.root||"",pg=B.dataset.page||"";
var L=[["Home","index.html"],["T1 Setup","task1-hello-world/"],["T2 Concepts","task2-core-concepts/"],["T3 Project","task3-todo-app/"],["T4 Tests","task3-todo-app/tests.html"],["T5 Deploy","task5-deployment/"],["T6 Portfolio","task6-portfolio/"]];
var n=document.createElement("nav");
n.innerHTML="<b>🚀 MOHAMMAD AMAAN</b><div class='l'>"+L.map(function(x){return "<a href='"+R+x[1]+"'"+(pg==x[0]?" class='on'":"")+">"+x[0]+"</a>"}).join("")+"</div>";
B.prepend(n);
var f=document.createElement("footer");
f.innerHTML="<h3>🌟 MOHAMMAD AMAAN</h3><p>Frontend Development Fresher Intern • Delhi 📍</p><div class='fl'>"+L.slice(1).map(function(x){return "<a href='"+R+x[1]+"'>"+x[0]+"</a>"}).join("")+"<a href='https://github.com/amaan01khan91-ops/frontend-internship' target='_blank'>🐙 GitHub</a></div><p style='color:#888;font-size:.85rem'>Made with 💻 HTML, CSS, JS &amp; Three.js • © 2026 Mohammad Amaan</p>";
B.appendChild(f);
var em=["🚀","💻","⭐","🎨","🔥","✨","🧠","🎯"];
em.forEach(function(e,i){var s=document.createElement("span");s.className="st";s.textContent=e;s.style.left=(8+i*12)%92+"%";s.style.top=(10+(i*29)%75)+"%";s.style.animationDelay=i*.6+"s";B.appendChild(s)});
var cv=document.createElement("canvas");cv.id="bg";B.prepend(cv);
var sc=document.createElement("script");
sc.src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js";
sc.onload=function(){try{
var r=new THREE.WebGLRenderer({canvas:cv,alpha:true,antialias:true}),s=new THREE.Scene(),c=new THREE.PerspectiveCamera(60,1,.1,100);c.position.z=14;
var pts=[];for(var i=0;i<900;i++)pts.push((Math.random()-.5)*40,(Math.random()-.5)*40,(Math.random()-.5)*40);
var g=new THREE.BufferGeometry();g.setAttribute("position",new THREE.Float32BufferAttribute(pts,3));
var P=new THREE.Points(g,new THREE.PointsMaterial({color:0x3b82f6,size:.07}));s.add(P);
var sh=[[new THREE.IcosahedronGeometry(2.2),0x2563eb,-6,2],[new THREE.TorusKnotGeometry(1.3,.4,80,12),0x38bdf8,7,-2],[new THREE.OctahedronGeometry(1.6),0x6366f1,0,-6]].map(function(a){var m=new THREE.Mesh(a[0],new THREE.MeshBasicMaterial({color:a[1],wireframe:true}));m.position.set(a[2],a[3],-2);s.add(m);return m});
var mx=0,my=0;addEventListener("mousemove",function(e){mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5});
function rs(){r.setSize(innerWidth,innerHeight);c.aspect=innerWidth/innerHeight;c.updateProjectionMatrix()}rs();addEventListener("resize",rs);
(function a(){requestAnimationFrame(a);sh.forEach(function(m,i){m.rotation.x+=.004*(i+1);m.rotation.y+=.006});P.rotation.y+=.0006;c.position.x+=(mx*4-c.position.x)*.03;c.position.y+=(-my*4-c.position.y)*.03;c.lookAt(0,0,0);r.render(s,c)})();
}catch(e){}};document.head.appendChild(sc);
setTimeout(function(){
document.querySelectorAll(".card").forEach(function(el){el.addEventListener("mousemove",function(e){var b=el.getBoundingClientRect(),x=(e.clientX-b.left)/b.width-.5,y=(e.clientY-b.top)/b.height-.5;el.style.transform="perspective(700px) rotateY("+x*14+"deg) rotateX("+-y*14+"deg) scale(1.03)"});el.addEventListener("mouseleave",function(){el.style.transform=""})});
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");var i=e.target.querySelector("i[data-w]");if(i)i.style.width=i.dataset.w+"%"}})},{threshold:.15});
document.querySelectorAll(".card,h2,.stat").forEach(function(el){el.classList.add("rv");io.observe(el)});
},100);
})();
