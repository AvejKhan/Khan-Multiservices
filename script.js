/* ===================================================================
   Khan Multiservices — Interactive Script
   =================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- Mobile Menu Toggle ---------- */
  const menuToggle = document.getElementById('menu-toggle');
  const navLinks = document.getElementById('nav-links');

  menuToggle.addEventListener('click', () => {
    menuToggle.classList.toggle('open');
    navLinks.classList.toggle('open');
  });

  // Close menu when a link is clicked
  navLinks.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      menuToggle.classList.remove('open');
      navLinks.classList.remove('open');
    });
  });

  /* ---------- Navbar Scroll Effect ---------- */
  const navbar = document.getElementById('navbar');
  const backToTop = document.getElementById('back-to-top');

  const onScroll = () => {
    const scrollY = window.scrollY;
    navbar.classList.toggle('scrolled', scrollY > 60);
    backToTop.classList.toggle('visible', scrollY > 500);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Back to Top ---------- */
  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ---------- Active Nav Link on Scroll ---------- */
  const sections = document.querySelectorAll('section[id]');
  const allNavLinks = document.querySelectorAll('.nav-link');

  const highlightNav = () => {
    const scrollY = window.scrollY + 120;
    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');
      if (scrollY >= top && scrollY < top + height) {
        allNavLinks.forEach(l => l.classList.remove('active'));
        const activeLink = document.querySelector(`.nav-link[href="#${id}"]`);
        if (activeLink) activeLink.classList.add('active');
      }
    });
  };
  window.addEventListener('scroll', highlightNav, { passive: true });

  /* ---------- Animated Counters ---------- */
  const statNumbers = document.querySelectorAll('.stat-number');
  let countersAnimated = false;

  const animateCounters = () => {
    if (countersAnimated) return;
    const hero = document.getElementById('home');
    const rect = hero.getBoundingClientRect();
    if (rect.bottom < window.innerHeight + 200) return;

    countersAnimated = true;
    statNumbers.forEach(el => {
      const target = parseInt(el.dataset.target, 10);
      const duration = 2000;
      const startTime = performance.now();

      const update = (currentTime) => {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        // Ease-out quad
        const eased = 1 - (1 - progress) * (1 - progress);
        el.textContent = Math.floor(eased * target).toLocaleString();
        if (progress < 1) requestAnimationFrame(update);
      };
      requestAnimationFrame(update);
    });
  };

  // Trigger counter animation when hero stats come into view
  const statsObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !countersAnimated) {
        countersAnimated = true;
        statNumbers.forEach(el => {
          const target = parseInt(el.dataset.target, 10);
          const duration = 2000;
          const startTime = performance.now();
          const update = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - (1 - progress) * (1 - progress);
            el.textContent = Math.floor(eased * target).toLocaleString();
            if (progress < 1) requestAnimationFrame(update);
          };
          requestAnimationFrame(update);
        });
      }
    });
  }, { threshold: 0.3 });

  const heroStats = document.querySelector('.hero-stats');
  if (heroStats) statsObserver.observe(heroStats);

  /* ---------- Scroll Reveal ---------- */
  const revealTargets = document.querySelectorAll(
    '.service-card, .why-card, .testimonial-card, .about-feature, .contact-item'
  );
  revealTargets.forEach(el => el.classList.add('reveal'));

  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  revealTargets.forEach(el => revealObserver.observe(el));

  /* ---------- Staggered Reveal for Grids ---------- */
  const staggerContainers = document.querySelectorAll('.services-grid, .why-grid');
  staggerContainers.forEach(container => {
    const items = container.children;
    Array.from(items).forEach((item, i) => {
      item.style.transitionDelay = `${i * 0.08}s`;
    });
  });

  /* ---------- Testimonial Slider ---------- */
  const track = document.getElementById('testimonials-track');
  const prevBtn = document.getElementById('testimonial-prev');
  const nextBtn = document.getElementById('testimonial-next');
  let slideIndex = 0;

  const getSlideWidth = () => {
    const card = track.querySelector('.testimonial-card');
    if (!card) return 364;
    return card.offsetWidth + 24; // card width + gap
  };

  const getMaxIndex = () => {
    const cards = track.querySelectorAll('.testimonial-card');
    const visibleWidth = track.parentElement.offsetWidth;
    const totalWidth = cards.length * getSlideWidth();
    return Math.max(0, Math.ceil((totalWidth - visibleWidth) / getSlideWidth()));
  };

  const slideTestimonials = () => {
    track.style.transform = `translateX(-${slideIndex * getSlideWidth()}px)`;
  };

  nextBtn.addEventListener('click', () => {
    const maxIdx = getMaxIndex();
    slideIndex = slideIndex < maxIdx ? slideIndex + 1 : 0;
    slideTestimonials();
  });

  prevBtn.addEventListener('click', () => {
    const maxIdx = getMaxIndex();
    slideIndex = slideIndex > 0 ? slideIndex - 1 : maxIdx;
    slideTestimonials();
  });

  // Auto-slide every 4 seconds
  let autoSlide = setInterval(() => {
    const maxIdx = getMaxIndex();
    slideIndex = slideIndex < maxIdx ? slideIndex + 1 : 0;
    slideTestimonials();
  }, 4000);

  // Pause auto-slide on hover
  track.addEventListener('mouseenter', () => clearInterval(autoSlide));
  track.addEventListener('mouseleave', () => {
    autoSlide = setInterval(() => {
      const maxIdx = getMaxIndex();
      slideIndex = slideIndex < maxIdx ? slideIndex + 1 : 0;
      slideTestimonials();
    }, 4000);
  });

  /* ---------- Card Tilt Effect ---------- */
  const tiltCards = document.querySelectorAll('[data-tilt]');
  tiltCards.forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((y - centerY) / centerY) * -4;
      const rotateY = ((x - centerX) / centerX) * 4;
      card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });

  /* ---------- Contact Form ---------- */
  const form = document.getElementById('contact-form');
  const formSuccess = document.getElementById('form-success');

  form.addEventListener('submit', e => {
    e.preventDefault();

    // Basic validation
    const name = document.getElementById('form-name').value.trim();
    const phone = document.getElementById('form-phone').value.trim();
    const email = document.getElementById('form-email').value.trim();
    const service = document.getElementById('form-service').value;
    const message = document.getElementById('form-message').value.trim();

    if (!name || !phone || !email || !service || !message) {
      alert('Please fill in all fields.');
      return;
    }

    // Email validation
    const emailReg = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailReg.test(email)) {
      alert('Please enter a valid email address.');
      return;
    }

    // Simulate submission
    const submitBtn = document.getElementById('form-submit');
    submitBtn.disabled = true;
    submitBtn.querySelector('span').textContent = 'Sending…';

    setTimeout(() => {
      formSuccess.hidden = false;
      form.reset();
      submitBtn.disabled = false;
      submitBtn.querySelector('span').textContent = 'Send Message';

      setTimeout(() => { formSuccess.hidden = true; }, 5000);
    }, 1200);
  });

  /* ---------- Smooth Scroll for Anchor Links ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

});
