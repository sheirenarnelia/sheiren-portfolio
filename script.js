// Floating Navbar Active State on Scroll
const navItems = document.querySelectorAll('.nav-item');
const sections = ['home', 'about', 'portfolio', 'contact'].map((id) =>
  document.getElementById(id)
);

window.addEventListener('scroll', () => {
  const scrollY = window.scrollY + 200;
  let current = 'home';

  sections.forEach((sec) => {
    if (sec && scrollY >= sec.offsetTop) {
      current = sec.id;
    }
  });

  navItems.forEach((item) => {
    item.classList.toggle('active', item.getAttribute('data-section') === current);
  });
});

// Portfolio Tabs & Folder Clicks
const pTabs = document.querySelectorAll('.ptab');
const tabPanels = document.querySelectorAll('.tab-panel');
const folderCards = document.querySelectorAll('.folder-card');

function activateTab(tabName) {
  pTabs.forEach((t) => t.classList.toggle('active', t.getAttribute('data-tab') === tabName));
  tabPanels.forEach((p) => p.classList.toggle('active', p.id === `tab-${tabName}`));
}

pTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    activateTab(tab.getAttribute('data-tab'));
  });
});

folderCards.forEach((folder) => {
  folder.addEventListener('click', () => {
    const target = folder.getAttribute('data-tab-target');
    if (target) activateTab(target);
  });
});

// Interactive Guestbook
const gbForm = document.getElementById('guestbookForm');
const gbList = document.getElementById('gbList');

if (gbForm && gbList) {
  gbForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('gbName').value.trim();
    const msg = document.getElementById('gbMsg').value.trim();
    if (!name || !msg) return;

    const item = document.createElement('div');
    item.className = 'gb-item';
    item.innerHTML = `
      <div class="gb-avatar">${name.charAt(0).toUpperCase()}</div>
      <div class="gb-content">
        <div class="gb-meta"><strong>${name}</strong><span>Just now</span></div>
        <p>${msg}</p>
      </div>
    `;
    gbList.prepend(item);
    gbForm.reset();
  });
}

// Interactive 3D Parallax on Hero Stage (Text + Pop-out Photo)
const heroStage = document.getElementById('heroStage');
if (heroStage) {
  const layers = heroStage.querySelectorAll('[data-depth]');
  window.addEventListener('mousemove', (e) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 2;
    const y = (e.clientY / window.innerHeight - 0.5) * 2;
    layers.forEach((el) => {
      const depth = parseFloat(el.getAttribute('data-depth')) || 20;
      el.style.transform = `translate3d(${x * depth}px, ${y * depth}px, 0)`;
    });
  });
}

// Interactive Neural Network Particle Background in Hero
const starCanvas = document.getElementById('starCanvas');
if (starCanvas) {
  const ctx = starCanvas.getContext('2d');
  let w = (starCanvas.width = window.innerWidth);
  let h = (starCanvas.height = window.innerHeight);

  window.addEventListener('resize', () => {
    w = starCanvas.width = window.innerWidth;
    h = starCanvas.height = window.innerHeight;
  });

  const stars = Array.from({ length: 80 }, () => ({
    x: Math.random() * w,
    y: Math.random() * h * 0.8,
    r: Math.random() * 1.6 + 0.4,
    alpha: Math.random(),
    speed: Math.random() * 0.015 + 0.005,
  }));

  function drawStars() {
    ctx.clearRect(0, 0, w, h);
    stars.forEach((s) => {
      s.alpha += s.speed;
      if (s.alpha > 1 || s.alpha < 0.1) s.speed *= -1;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 255, 255, ${s.alpha})`;
      ctx.fill();
    });
    requestAnimationFrame(drawStars);
  }
  drawStars();
}
