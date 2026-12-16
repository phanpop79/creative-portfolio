/**
 * Creative Multi-Disciplinary Portfolio - Interactive Engine
 * Photography | Graphic Design | UI/UX Design | WordPress & Web
 */

document.addEventListener('DOMContentLoaded', () => {
  initThemeToggle();
  initCurrencySwitcher();
  initTypewriter();
  initPortfolioFiltering();
  initModalsAndLightbox();
  initCostEstimator();
  initContactForm();
  initSmoothScroll();
});

// 1. Dark / Light Theme Toggle with LocalStorage
function initThemeToggle() {
  const toggleBtn = document.getElementById('themeToggle');
  if (!toggleBtn) return;

  const savedTheme = localStorage.getItem('portfolio-theme') || 'dark';
  document.documentElement.setAttribute('data-theme', savedTheme);
  updateThemeIcon(savedTheme);

  toggleBtn.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('portfolio-theme', newTheme);
    updateThemeIcon(newTheme);
  });
}

function updateThemeIcon(theme) {
  const toggleBtn = document.getElementById('themeToggle');
  if (!toggleBtn) return;
  toggleBtn.innerHTML = theme === 'light' ? '<i class="fas fa-moon"></i>' : '<i class="fas fa-sun"></i>';
}

// 2. Typewriter Effect for Multi-Disciplinary Titles
function initTypewriter() {
  const target = document.getElementById('typewriterText');
  if (!target) return;

  const words = [
    'Graphic Designer',
    'Web Designer',
    'Photographer',
    'UI/UX Designer',
    'Software Engineer'
  ];

  let wordIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typeSpeed = 100;

  function type() {
    const currentWord = words[wordIndex];

    if (isDeleting) {
      target.textContent = currentWord.substring(0, charIndex - 1);
      charIndex--;
      typeSpeed = 50;
    } else {
      target.textContent = currentWord.substring(0, charIndex + 1);
      charIndex++;
      typeSpeed = 110;
    }

    if (!isDeleting && charIndex === currentWord.length) {
      typeSpeed = 2000; // Pause at end
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      wordIndex = (wordIndex + 1) % words.length;
      typeSpeed = 400; // Pause before typing new word
    }

    setTimeout(type, typeSpeed);
  }

  type();
}

