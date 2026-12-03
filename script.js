const navToggle = document.getElementById('navToggle');
const navbar = document.getElementById('navbar');
const themeToggle = document.getElementById('themeToggle');
const pageLoader = document.getElementById('pageLoader');
const themeStorageKey = 'vivek-portfolio-theme';

navToggle.addEventListener('click', () => {
  const isOpen = navbar.classList.toggle('active');
  navToggle.setAttribute('aria-expanded', String(isOpen));
  navToggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
  navToggle.textContent = isOpen ? '×' : '☰';
});

let savedTheme = null;
try {
  savedTheme = localStorage.getItem(themeStorageKey);
} catch (error) {
  console.warn('Could not restore the saved theme:', error);
}
if (savedTheme === 'light') {
  document.body.classList.add('light-theme');
}
themeToggle.textContent = document.body.classList.contains('light-theme') ? '☀' : '☾';
themeToggle.setAttribute('aria-pressed', String(document.body.classList.contains('light-theme')));

themeToggle.addEventListener('click', () => {
  const isLightTheme = document.body.classList.toggle('light-theme');
  themeToggle.textContent = isLightTheme ? '☀' : '☾';
  themeToggle.setAttribute('aria-pressed', String(isLightTheme));
  try {
    localStorage.setItem(themeStorageKey, isLightTheme ? 'light' : 'dark');
  } catch (error) {
    console.warn('Could not save the selected theme:', error);
  }
});

window.addEventListener('load', () => {
  pageLoader.classList.add('loaded');
  setTimeout(() => {
    pageLoader.style.display = 'none';
  }, 600);
});

const revealElements = document.querySelectorAll('.reveal-left, .reveal-right, .reveal-up, .reveal-card');

const observerOptions = {
  threshold: 0.15,
};

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('reveal-visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, observerOptions);

revealElements.forEach((element) => revealObserver.observe(element));

const navLinks = document.querySelectorAll('.nav-link');
navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.forEach((navLink) => navLink.classList.remove('active'));
    link.classList.add('active');
    if (navbar.classList.contains('active')) {
      navbar.classList.remove('active');
      navToggle.setAttribute('aria-expanded', 'false');
      navToggle.setAttribute('aria-label', 'Open navigation');
      navToggle.textContent = '☰';
    }
  });
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && navbar.classList.contains('active')) {
    navbar.classList.remove('active');
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.setAttribute('aria-label', 'Open navigation');
    navToggle.textContent = '☰';
    navToggle.focus();
  }
});

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      navLinks.forEach((link) => {
        link.classList.toggle('active', link.hash === `#${entry.target.id}`);
      });
    }
  });
}, { rootMargin: '-25% 0px -65% 0px' });

navLinks.forEach((link) => {
  const section = document.querySelector(link.hash);
  if (section) {
    sectionObserver.observe(section);
  }
});

const feedbackForm = document.getElementById('feedbackForm');

if (feedbackForm) {
  const feedbackStatus = document.getElementById('feedbackStatus');
  const submitButton = feedbackForm.querySelector('button[type="submit"]');

  feedbackForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    const config = window.SUPABASE_CONFIG;
    if (
      !config ||
      !config.url.startsWith('https://') ||
      !config.anonKey ||
      config.url.includes('YOUR_PROJECT') ||
      config.anonKey.includes('YOUR_ANON_KEY')
    ) {
      feedbackStatus.dataset.state = 'error';
      feedbackStatus.textContent = 'Feedback storage is not configured yet. Please try again later.';
      return;
    }

    const formData = new FormData(feedbackForm);
    const feedback = {
      name: formData.get('name').trim(),
      email: formData.get('email').trim(),
      message: formData.get('message').trim(),
    };

    submitButton.disabled = true;
    feedbackStatus.dataset.state = '';
    feedbackStatus.textContent = 'Sending your feedback...';

    try {
      const response = await fetch(`${config.url.replace(/\/$/, '')}/rest/v1/feedback_messages`, {
        method: 'POST',
        headers: {
          apikey: config.anonKey,
          Authorization: `Bearer ${config.anonKey}`,
          'Content-Type': 'application/json',
          Prefer: 'return=minimal',
        },
        body: JSON.stringify(feedback),
      });

      if (!response.ok) {
        console.error('Feedback submission failed with status:', response.status);
        feedbackStatus.dataset.state = 'error';
        feedbackStatus.textContent = 'Your feedback could not be saved. Please try again later.';
        return;
      }

      feedbackForm.reset();
      feedbackStatus.dataset.state = 'success';
      feedbackStatus.textContent = 'Thank you! Your feedback has been saved.';
    } catch (error) {
      console.error('Feedback submission failed:', error);
      feedbackStatus.dataset.state = 'error';
      feedbackStatus.textContent = 'Could not connect to save your feedback. Please try again later.';
    } finally {
      submitButton.disabled = false;
    }
  });
}

