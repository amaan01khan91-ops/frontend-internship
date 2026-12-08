document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();
  var name = document.getElementById("cname").value.trim();
  var email = document.getElementById("cemail").value.trim();
  var msg = document.getElementById("cmsg").value.trim();
  var out = document.getElementById("formMsg");
  if (!name || !email || !msg) {
    out.textContent = "Please fill all fields.";
    out.style.color = "red";
    return;
  }
  out.textContent = "Thanks " + name + "! Your message was received.";
  out.style.color = "green";
  this.reset();
});
