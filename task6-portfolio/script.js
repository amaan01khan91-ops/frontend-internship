var roles=["Frontend Developer 💻","UI Enthusiast 🎨","Fast Learner 🧠","Problem Solver 🎯"],ri=0,ci=0,del=false,rl=document.getElementById("role");
(function t(){var w=roles[ri];ci+=del?-1:1;rl.textContent=w.slice(0,ci)+"|";var d=del?40:90;if(!del&&ci==w.length){del=true;d=1200}else if(del&&ci==0){del=false;ri=(ri+1)%roles.length}setTimeout(t,d)})();
document.getElementById("contactForm").addEventListener("submit",function(e){
  e.preventDefault();
  var n=document.getElementById("cname").value.trim(),m=document.getElementById("cemail").value.trim(),g=document.getElementById("cmsg").value.trim(),o=document.getElementById("formMsg");
  if(!n||!m||!g){o.textContent="⚠️ Please fill all fields.";o.style.color="#f87171";return}
  o.textContent="🎉 Thanks "+n+"! Your message was received.";o.style.color="#4ade80";this.reset();
});
