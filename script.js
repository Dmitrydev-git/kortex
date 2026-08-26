/**
 * KORTEX AI — Interactive Scripts
 * Scroll reveal, spotlight glow tracking, billing toggle, FAQ accordion, mobile nav
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Mobile Menu Toggle
  const mobileToggle = document.getElementById('mobileToggle');
  const navMenu = document.getElementById('navMenu');

  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      navMenu.classList.toggle('open');
    });

    // Close menu when clicking outside or clicking any nav link
    document.addEventListener('click', (e) => {
      if (!navMenu.contains(e.target) && !mobileToggle.contains(e.target)) {
        navMenu.classList.remove('open');
      }
    });

    navMenu.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('open');
      });
    });
  }

  // 2. Intersection Observer for Scroll Reveal Animations
  const revealElements = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          observer.unobserve(entry.target);
        }
      });
    }, {
      root: null,
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));
  } else {
    // Fallback for older browsers
    revealElements.forEach(el => el.classList.add('active'));
  }

  // 3. Mouse Spotlight Glow Effect on Cards (Linear / Raycast Style)
  const cards = document.querySelectorAll('.glass-card');
  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);
    });
  });

  // 4. Pricing Billing Period Toggle (Monthly / Yearly)
  const billingToggle = document.getElementById('billingToggle');
  const priceValues = document.querySelectorAll('.price-value');
  const pricePeriods = document.querySelectorAll('.price-period');

  if (billingToggle) {
    let isYearly = false;

    billingToggle.addEventListener('click', () => {
      isYearly = !isYearly;
      billingToggle.classList.toggle('active', isYearly);

      priceValues.forEach(price => {
        const targetValue = isYearly ? price.getAttribute('data-yearly') : price.getAttribute('data-monthly');
        if (targetValue) {
          price.style.opacity = '0';
          setTimeout(() => {
            price.textContent = targetValue;
            price.style.opacity = '1';
          }, 150);
        }
      });

      pricePeriods.forEach(period => {
        const targetPeriod = isYearly ? period.getAttribute('data-yearly') : period.getAttribute('data-monthly');
        if (targetPeriod) {
          period.textContent = targetPeriod;
        }
      });
    });
  }

  // 5. FAQ Accordion
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const questionBtn = item.querySelector('.faq-question');
    if (questionBtn) {
      questionBtn.addEventListener('click', () => {
        const isActive = item.classList.contains('active');

        // Close other opened items for clean single accordion
        faqItems.forEach(otherItem => {
          if (otherItem !== item) {
            otherItem.classList.remove('active');
            const otherBtn = otherItem.querySelector('.faq-question');
            if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
          }
        });

        // Toggle current item
        item.classList.toggle('active', !isActive);
        questionBtn.setAttribute('aria-expanded', String(!isActive));
      });
    }
  });

  // 6. Interactive Terminal Simulation in Mockup
  const terminalStream = document.querySelector('.terminal-body');
  if (terminalStream) {
    const logPool = [
      { tag: '<span class="t-green">✔ [14:02:22]</span>', text: 'GitHub webhook triggered: Commit pushed to <code>feature/ai-agent-v3</code>' },
      { tag: '<span class="t-orange">⚡ [14:02:23]</span>', text: 'Kortex Agent analyzing 4 files changed, generating test cases...' },
      { tag: '<span class="t-amber">→ [14:02:25]</span>', text: 'Created pull request summary & updated Linear issue #ENG-482' },
      { tag: '<span class="t-green">✔ [14:02:28]</span>', text: 'Automated CI/CD validation passed (142/142 tests)' }
    ];
    let poolIndex = 0;

    setInterval(() => {
      const newRow = document.createElement('div');
      newRow.className = 'terminal-row';
      newRow.style.opacity = '0';
      newRow.style.transform = 'translateY(4px)';
      newRow.style.transition = 'all 0.3s ease';

      const log = logPool[poolIndex % logPool.length];
      newRow.innerHTML = `${log.tag} ${log.text}`;

      if (terminalStream.children.length >= 4) {
        terminalStream.removeChild(terminalStream.firstElementChild);
      }
      terminalStream.appendChild(newRow);

      requestAnimationFrame(() => {
        newRow.style.opacity = '1';
        newRow.style.transform = 'translateY(0)';
      });

      poolIndex++;
    }, 4500);
  }
});

// Form Submission Handler
function handleFormSubmit() {
  const emailInput = document.getElementById('emailInput');
  const successMessage = document.getElementById('formSuccessMessage');

  if (emailInput && emailInput.value) {
    if (successMessage) {
      successMessage.style.display = 'block';
      emailInput.value = '';
      setTimeout(() => {
        successMessage.style.display = 'none';
      }, 6000);
    }
  }
}
