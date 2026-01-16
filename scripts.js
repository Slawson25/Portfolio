const boxes = document.querySelectorAll('.box');
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('show');
  });
});
boxes.forEach(box => observer.observe(box));


const nameSpan = document.querySelector('.name');
const text = "Shawn Lawson";
let i = 0;
function type() {
  if (i < text.length) {
    nameSpan.textContent += text.charAt(i);
    i++;
    setTimeout(type, 100);
  }
}
nameSpan.textContent = ""; 
type();

document.querySelector(".btn-primary").addEventListener("click", () => {
  document.getElementById("contact-form").style.display = "block";
});




