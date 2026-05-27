// Cursor glow
const glow = document.getElementById('glow');
document.addEventListener('mousemove', e => {
  glow.style.left = e.clientX + 'px';
  glow.style.top  = e.clientY + 'px';
});

// Skill bars
const fills = document.querySelectorAll('.skill-fill');
const barObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      setTimeout(() => { el.style.width = el.dataset.w + '%'; }, 200);
      barObserver.unobserve(el);
    }
  });
}, { threshold: 0.3 });

fills.forEach(f => barObserver.observe(f));

// Language dots
document.querySelectorAll('.lang-dots').forEach(wrap => {
  const level = parseInt(wrap.dataset.level);
  const dots  = wrap.querySelectorAll('.lang-dot');
  dots.forEach((dot, i) => {
    setTimeout(() => {
      if (i < level) dot.classList.add('filled');
    }, 600 + i * 100);
  });
});

// Cards tilt
document.querySelectorAll('.card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width  - 0.5;
    const y = (e.clientY - rect.top)  / rect.height - 0.5;
    card.style.transform = `translateY(-4px) rotateX(${-y * 4}deg) rotateY(${x * 4}deg)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});