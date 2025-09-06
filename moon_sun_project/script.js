// Extra 3D tilt effect
const scene = document.getElementById('scene');
let angle = 0;
setInterval(() => {
  angle = (angle + 0.05) % 360;
  scene.style.transform = `rotateX(20deg) rotateY(${angle/5}deg)`;
}, 40);