// 3. Project Datasets for Modal Case Studies & Lightbox
const projectsData = {
  // Photography (Sackeys Lens - Canon 6D)
  'photo-1': {
    type: 'photo',
    title: 'Royal Blue Allure – Evening Elegance (Sackeys Lens)',
    category: 'High-Fashion Portraiture',
    image: 'assets/images/photography/royal-blue-portrait.jpg',
    exif: { camera: 'Canon 6D', lens: 'Canon 70-200mm f/2.8 (Full-Frame)', aperture: 'f/2.8', shutter: '1/160s', iso: 'Full-Frame Format' },
    desc: 'Shot on a Canon 6D with a Canon lens 70-200mm/Full-Frame Format with an Aperture of f/2.8. Close-up evening portrait highlighting intricate corset beadwork, sculptural feather fascinator, and smooth background bokeh.'
  },
  'photo-2': {
    type: 'photo',
    title: 'Sapphire Silhouette – Full Mermaid Flare (Sackeys Lens)',
    category: 'Couture & Cultural Fashion',
    image: 'assets/images/photography/sapphire-majesty-full.jpg',
    exif: { camera: 'Canon 6D', lens: 'Canon 70-200mm f/2.8 (Full-Frame)', aperture: 'f/2.8', shutter: '1/160s', iso: 'Full-Frame Format' },
    desc: 'Shot on a Canon 6D with a Canon lens 70-200mm/Full-Frame Format with an Aperture of f/2.8. Full-length silhouette portrait highlighting the contoured mermaid gown with traditional African wax-print motif and telephoto compression.'
  },
  'photo-3': {
    type: 'photo',
    title: 'Harmonious Celebration – Event Group Portrait (Sackeys Lens)',
    category: 'Celebration & Group Editorial',
    image: 'assets/images/photography/celebration-group-portrait.jpg',
    exif: { camera: 'Canon 6D', lens: 'Canon 70-200mm f/2.8 (Full-Frame)', aperture: 'f/2.8', shutter: '1/125s', iso: 'Full-Frame Format' },
    desc: 'Shot on a Canon 6D with a Canon lens 70-200mm/Full-Frame Format with an Aperture of f/2.8. Coordinated celebration group editorial displaying royal blue beaded couture alongside rich maroon traditional Ghanaian attire.'
  },
  'photo-4': {
    type: 'photo',
    title: 'Earth & Sky – Studio Portrait Editorial (Sackeys Lens)',
    category: 'Studio Fashion & Minimalist Editorial',
    image: 'assets/images/photography/studio-blue-editorial.jpg',
    exif: { camera: 'Sackeys Lens Studio', lens: 'Full-Frame Studio Portrait', aperture: 'Soft Key Light', shutter: 'Window Shadow Gobo', iso: 'Editorial Color Grade' },
    desc: 'Minimalist studio portrait captured by Sackeys Lens. Contrasts warm taupe and rust-brown wide-leg tailoring against a seamless sky-blue cyclorama textured with soft window-pane shadow gobos and poised low-seated composition.'
  },

  // Graphic Design
  'graphic-1': {
    type: 'case-study',
    title: "FERDiBEL'S Fragrance & Luxury Closet - Promotional Retail Flyer",
    category: 'Commercial Brand & Social Media Flyer Design',
    image: 'assets/images/graphic/ferdibels-luxury-closet-flyer.jpg',
    client: "FERDiBEL'S Fragrance & Luxury Closet (Takoradi)",
    duration: '3 Days',
    tools: ['Adobe Photoshop', 'Typography', 'Photo Manipulation', 'Social Media Design'],
    brief: "FERDiBEL'S needed an eye-catching, high-converting promotional flyer to showcase both their luxury clothing line and customized accessories & fragrances for shoppers in Takoradi and across Ghana.",
    solution: 'Crafted a bold magenta-and-pink visual composition featuring a refined serif wordmark, dual ribbon-headed catalog cards ("What We Sell" & "Customized Accessories"), clean model and product cutout collages (perfumes, watches, and jewelry), plus a prominent Takoradi contact & nationwide delivery bar.',
    results: 'Gave the boutique a cohesive, share-ready social media and WhatsApp catalog flyer that highlights every product line at a glance.'
  },
  'graphic-2': {
    type: 'case-study',
    title: 'Mr & Mrs Darku - Naming Ceremony Invitation Flyer',
    category: 'Event Invitation & Celebratory Print Design',
    image: 'assets/images/graphic/darku-naming-ceremony-flyer.jpg',
    client: 'Mr & Mrs Darku',
    duration: '2 Days',
    tools: ['Adobe Photoshop', 'Editorial Typography', 'Floral Composition'],
    brief: 'Design a warm, memorable digital and print invitation flyer for the Darku family’s baby naming ceremony at Dunwell Methodist Church.',
    solution: 'Paired a central deep-magenta pill frame and circular baby portrait with soft blush floral elements, high-contrast display serif lettering for "Naming Ceremony", and crisp hierarchy for the Sunday 5th June, 2026 @ 8AM schedule.',
    results: 'Delivered an elegant, print- and WhatsApp-ready keepsake invite warmly received by family and church guests.'
  },
  'graphic-3': {
    type: 'case-study',
    title: 'El-Citadel Ministries - "Grace: Month of August" Theme Banner',
    category: 'Church Media & Monthly Theme Graphic',
    image: 'assets/images/graphic/el-citadel-grace-august-banner.jpg',
    client: 'El-Citadel Ministries',
    duration: '2 Days',
    tools: ['Adobe Photoshop', 'Color Grading', 'Display Typography'],
    brief: 'Create an atmospheric monthly theme banner for El-Citadel Ministries announcing August as the Month of Grace across church projection screens and social channels.',
    solution: 'Blended a radiant golden sunburst rising behind a textured mountain silhouette with deep burnt-orange vignette lighting, anchoring the composition with bold geometric "Grace" lettering and a high-contrast "MONTH OF AUGUST" ribbon.',
    results: 'Provided a unified, impactful visual centerpiece used across Sunday sanctuary displays, livestreams, and weekly social announcements.'
  },

  // UI/UX Design
  'uiux-1': {
    type: 'case-study',
    title: 'CHICKENMAN PIZZAMAN - Mobile App Ordering & Delivery Design',
    category: 'Mobile Food Delivery & Quick-Service UI/UX',
    image: 'assets/images/uiux/chickenman-pizzaman-app.png',
    client: 'CHICKENMAN PIZZAMAN',
    duration: '4 Weeks',
    tools: ['Figma', 'Mobile UI/UX', 'Wireframing', 'Prototyping', 'Design System'],
    brief: 'A mobile app design for CHICKENMAN PIZZAMAN. The brand needed an appetizing, seamless mobile food ordering and delivery experience for customers in Ghana to easily browse menus, discover promo combo deals (such as the Jollof Chicken GHS 120 deal), and order with zero friction.',
    solution: 'Engineered a clean visual hierarchy highlighting promotional campaigns, dedicated quick-switch brand tabs (Pizzaman, Chickenman, Packages), Breezy Hot Picks carousel cards with quick-add functionality, real-time pricing, and a streamlined 4-tab bottom navigation (Home, Search, Favorite, Profile).',
    results: 'Streamlined meal discovery and cart checkout, delivered a vibrant modern aesthetic consistent with the brand, and optimized the interface for high mobile conversion.'
  },
  'uiux-2': {
    type: 'case-study',
    title: 'Construction Company - Mobile App Clocking System',
    category: 'Enterprise Mobile App & Field Workforce UI/UX',
    image: 'assets/images/uiux/construction-clocking-system.png',
    client: 'Construction & Civil Engineering Firm',
    duration: '5 Weeks',
    tools: ['Figma', 'Mobile UI/UX', 'Component Design', 'Offline-First UX', 'Dark Mode'],
    brief: 'A mobile app clocking system for a construction company. Field engineers and job site crews required an effortless, distraction-free shift clocking app capable of logging attendance accurately under outdoor conditions and variable internet connectivity.',
    solution: 'Designed an ergonomic dark-themed mobile interface with high-contrast clock displays, quick-select modal options for clocking in/out reasons (Closed, Work related, For personal purpose), custom reason logging, and clear offline sync indicators ("2 records pending sync").',
    results: 'Eliminated attendance tracking discrepancies across job sites, guaranteed offline data integrity for field crews, and reduced clocking friction to under 3 seconds.'
  },

  // WordPress & Web Development
  'wp-1': {
    type: 'case-study',
    title: 'Osu Skyline Residences - Custom WordPress Real Estate CMS',
    category: 'WordPress CMS & Custom Property Portal',
    image: 'assets/images/wordpress/osu-skyline-wordpress.jpg',
    client: 'Osu Skyline Residences (Accra)',
    duration: '3 Weeks',
    tools: ['WordPress', 'Elementor Pro', 'Advanced Custom Fields (ACF)', 'Custom CSS/PHP'],
    brief: 'Design and build a refined dark-editorial WordPress real estate website showcasing luxury residential architecture across Accra neighborhoods (East Legon, Cantonments, Airport Residential) with client-editable property listings.',
    solution: 'Built a custom WordPress theme powered by ACF custom post types for residences, an interactive neighborhood & budget filter bar, GH₵ price formatting, and high-resolution architectural galleries optimized for fast loading.',
    results: 'Empowered the sales team to publish and update luxury listings in minutes without developer help, elevating brand credibility and qualified buyer inquiries.'
  },
  'wp-2': {
    type: 'case-study',
    title: 'Akan Botanics - WooCommerce Skincare Storefront',
    category: 'WooCommerce & E-Commerce Web Design',
    image: 'assets/images/wordpress/akan-botanics-woocommerce.jpg',
    client: 'Akan Botanics Skincare',
    duration: '4 Weeks',
    tools: ['WordPress', 'WooCommerce', 'Gutenberg Blocks', 'Paystack / Mobile Money'],
    brief: 'Create an inviting, editorial WooCommerce storefront for a West African raw shea and botanical skincare brand that feels seamless on both desktop and mobile devices.',
    solution: 'Crafted a warm cream-and-emerald WordPress storefront featuring a clean collection hero, bestseller product grid with star ratings and one-click Add to Cart, plus responsive mobile cart drawer and local payment gateway integration.',
    results: 'Delivered an effortless mobile-first shopping journey that boosted product discovery and simplified online checkout across Ghana and diaspora orders.'
  },
  'wp-3': {
    type: 'case-study',
    title: 'Nexus Digital GH - High-Converting WordPress Landing Page',
    category: 'Custom Gutenberg & Agency Landing Page',
    image: 'assets/images/wordpress/nexus-digital-wordpress.jpg',
    client: 'Nexus Digital GH',
    duration: '2 Weeks',
    tools: ['WordPress', 'Custom Gutenberg Blocks', 'HTML5 / CSS3', 'Performance Tuning'],
    brief: 'Translate a modern dark-mode agency & SaaS Figma concept into a lightweight, high-converting WordPress landing page with bold visual hierarchy.',
    solution: 'Engineered custom Gutenberg blocks featuring glassmorphic KPI metric cards, gradient call-to-action buttons, a 3-column service showcase grid, and clean semantic markup without bloated page-builder overhead.',
    results: 'Achieved crisp dark-UI visual fidelity across screen sizes with near-instant page loads and clear conversion pathways.'
  }
};

