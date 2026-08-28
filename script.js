const menuButton = document.querySelector('.menu-button');
const navigation = document.querySelector('.navigation');

menuButton?.addEventListener('click', () => {
  const isOpen = navigation.classList.toggle('is-open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
});

navigation?.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
  navigation.classList.remove('is-open');
  menuButton?.setAttribute('aria-expanded', 'false');
}));

const revealItems = document.querySelectorAll('.reveal');
if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
  revealItems.forEach((item) => item.classList.add('visible'));
} else {
  const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  }), { threshold: 0.12 });
  revealItems.forEach((item) => observer.observe(item));
}

/* Contact Section Interactivity */

// 1. Live Local Time (IST - Asia/Kolkata)
function initISTClock() {
  const clockEl = document.getElementById('ist-clock');
  if (!clockEl) return;

  function updateClock() {
    try {
      const formatter = new Intl.DateTimeFormat('en-US', {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true,
      });
      clockEl.textContent = `${formatter.format(new Date())} IST`;
    } catch {
      const now = new Date();
      const istTime = new Date(now.getTime() + (now.getTimezoneOffset() + 330) * 60000);
      clockEl.textContent = `${istTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true })} IST`;
    }
  }

  updateClock();
  setInterval(updateClock, 1000);
}
initISTClock();

// 2. 1-Click Copy Email to Clipboard
const copyEmailBtn = document.getElementById('copy-email-btn');
if (copyEmailBtn) {
  copyEmailBtn.addEventListener('click', async (e) => {
    e.preventDefault();
    const emailToCopy = 'johnsonjohnym5@gmail.com';
    const textSpan = copyEmailBtn.querySelector('.copy-text');
    const originalText = textSpan ? textSpan.textContent : 'Copy email';

    const setCopied = () => {
      if (textSpan) textSpan.textContent = 'Copied!';
      copyEmailBtn.classList.add('copied');
      setTimeout(() => {
        if (textSpan) textSpan.textContent = originalText;
        copyEmailBtn.classList.remove('copied');
      }, 2200);
    };

    try {
      await navigator.clipboard.writeText(emailToCopy);
      setCopied();
    } catch {
      const ta = document.createElement('textarea');
      ta.value = emailToCopy;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      setCopied();
    }
  });
}

// 3. Inquiry Topic Selector Pills
const topicPills = document.querySelectorAll('.topic-pill');
const topicHiddenInput = document.getElementById('form-topic');
if (topicPills.length > 0) {
  topicPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      topicPills.forEach((p) => {
        p.classList.remove('is-active');
        p.setAttribute('aria-checked', 'false');
      });
      pill.classList.add('is-active');
      pill.setAttribute('aria-checked', 'true');
      if (topicHiddenInput) {
        topicHiddenInput.value = pill.getAttribute('data-topic') || '';
      }
    });
  });
}

