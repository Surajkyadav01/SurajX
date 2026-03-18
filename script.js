/* LIVE COUNTER */
let count = 1;
setInterval(() => {
  count++;
  document.getElementById("count").innerText = count;
}, 2000);

/* FADE ON SCROLL */
const faders = document.querySelectorAll('.fade');
window.addEventListener('scroll', () => {
  faders.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
      el.classList.add('show');
    }
  });
});

/* CLICK FLASH EFFECT */
document.querySelectorAll('.service-box').forEach(box => {
  box.addEventListener('click', () => {
    box.style.boxShadow = "0 0 40px #00ff99";
    setTimeout(() => {
      box.style.boxShadow = "0 0 25px #00ff99";
    }, 300);
  });
});

/* WHATSAPP FORM SEND */
document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();
  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  let message = document.getElementById("message").value;
  let text = `Hello,%0A%0AName: ${name}%0AEmail: ${email}%0AMessage: ${message}`;
  window.open(`https://wa.me/916393869405?text=${text}`, "_blank");
});