// 4. Portfolio Filter Navigation
function initPortfolioFiltering() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.portfolio-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.dataset.filter;

      cards.forEach(card => {
        const cardCategory = card.dataset.category;
        if (filterValue === 'all' || cardCategory === filterValue) {
          card.style.display = 'flex';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'scale(1)';
          }, 10);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'scale(0.95)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 300);
        }
      });
    });
  });
}

// 5. Lightbox & Case Study Modals
function initModalsAndLightbox() {
  const caseStudyModal = document.getElementById('caseStudyModal');
  const lightboxModal = document.getElementById('lightboxModal');
  const closeBtns = document.querySelectorAll('.modal-close-btn, .modal-backdrop');

  // Open modal on card click
  document.querySelectorAll('.portfolio-card').forEach(card => {
    card.addEventListener('click', (e) => {
      e.preventDefault();
      const projectId = card.dataset.id;
      const data = projectsData[projectId];
      if (!data) return;

      if (data.type === 'photo') {
        openLightbox(data);
      } else {
        openCaseStudy(data);
      }
    });
  });

  // Close modals
  closeBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      if (e.target === btn || btn.classList.contains('modal-close-btn')) {
        closeAllModals();
      }
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAllModals();
  });
}

function openLightbox(data) {
  const modal = document.getElementById('lightboxModal');
  if (!modal) return;

  document.getElementById('lightboxImg').src = data.image;
  document.getElementById('lightboxTitle').textContent = data.title;
  
  const descEl = document.getElementById('lightboxDesc');
  if (descEl) {
    descEl.textContent = data.desc || '';
  }

  document.getElementById('lightboxExifCamera').textContent = data.exif.camera;
  document.getElementById('lightboxExifLens').textContent = data.exif.lens;
  document.getElementById('lightboxExifSettings').textContent = `${data.exif.aperture} | ${data.exif.shutter} | ${data.exif.iso}`;

  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function openCaseStudy(data) {
  const modal = document.getElementById('caseStudyModal');
  if (!modal) return;

  document.getElementById('csTitle').textContent = data.title;
  document.getElementById('csCategory').textContent = data.category;
  document.getElementById('csImage').src = data.image;
  document.getElementById('csClient').textContent = data.client;
  document.getElementById('csDuration').textContent = data.duration;
  
  const toolsContainer = document.getElementById('csTools');
  toolsContainer.innerHTML = '';
  data.tools.forEach(t => {
    const span = document.createElement('span');
    span.className = 'card-tag';
    span.textContent = t;
    toolsContainer.appendChild(span);
  });

  document.getElementById('csBrief').textContent = data.brief;
  document.getElementById('csSolution').textContent = data.solution;
  document.getElementById('csResults').textContent = data.results;

  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeAllModals() {
  document.querySelectorAll('.modal-backdrop').forEach(m => m.classList.remove('active'));
  document.body.style.overflow = '';
}

// 6. Multi-Country Currency Configuration & Auto-Detection
const currencies = {
  GHS: { code: 'GHS', name: 'Ghana Cedi', country: 'Ghana', flag: '🇬🇭', symbol: 'GH₵ ', rate: 15.5 },
  USD: { code: 'USD', name: 'US Dollar', country: 'United States', flag: '🇺🇸', symbol: '$', rate: 1.0 },
  GBP: { code: 'GBP', name: 'British Pound', country: 'United Kingdom', flag: '🇬🇧', symbol: '£', rate: 0.78 },
  EUR: { code: 'EUR', name: 'Euro', country: 'European Union', flag: '🇪🇺', symbol: '€', rate: 0.92 },
  NGN: { code: 'NGN', name: 'Nigerian Naira', country: 'Nigeria', flag: '🇳🇬', symbol: '₦', rate: 1600 },
  CAD: { code: 'CAD', name: 'Canadian Dollar', country: 'Canada', flag: '🇨🇦', symbol: 'CA$', rate: 1.36 },
  AUD: { code: 'AUD', name: 'Australian Dollar', country: 'Australia', flag: '🇦🇺', symbol: 'A$', rate: 1.52 },
  ZAR: { code: 'ZAR', name: 'South African Rand', country: 'South Africa', flag: '🇿🇦', symbol: 'R ', rate: 18.2 },
  KES: { code: 'KES', name: 'Kenyan Shilling', country: 'Kenya', flag: '🇰🇪', symbol: 'KSh ', rate: 129 },
  AED: { code: 'AED', name: 'UAE Dirham', country: 'United Arab Emirates', flag: '🇦🇪', symbol: 'AED ', rate: 3.67 }
};

function detectUserCurrency() {
  const saved = localStorage.getItem('portfolio-currency');
  if (saved && currencies[saved]) return saved;

  try {
    const tz = (Intl.DateTimeFormat().resolvedOptions().timeZone || '').toLowerCase();
    const lang = (navigator.language || '').toLowerCase();

    if (tz.includes('accra') || lang.includes('gh')) return 'GHS';
    if (tz.includes('london') || lang.includes('gb')) return 'GBP';
    if (tz.includes('lagos') || lang.includes('ng')) return 'NGN';
    if (tz.includes('toronto') || tz.includes('vancouver') || lang.includes('ca')) return 'CAD';
    if (tz.includes('sydney') || tz.includes('melbourne') || lang.includes('au')) return 'AUD';
    if (tz.includes('johannesburg') || lang.includes('za')) return 'ZAR';
    if (tz.includes('nairobi') || lang.includes('ke')) return 'KES';
    if (tz.includes('dubai') || lang.includes('ae')) return 'AED';
    if (tz.includes('europe') || tz.includes('berlin') || tz.includes('paris') || tz.includes('rome') || tz.includes('madrid') || tz.includes('amsterdam')) return 'EUR';
    if (tz.includes('america') || tz.includes('us') || lang.includes('us')) return 'USD';
  } catch (e) {
    // fallback
  }
  return 'GHS';
}

let activeCurrency = detectUserCurrency();
let onCurrencyUpdateHooks = [];

function formatCurrencyPrice(usdAmount, currencyCode) {
  const curr = currencies[currencyCode] || currencies.USD;
  const converted = Math.round(usdAmount * curr.rate);
  return `${curr.symbol}${converted.toLocaleString()}`;
}

function initCurrencySwitcher() {
  const navSelect = document.getElementById('currencySelectNav');
  const estimatorSelect = document.getElementById('currencySelectEstimator');
  const noticeEl = document.getElementById('currencyNotice');

  function updateCurrency(newCode, triggerHooks = true) {
    if (!currencies[newCode]) return;
    activeCurrency = newCode;
    localStorage.setItem('portfolio-currency', newCode);

    if (navSelect && navSelect.value !== newCode) navSelect.value = newCode;
    if (estimatorSelect && estimatorSelect.value !== newCode) estimatorSelect.value = newCode;

    if (noticeEl) {
      const curr = currencies[newCode];
      noticeEl.textContent = newCode === 'USD' ? 'Prices in USD' : `Prices in ${newCode} (${curr.flag} ${curr.name})`;
    }

    if (triggerHooks) {
      onCurrencyUpdateHooks.forEach(fn => fn(newCode));
    }
  }

  if (navSelect) {
    navSelect.value = activeCurrency;
    navSelect.addEventListener('change', (e) => updateCurrency(e.target.value));
  }

  if (estimatorSelect) {
    estimatorSelect.value = activeCurrency;
    estimatorSelect.addEventListener('change', (e) => updateCurrency(e.target.value));
  }

  updateCurrency(activeCurrency, false);
}

// 7. Interactive Project Cost Estimator Calculator with Multi-Currency
function initCostEstimator() {
  const form = document.getElementById('estimatorForm');
  const priceDisplay = document.getElementById('estimatorPrice');
  const subPriceDisplay = document.getElementById('estimatorSubPrice');
  const selectedList = document.getElementById('selectedServicesList');
  const applyBtn = document.getElementById('applyEstimateToContact');

  if (!form || !priceDisplay) return;

  function getOptionConvertedPrice(input, currencyCode) {
    if (currencyCode === 'GHS' && input.dataset.priceGhs) {
      return parseFloat(input.dataset.priceGhs);
    }
    const curr = currencies[currencyCode] || currencies.USD;
    const usdAmount = parseFloat(input.dataset.price || 0);
    return Math.round(usdAmount * curr.rate);
  }

  function updateOptionPriceTags() {
    const curr = currencies[activeCurrency] || currencies.USD;
    form.querySelectorAll('.estimator-choice').forEach(choice => {
      const input = choice.querySelector('input[data-price]');
      const priceTag = choice.querySelector('.choice-price');
      if (input && priceTag) {
        const converted = getOptionConvertedPrice(input, activeCurrency);
        priceTag.textContent = `+${curr.symbol}${converted.toLocaleString()}`;
      }
    });
  }

  function calculateTotal() {
    let totalUsd = 0;
    let convertedTotal = 0;
    const curr = currencies[activeCurrency] || currencies.USD;
    const selectedItems = [];

    form.querySelectorAll('input:checked').forEach(input => {
      const priceUsd = parseFloat(input.dataset.price || 0);
      const itemConverted = getOptionConvertedPrice(input, activeCurrency);
      const name = input.dataset.name || input.value;
      totalUsd += priceUsd;
      convertedTotal += itemConverted;
      selectedItems.push({ name, priceUsd, itemConverted });
    });

    const formattedTotal = `${curr.symbol}${convertedTotal.toLocaleString()}`;

    // Update Price Display
    priceDisplay.textContent = formattedTotal;

    // Update Sub Price Display (show USD equivalent if different currency)
    if (subPriceDisplay) {
      if (activeCurrency !== 'USD') {
        subPriceDisplay.style.display = 'block';
        subPriceDisplay.textContent = `(≈ $${totalUsd.toLocaleString()} USD)`;
      } else {
        subPriceDisplay.style.display = 'none';
      }
    }

    // Update Selected Items List
    selectedList.innerHTML = '';
    if (selectedItems.length === 0) {
      selectedList.innerHTML = '<div style="color: var(--text-muted); font-size: 12px;">Select services above to calculate quote</div>';
    } else {
      selectedItems.forEach(item => {
        const row = document.createElement('div');
        row.className = 'selected-item-row';
        row.innerHTML = `<span>${item.name}</span><strong>+${curr.symbol}${item.itemConverted.toLocaleString()}</strong>`;
        selectedList.appendChild(row);
      });
    }

    return { totalUsd, convertedTotal, formattedTotal, curr, selectedItems };
  }

  // Hook into currency changes to re-render prices
  onCurrencyUpdateHooks.push(() => {
    updateOptionPriceTags();
    calculateTotal();
  });

  form.addEventListener('change', calculateTotal);

  // Initial calculation and price tag formatting
  updateOptionPriceTags();
  calculateTotal();

  if (applyBtn) {
    applyBtn.addEventListener('click', (e) => {
      e.preventDefault();
      const { totalUsd, formattedTotal, curr, selectedItems } = calculateTotal();
      const contactMsg = document.getElementById('contactMessage');

      if (contactMsg) {
        const names = selectedItems.map(i => i.name).join(', ');
        const usdNote = curr.code !== 'USD' ? ` (approx. $${totalUsd.toLocaleString()} USD)` : '';
        contactMsg.value = `Hi! I used your Project Estimator. I am interested in: [${names}] with an estimated scope around ${formattedTotal} ${curr.code}${usdNote}. Let's discuss my project details!`;
      }

      document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
    });
  }
}

// 7. Contact Form Handling (Direct to Gmail via FormSubmit AJAX)
function initContactForm() {
  const contactForm = document.getElementById('contactForm');
  if (!contactForm) return;

  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;

    const name = document.getElementById('contactName')?.value.trim() || '';
    const email = document.getElementById('contactEmail')?.value.trim() || '';
    const serviceEl = document.getElementById('contactService');
    const service = serviceEl ? serviceEl.options[serviceEl.selectedIndex].text : '';
    const message = document.getElementById('contactMessage')?.value.trim() || '';

    submitBtn.disabled = true;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending Message...';

    try {
      const response = await fetch('https://formsubmit.co/ajax/sackeyferdinand79@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          name,
          email,
          service,
          message,
          _subject: `New Portfolio Inquiry from ${name} (${service})`,
          _replyto: email,
          _captcha: 'false'
        })
      });

      const data = await response.json();
      if (!response.ok || (data.success !== true && data.success !== 'true')) {
        throw new Error(data.message || 'Unable to send inquiry right now.');
      }

      showToast('Thank you! Your project inquiry has been sent to my Gmail. I will reply within 24 hours.', 'success');
      contactForm.reset();
    } catch (error) {
      showToast('Could not send automatically. Please try again or email sackeyferdinand79@gmail.com directly.', 'error');
    } finally {
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalText;
    }
  });
}

