// Music play button (mobile friendly)
const music = document.getElementById('bgMusic');
const btn = document.getElementById('playMusic');
btn.addEventListener('click', ()=>{ music.play(); btn.style.display='none'; });

// Slide system
const slides = document.querySelectorAll('.slide');
let currentSlide = 0;
const slideTimings = [6000,14000,9000,12000];

function showSlide(index){
  slides.forEach((slide,i)=>{slide.classList.remove('active'); if(i===index) slide.classList.add('active');});
}

function nextSlide(){
  currentSlide++;
  if(currentSlide>=slides.length) return;
  showSlide(currentSlide);
  if(currentSlide<slides.length-1) setTimeout(nextSlide, slideTimings[currentSlide]);
}

showSlide(0);
setTimeout(nextSlide, slideTimings[0]);
