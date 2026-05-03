const startBtn = document.getElementById('start-btn');
const noBtn = document.getElementById('no-btn');
const yesBtn = document.getElementById('yes-btn');
const envelope = document.getElementById('envelope');
const music = document.getElementById('music');

// 1. شاشة البداية
startBtn.onclick = () => {
    document.getElementById('start-overlay').style.display = 'none';
    document.getElementById('main-content').style.display = 'block';
    music.play().catch(() => {});
    initParticles();
    animate();
};

// 2. فتح الظرف (بشرط عدم لمس الأزرار)
envelope.onclick = function(e) {
    if (e.target.id === 'yes-btn' || e.target.id === 'no-btn') return;
    this.classList.toggle('open');
};

// 3. زرار الـ Yes (الحل القاطع)
yesBtn.onclick = function(e) {
    e.preventDefault();
    e.stopPropagation(); // يمنع الضغطة من الوصول للظرف
    alert('Yay! I knew you would say yes! ❤️');
};

// 4. زرار الـ No
noBtn.onmouseover = function(e) {
    e.stopPropagation();
    const x = Math.random() * (window.innerWidth - 250);
    const y = Math.random() * (window.innerHeight - 150);
    this.style.position = 'fixed';
    this.style.left = x + 'px';
    this.style.top = y + 'px';
};

// كود الزينة الخلفية
const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');
let particles = [];
function resize() { canvas.width = window.innerWidth; canvas.height = window.innerHeight; }
window.onresize = resize; resize();
function initParticles() { for(let i=0; i<40; i++) particles.push({x: Math.random()*canvas.width, y: Math.random()*canvas.height, s: Math.random()*3+2, v: Math.random()*1+0.5}); }
function animate() {
    ctx.clearRect(0,0,canvas.width,canvas.height);
    ctx.fillStyle = "rgba(255, 182, 193, 0.6)";
    particles.forEach(p => { p.y += p.v; if(p.y > canvas.height) p.y = -10; ctx.beginPath(); ctx.arc(p.x, p.y, p.s, 0, Math.PI*2); ctx.fill(); });
    requestAnimationFrame(animate);
}