// 8. Smooth Scrolling & Active Nav Spy
function initSmoothScroll() {
  const navLinks = document.querySelectorAll('.nav-links .nav-link');
  const sections = document.querySelectorAll('section[id]');

  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#' || !targetId.startsWith('#')) return;
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // Scroll spy to highlight active nav link
  window.addEventListener('scroll', () => {
    let current = '';
    const scrollPosition = window.scrollY + 140;

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  });
}

// Toast Helper
function showToast(message, type = 'success') {
  let toast = document.getElementById('portfolioToast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'portfolioToast';
    toast.style.cssText = `
      position: fixed;
      bottom: 24px;
      right: 24px;
      background: #10b981;
      color: #fff;
      padding: 14px 24px;
      border-radius: 8px;
      box-shadow: 0 10px 30px rgba(0,0,0,0.3);
      font-weight: 700;
      font-size: 14px;
      z-index: 9999;
      display: flex;
      align-items: center;
      gap: 10px;
      transition: all 0.3s ease;
    `;
    document.body.appendChild(toast);
  }

  toast.style.background = type === 'error' ? '#ef4444' : '#10b981';
  const iconClass = type === 'error' ? 'fa-exclamation-circle' : 'fa-check-circle';
  toast.innerHTML = `<i class="fas ${iconClass}"></i><span></span>`;
  toast.querySelector('span').textContent = message;
  toast.style.opacity = '1';
  toast.style.transform = 'translateY(0)';

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(10px)';
  }, 4000);
}
