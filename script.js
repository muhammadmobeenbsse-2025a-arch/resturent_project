window.addEventListener('load', () => {
  const loader = document.getElementById('loader');
  
  setTimeout(() => {
    loader.classList.add('hidden');
    
    document.querySelectorAll('.hero .reveal').forEach((el, i) => {
      setTimeout(() => el.classList.add('visible'), i * 150);
    });
  }, 2000);
});

const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
  
  backTop.classList.toggle('visible', window.scrollY > 400);
}, { passive: true });

const hamburger   = document.getElementById('hamburger');
const mobileMenu  = document.getElementById('mobileMenu');
const mobileClose = document.getElementById('mobileClose');
const mobLinks    = document.querySelectorAll('.mob-link');

function openMenu()  { mobileMenu.classList.add('open');  document.body.style.overflow = 'hidden'; }
function closeMenu() { mobileMenu.classList.remove('open'); document.body.style.overflow = ''; }

hamburger.addEventListener('click', openMenu);
mobileClose.addEventListener('click', closeMenu);
mobLinks.forEach(link => link.addEventListener('click', closeMenu));

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target); 
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.reveal').forEach(el => {
  if (!el.closest('.hero')) revealObserver.observe(el);
});

const sectionRevealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      
      entry.target.querySelectorAll(
        '.story-content, .story-image-wrap, .menu-header, .menu-card, ' +
        '.exp-content, .gallery-header, .reviews-header, .contact-info, ' +
        '.contact-form-wrap, .stat-item'
      ).forEach((child, i) => {
        child.style.transition = `opacity 0.6s ease ${i * 0.1}s, transform 0.6s ease ${i * 0.1}s`;
        child.style.opacity = '0';
        child.style.transform = 'translateY(20px)';
        setTimeout(() => {
          child.style.opacity = '1';
          child.style.transform = 'translateY(0)';
        }, 100 + i * 100);
      });
      sectionRevealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('section').forEach(sec => sectionRevealObserver.observe(sec));

function animateCounter(el) {
  const target = parseInt(el.dataset.target, 10);
  const duration = 2000; 
  const step = Math.ceil(target / (duration / 16)); 
  let current = 0;

  const timer = setInterval(() => {
    current = Math.min(current + step, target);
    el.textContent = current.toLocaleString();
    if (current >= target) clearInterval(timer);
  }, 16);
}

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCounter(entry.target);
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('.counter').forEach(el => counterObserver.observe(el));

const tabBtns  = document.querySelectorAll('.tab-btn');
const menuGrids = document.querySelectorAll('.menu-grid');

tabBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    const target = btn.dataset.tab;

    tabBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    menuGrids.forEach(grid => {
      grid.classList.remove('active');
      if (grid.id === `tab-${target}`) grid.classList.add('active');
    });
  });
});

const sections = document.querySelectorAll('section[id]');
const navLinksAll = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    if (window.scrollY >= section.offsetTop - 120) {
      current = section.getAttribute('id');
    }
  });
  navLinksAll.forEach(link => {
    link.style.color = link.getAttribute('href') === `#${current}` ? 'var(--gold)' : '';
  });
}, { passive: true });

const contactForm   = document.getElementById('contactForm');
const formSuccess   = document.getElementById('formSuccess');

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const name  = document.getElementById('fname').value.trim();
  const msg   = document.getElementById('fmsg').value.trim();
  if (!name || !msg) return;

  const submitBtn = contactForm.querySelector('button[type="submit"]');
  submitBtn.textContent = 'Sending...';
  submitBtn.disabled = true;

  setTimeout(() => {
    submitBtn.textContent = 'Send Message 🔥';
    submitBtn.disabled = false;
    formSuccess.classList.add('visible');
    contactForm.reset();
    setTimeout(() => formSuccess.classList.remove('visible'), 5000);
  }, 1200);
});

const backTop = document.getElementById('backTop');
backTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

function createSmoke() {
  const container = document.getElementById('heroSmoke');
  if (!container) return;

  function spawnParticle() {
    const particle = document.createElement('div');
    const size = Math.random() * 80 + 40; 
    const startX = Math.random() * 100; 
    const duration = Math.random() * 4 + 4; 
    const delay = Math.random() * 2; 
    const opacity = Math.random() * 0.12 + 0.04; 

    Object.assign(particle.style, {
      position: 'absolute',
      bottom: '0',
      left: `${startX}%`,
      width: `${size}px`,
      height: `${size}px`,
      borderRadius: '50%',
      background: 'radial-gradient(circle, rgba(200,100,20,0.6) 0%, transparent 70%)',
      opacity: opacity,
      pointerEvents: 'none',
      animation: `smokeRise ${duration}s ease-out ${delay}s forwards`,
    });

    container.appendChild(particle);
    setTimeout(() => particle.remove(), (duration + delay) * 1000);
  }

  const style = document.createElement('style');
  style.textContent = `
    @keyframes smokeRise {
      0%   { transform: translateY(0) scale(0.4); opacity: 0; }
      20%  { opacity: 1; }
      100% { transform: translateY(-${Math.random() * 200 + 200}px) scale(2.5); opacity: 0; }
    }
  `;
  document.head.appendChild(style);

  setInterval(spawnParticle, 600);
}