// Helper: Build Email Content
function getFormEmailData() {
  const name = document.getElementById('form-name')?.value.trim() || '';
  const email = document.getElementById('form-email')?.value.trim() || '';
  const message = document.getElementById('form-message')?.value.trim() || '';
  const topic = topicHiddenInput?.value || 'General Enquiry';

  const subject = `[Portfolio] ${topic}${name ? ` - from ${name}` : ''}`;
  let body = `Hi Johnson,\n\n`;
  if (name) body += `Name: ${name}\n`;
  if (email) body += `Email: ${email}\n`;
  body += `Topic: ${topic}\n\n`;
  if (message) body += `Message:\n${message}\n\n`;
  body += `---\nSent via johnsonjohny portfolio`;

  const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=johnsonjohnym5@gmail.com&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  const mailtoUrl = `mailto:johnsonjohnym5@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  return { name, email, message, topic, subject, body, gmailUrl, mailtoUrl };
}

// 4. "Compose in Gmail" Button
const gmailComposeBtn = document.getElementById('btn-gmail-compose');
if (gmailComposeBtn) {
  gmailComposeBtn.addEventListener('click', () => {
    const data = getFormEmailData();
    window.open(data.gmailUrl, '_blank', 'noopener,noreferrer');
  });
}

// 5. Form Validation & Submission Handler
const contactForm = document.getElementById('contact-form');
if (contactForm) {
  const nameInput = document.getElementById('form-name');
  const emailInput = document.getElementById('form-email');
  const messageInput = document.getElementById('form-message');
  const nameError = document.getElementById('name-error');
  const emailError = document.getElementById('email-error');
  const messageError = document.getElementById('message-error');
  const submitBtn = document.getElementById('submit-btn');
  const formStatus = document.getElementById('form-status');
  const statusTitle = document.getElementById('status-title');
  const statusDesc = document.getElementById('status-desc');
  const resetBtn = document.getElementById('status-reset-btn');

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function clearErrors() {
    [nameInput, emailInput, messageInput].forEach((input) => {
      input?.classList.remove('has-error');
    });
    [nameError, emailError, messageError].forEach((err) => {
      if (err) err.style.display = 'none';
    });
  }

  [nameInput, emailInput, messageInput].forEach((input) => {
    input?.addEventListener('input', () => {
      input.classList.remove('has-error');
      const err = input.parentElement?.querySelector('.form-error');
      if (err) err.style.display = 'none';
    });
  });

  function showStatus(title, descHtml) {
    if (formStatus && statusTitle && statusDesc) {
      statusTitle.textContent = title;
      statusDesc.innerHTML = descHtml;
      formStatus.hidden = false;
      formStatus.style.display = 'flex';
      formStatus.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }

  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    clearErrors();

    let hasError = false;
    const name = nameInput ? nameInput.value.trim() : '';
    const email = emailInput ? emailInput.value.trim() : '';
    const message = messageInput ? messageInput.value.trim() : '';

    if (!name) {
      if (nameError) nameError.style.display = 'block';
      nameInput?.classList.add('has-error');
      hasError = true;
    }

    if (!email || !emailPattern.test(email)) {
      if (emailError) emailError.style.display = 'block';
      emailInput?.classList.add('has-error');
      hasError = true;
    }

    if (!message) {
      if (messageError) messageError.style.display = 'block';
      messageInput?.classList.add('has-error');
      hasError = true;
    }

    if (hasError) return;

    const data = getFormEmailData();

    // Update button state
    const btnText = submitBtn?.querySelector('.btn-text');
    const originalBtnText = btnText ? btnText.textContent : 'Send message';
    if (submitBtn) submitBtn.disabled = true;
    if (btnText) btnText.textContent = 'Sending...';

    // If browsing local file (file://), open Gmail web directly
    if (window.location.protocol === 'file:') {
      window.open(data.gmailUrl, '_blank', 'noopener,noreferrer');
      showStatus(
        'Draft prepared in Gmail!',
        `Your message has been opened in Gmail. If the tab didn't open, <a href="${data.gmailUrl}" target="_blank" rel="noopener">click here to open in Gmail</a> or <a href="${data.mailtoUrl}">send via default mail app</a>.`
      );
      if (submitBtn) submitBtn.disabled = false;
      if (btnText) btnText.textContent = originalBtnText;
      return;
    }

    // Attempt direct submission via FormSubmit AJAX (when hosted on web / localhost server)
    try {
      const response = await fetch('https://formsubmit.co/ajax/johnsonjohnym5@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: data.name,
          email: data.email,
          topic: data.topic,
          message: data.message,
          _subject: data.subject,
          _template: 'table',
        }),
      });

      const result = await response.json();
      if (result.success === 'true' || result.success === true) {
        showStatus(
          'Message sent successfully!',
          `Thank you, <strong>${data.name}</strong>! Your message was delivered directly to johnsonjohnym5@gmail.com. I'll get back to you shortly.`
        );
        contactForm.reset();
        topicPills.forEach((p, idx) => {
          if (idx === 0) {
            p.classList.add('is-active');
            p.setAttribute('aria-checked', 'true');
            if (topicHiddenInput) topicHiddenInput.value = p.getAttribute('data-topic') || '';
          } else {
            p.classList.remove('is-active');
            p.setAttribute('aria-checked', 'false');
          }
        });
      } else {
        throw new Error(result.message || 'Submission error');
      }
    } catch {
      // Graceful fallback to Gmail compose
      window.open(data.gmailUrl, '_blank', 'noopener,noreferrer');
      showStatus(
        'Draft prepared in Gmail!',
        `Your message was prepared in Gmail. You can also <a href="${data.gmailUrl}" target="_blank" rel="noopener">click here to open Gmail</a> or <a href="${data.mailtoUrl}">send via default mail app</a>.`
      );
    } finally {
      if (submitBtn) submitBtn.disabled = false;
      if (btnText) btnText.textContent = originalBtnText;
    }
  });

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      if (formStatus) {
        formStatus.hidden = true;
        formStatus.style.display = 'none';
      }
    });
  }
}

// 6. Project Category Filter
const projectFilterBtns = document.querySelectorAll('.proj-filter-btn');
const projectCards = document.querySelectorAll('.project-showcase [data-category]');

if (projectFilterBtns.length > 0 && projectCards.length > 0) {
  projectFilterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      projectFilterBtns.forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');

      const filter = btn.getAttribute('data-filter');
      projectCards.forEach((card) => {
        const cat = card.getAttribute('data-category');
        if (filter === 'all' || cat === filter) {
          card.style.display = '';
          card.classList.add('visible');
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

// 7. Certificate Category Filter
const certFilterBtns = document.querySelectorAll('.cert-filter-btn');
const certCards = document.querySelectorAll('.cert-card[data-cert-category]');

if (certFilterBtns.length > 0 && certCards.length > 0) {
  certFilterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      certFilterBtns.forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');

      const filter = btn.getAttribute('data-cert-filter');
      certCards.forEach((card) => {
        const cat = card.getAttribute('data-cert-category');
        if (filter === 'all' || cat === filter) {
          card.classList.remove('is-hidden');
          card.classList.add('visible');
        } else {
          card.classList.add('is-hidden');
        }
      });
    });
  });
}


