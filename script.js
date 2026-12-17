// Mobile navigation toggle
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
    });
  });
}

// Project category filtering
const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    filterButtons.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.getAttribute('data-filter');
    projectCards.forEach((card) => {
      const category = card.getAttribute('data-category');
      if (filter === 'all' || category === filter) {
        card.classList.remove('hidden');
      } else {
        card.classList.add('hidden');
      }
    });
  });
});

// 3D Tilt & Spotlight Glare on Cards
const tiltCards = document.querySelectorAll('[data-tilt]');

tiltCards.forEach((card) => {
  const glare = card.querySelector('.card-glare');

  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -8;
    const rotateY = ((x - centerX) / centerX) * 8;

    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;

    if (glare) {
      const percentX = (x / rect.width) * 100;
      const percentY = (y / rect.height) * 100;
      glare.style.background = `radial-gradient(circle at ${percentX}% ${percentY}%, rgba(56, 189, 248, 0.22), transparent 60%)`;
    }
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
  });
});

// Interactive 3D Neural Network / Particle Background
const canvas = document.getElementById('bg3d');
if (canvas) {
  const ctx = canvas.getContext('2d');
  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  const mouse = { x: width / 2, y: height / 2 };
  window.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  const particles = Array.from({ length: 65 }, () => ({
    x: (Math.random() - 0.5) * width,
    y: (Math.random() - 0.5) * height,
    z: Math.random() * 600 + 100,
    vx: (Math.random() - 0.5) * 0.4,
    vy: (Math.random() - 0.5) * 0.4,
    vz: (Math.random() - 0.5) * 0.6,
  }));

  function animate() {
    ctx.clearRect(0, 0, width, height);
    const fov = 450;
    const offsetX = (mouse.x - width / 2) * 0.04;
    const offsetY = (mouse.y - height / 2) * 0.04;

    const projected = particles.map((p) => {
      p.x += p.vx;
      p.y += p.vy;
      p.z += p.vz;

      if (p.z < 80 || p.z > 700) p.vz *= -1;
      if (p.x < -width / 2 || p.x > width / 2) p.vx *= -1;
      if (p.y < -height / 2 || p.y > height / 2) p.vy *= -1;

      const scale = fov / (fov + p.z);
      return {
        sx: width / 2 + (p.x - offsetX * (p.z / 200)) * scale,
        sy: height / 2 + (p.y - offsetY * (p.z / 200)) * scale,
        r: Math.max(1.2, 3.2 * scale),
        alpha: Math.min(0.85, scale * 1.1),
      };
    });

    for (let i = 0; i < projected.length; i++) {
      const a = projected[i];
      ctx.beginPath();
      ctx.arc(a.sx, a.sy, a.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(56, 189, 248, ${a.alpha})`;
      ctx.fill();

      for (let j = i + 1; j < projected.length; j++) {
        const b = projected[j];
        const dx = a.sx - b.sx;
        const dy = a.sy - b.sy;
        const dist = Math.hypot(dx, dy);
        if (dist < 130) {
          ctx.beginPath();
          ctx.moveTo(a.sx, a.sy);
          ctx.lineTo(b.sx, b.sy);
          ctx.strokeStyle = `rgba(129, 140, 248, ${(1 - dist / 130) * 0.22})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    }

    requestAnimationFrame(animate);
  }

  animate();
}