createSmoke();

document.querySelectorAll('.gallery-item').forEach(item => {
  item.addEventListener('click', () => {
    
    item.style.transform = 'scale(0.97)';
    setTimeout(() => { item.style.transform = ''; }, 200);
  });
});

const reserveModal      = document.getElementById('reserveModal');
const openReserveBtn    = document.getElementById('openReserveModal');
const closeReserveBtn   = document.getElementById('closeReserveModal');
const reserveForm       = document.getElementById('reserveForm');
const reserveSuccess    = document.getElementById('reserveSuccess');
const reserveBtnText    = document.getElementById('reserveBtnText');
const closeAfterSuccess = document.getElementById('closeAfterSuccess');

let guestCount = 2;
const guestDisplay = document.getElementById('guestCount');
const guestInput   = document.getElementById('rGuests');

document.getElementById('guestMinus').addEventListener('click', () => {
  if (guestCount > 1) {
    guestCount--;
    guestDisplay.textContent = guestCount;
    guestInput.value = guestCount;
  }
});
document.getElementById('guestPlus').addEventListener('click', () => {
  if (guestCount < 30) {
    guestCount++;
    guestDisplay.textContent = guestCount;
    guestInput.value = guestCount;
  }
});

const dateInput = document.getElementById('rDate');
const today = new Date().toISOString().split('T')[0];
dateInput.setAttribute('min', today);

function openModal() {
  reserveModal.classList.add('open');
  document.body.style.overflow = 'hidden';
  
  reserveForm.style.display = 'block';
  reserveSuccess.classList.remove('visible');
  reserveForm.reset();
  guestCount = 2;
  guestDisplay.textContent = 2;
  guestInput.value = 2;
  clearAllErrors();
}

function closeModal() {
  reserveModal.classList.remove('open');
  document.body.style.overflow = '';
}

openReserveBtn.addEventListener('click', openModal);
closeReserveBtn.addEventListener('click', closeModal);
closeAfterSuccess.addEventListener('click', closeModal);

reserveModal.addEventListener('click', (e) => {
  if (e.target === reserveModal) closeModal();
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && reserveModal.classList.contains('open')) closeModal();
});

function showError(fieldId, errorId) {
  document.getElementById(fieldId).closest('.reserve-group').classList.add('has-error');
}
function clearError(fieldId) {
  document.getElementById(fieldId).closest('.reserve-group').classList.remove('has-error');
}
function clearAllErrors() {
  document.querySelectorAll('.reserve-group.has-error')
    .forEach(g => g.classList.remove('has-error'));
}

['rName','rPhone','rDate','rTime'].forEach(id => {
  const el = document.getElementById(id);
  el.addEventListener('input', () => clearError(id));
  el.addEventListener('change', () => clearError(id));
});

reserveForm.addEventListener('submit', (e) => {
  e.preventDefault();
  clearAllErrors();

  const name  = document.getElementById('rName').value.trim();
  const phone = document.getElementById('rPhone').value.trim();
  const date  = document.getElementById('rDate').value;
  const time  = document.getElementById('rTime').value;

  let valid = true;

  if (!name)  { showError('rName',  'err-rName');  valid = false; }
  if (!phone || phone.length < 7) { showError('rPhone', 'err-rPhone'); valid = false; }
  if (!date)  { showError('rDate',  'err-rDate');  valid = false; }
  if (!time)  { showError('rTime',  'err-rTime');  valid = false; }

  if (!valid) return;

  const submitBtn = reserveForm.querySelector('.btn-reserve-submit');
  reserveBtnText.textContent = 'Confirming...';
  submitBtn.disabled = true;

  setTimeout(() => {
    submitBtn.disabled = false;
    reserveBtnText.textContent = 'Confirm Reservation 🔥';

    document.getElementById('confirmPhone').textContent = phone;

    const section  = document.getElementById('rSection').value || 'No preference';
    const note     = document.getElementById('rNote').value.trim() || 'None';
    const guests   = guestInput.value;

    const dateObj  = new Date(date + 'T00:00:00');
    const niceDate = dateObj.toLocaleDateString('en-PK', { weekday:'long', year:'numeric', month:'long', day:'numeric' });

    document.getElementById('successDetails').innerHTML = `
      <strong style="color:var(--gold)">📋 Booking Summary</strong><br>
      👤 <strong>Name:</strong> ${name}<br>
      📅 <strong>Date:</strong> ${niceDate}<br>
      🕐 <strong>Time:</strong> ${time}<br>
      👥 <strong>Guests:</strong> ${guests}<br>
      💺 <strong>Seating:</strong> ${section}<br>
      📝 <strong>Note:</strong> ${note}
    `;

    reserveForm.style.display = 'none';
    reserveSuccess.classList.add('visible');
  }, 1400);
});