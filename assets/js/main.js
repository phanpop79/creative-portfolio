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
  initClientGalleryAndReviews();
  initOwnerStudio();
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

// ==========================================================================
// 9. Client Picture Showcase, Proofing & Reviews Engine
// ==========================================================================
const STORAGE_KEYS = {
  localGalleries: 'portfolio-local-galleries',
  localReviews: 'portfolio-local-reviews',
  favorites: 'portfolio-client-favorites',
  ghConfig: 'portfolio-gh-config'
};

const studioState = {
  remoteGalleries: [],
  localGalleries: [],
  remoteReviews: [],
  localReviews: [],
  favorites: new Set(),
  activeClientFilter: 'all',
  pendingFiles: []
};

function readStorageJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeStorageJson(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

async function fetchJsonManifest(path) {
  try {
    const res = await fetch(`${path}?t=${Date.now()}`, { cache: 'no-store' });
    if (!res.ok) return [];
    const data = await res.json();
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

function isSafeImageSrc(src) {
  if (typeof src !== 'string') return false;
  const trimmed = src.trim();
  return (
    trimmed.startsWith('assets/') ||
    trimmed.startsWith('https://') ||
    trimmed.startsWith('http://') ||
    trimmed.startsWith('data:image/')
  );
}

async function initClientGalleryAndReviews() {
  studioState.localGalleries = readStorageJson(STORAGE_KEYS.localGalleries, []);
  studioState.localReviews = readStorageJson(STORAGE_KEYS.localReviews, []);
  studioState.favorites = new Set(readStorageJson(STORAGE_KEYS.favorites, []));

  const [galleries, reviews] = await Promise.all([
    fetchJsonManifest('assets/data/galleries.json'),
    fetchJsonManifest('assets/data/reviews.json')
  ]);

  studioState.remoteGalleries = galleries;
  studioState.remoteReviews = reviews;

  renderClientGallery();
  renderDynamicReviews();
  initReviewForm();
  renderStudioLists();
}

function getAllGalleries() {
  const byId = new Map();
  studioState.remoteGalleries.forEach(item => {
    if (item && item.id) byId.set(item.id, { ...item, source: 'github' });
  });
  studioState.localGalleries.forEach(item => {
    if (item && item.id && !byId.has(item.id)) {
      byId.set(item.id, { ...item, source: 'local' });
    }
  });
  return Array.from(byId.values());
}

function getAllReviews() {
  const byId = new Map();
  studioState.remoteReviews.forEach(item => {
    if (item && item.id) byId.set(item.id, { ...item, source: 'github' });
  });
  studioState.localReviews.forEach(item => {
    if (item && item.id && !byId.has(item.id)) {
      byId.set(item.id, { ...item, source: 'local' });
    }
  });
  return Array.from(byId.values());
}

function renderClientGallery() {
  const grid = document.getElementById('clientGalleryGrid');
  const filterBar = document.getElementById('clientGalleryFilters');
  if (!grid || !filterBar) return;

  const items = getAllGalleries();
  const clients = Array.from(new Set(items.map(i => (i.client || '').trim()).filter(Boolean)));

  filterBar.innerHTML = '';
  const allBtn = document.createElement('button');
  allBtn.type = 'button';
  allBtn.className = `filter-btn${studioState.activeClientFilter === 'all' ? ' active' : ''}`;
  allBtn.innerHTML = '<i class="fas fa-images"></i> All Client Galleries';
  allBtn.addEventListener('click', () => {
    studioState.activeClientFilter = 'all';
    renderClientGallery();
  });
  filterBar.appendChild(allBtn);

  clients.forEach(clientName => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `filter-btn${studioState.activeClientFilter === clientName ? ' active' : ''}`;
    btn.textContent = clientName;
    btn.addEventListener('click', () => {
      studioState.activeClientFilter = clientName;
      renderClientGallery();
    });
    filterBar.appendChild(btn);
  });

  const filtered = studioState.activeClientFilter === 'all'
    ? items
    : items.filter(i => (i.client || '').trim() === studioState.activeClientFilter);

  grid.innerHTML = '';
  if (filtered.length === 0) {
    const empty = document.createElement('div');
    empty.className = 'client-gallery-empty';
    empty.innerHTML = '<i class="fas fa-photo-video"></i><h4>No client pictures uploaded yet</h4><p style="font-size:14px; margin:6px 0 16px;">Click "Upload Pictures (Owner)" above to publish client proofs directly to GitHub so clients can view and review them here.</p>';
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'btn btn-primary btn-sm';
    btn.innerHTML = '<i class="fas fa-cloud-upload-alt"></i> Upload First Client Pictures';
    btn.addEventListener('click', () => openStudioModal('upload'));
    empty.appendChild(btn);
    grid.appendChild(empty);
    return;
  }

  filtered.forEach(item => {
    const card = document.createElement('div');
    card.className = 'portfolio-card';

    const mediaWrap = document.createElement('div');
    mediaWrap.className = 'card-media-wrap';

    const badge = document.createElement('span');
    badge.className = 'card-badge badge-photo';
    badge.textContent = item.client || 'Client Gallery';
    mediaWrap.appendChild(badge);

    const img = document.createElement('img');
    img.src = isSafeImageSrc(item.image) ? item.image : '';
    img.alt = item.title || item.client || 'Client gallery picture';
    img.loading = 'lazy';
    mediaWrap.appendChild(img);

    const overlay = document.createElement('div');
    overlay.className = 'card-overlay-btn';
    overlay.innerHTML = '<span class="card-overlay-icon"><i class="fas fa-expand"></i></span>';
    mediaWrap.appendChild(overlay);

    mediaWrap.addEventListener('click', () => {
      openLightbox({
        image: isSafeImageSrc(item.image) ? item.image : '',
        title: item.title || item.client || 'Client Picture',
        desc: item.caption || `Uploaded for ${item.client || 'Client View'}`,
        exif: {
          camera: item.client || 'Client Gallery',
          lens: item.category || 'Photography',
          aperture: item.createdAt || 'Published',
          shutter: item.source === 'local' ? 'Local Preview' : 'GitHub Live',
          iso: 'Client Proof'
        }
      });
    });

    const content = document.createElement('div');
    content.className = 'card-content';

    const cat = document.createElement('span');
    cat.className = 'card-category';
    cat.textContent = `${item.category || 'Photography'}${item.source === 'local' ? ' • Local Preview' : ''}`;

    const title = document.createElement('h3');
    title.className = 'card-title';
    title.textContent = item.title || 'Untitled Proof';

    const desc = document.createElement('p');
    desc.className = 'card-desc';
    desc.textContent = item.caption || `Delivered for ${item.client || 'client review'}.`;

    const actions = document.createElement('div');
    actions.className = 'client-card-actions';

    const favBtn = document.createElement('button');
    favBtn.type = 'button';
    const isFav = studioState.favorites.has(item.id);
    favBtn.className = `client-action-btn${isFav ? ' favorited' : ''}`;
    favBtn.innerHTML = `<i class="fas fa-heart"></i> <span>${isFav ? 'Picked' : 'Favorite'}</span>`;
    favBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (studioState.favorites.has(item.id)) {
        studioState.favorites.delete(item.id);
      } else {
        studioState.favorites.add(item.id);
      }
      writeStorageJson(STORAGE_KEYS.favorites, Array.from(studioState.favorites));
      renderClientGallery();
    });

    const revBtn = document.createElement('button');
    revBtn.type = 'button';
    revBtn.className = 'client-action-btn';
    revBtn.innerHTML = '<i class="fas fa-star"></i> Review';
    revBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const projInput = document.getElementById('reviewProject');
      if (projInput) {
        projInput.value = item.client ? `${item.client} — ${item.title || ''}`.trim() : (item.title || '');
      }
      document.getElementById('leaveReviewBox')?.scrollIntoView({ behavior: 'smooth' });
      document.getElementById('reviewName')?.focus();
    });

    actions.appendChild(favBtn);
    actions.appendChild(revBtn);

    content.appendChild(cat);
    content.appendChild(title);
    content.appendChild(desc);
    content.appendChild(actions);

    card.appendChild(mediaWrap);
    card.appendChild(content);
    grid.appendChild(card);
  });
}

function renderDynamicReviews() {
  const grid = document.getElementById('testimonialsGrid');
  if (!grid) return;

  grid.querySelectorAll('.dynamic-review-card').forEach(el => el.remove());

  const reviews = getAllReviews();
  reviews.forEach(rev => {
    const card = document.createElement('div');
    card.className = 'testimonial-card dynamic-review-card';

    const topWrap = document.createElement('div');

    const starsRow = document.createElement('div');
    starsRow.className = 'testimonial-stars';
    const starCount = Math.max(1, Math.min(5, Number(rev.rating) || 5));
    const starsSpan = document.createElement('span');
    starsSpan.textContent = '★'.repeat(starCount) + '☆'.repeat(5 - starCount);
    starsRow.appendChild(starsSpan);

    if (rev.project || rev.source === 'local') {
      const pill = document.createElement('span');
      pill.className = 'testimonial-project-pill';
      pill.textContent = rev.source === 'local' && !rev.published
        ? `${rev.project ? rev.project + ' • ' : ''}Pending Approval`
        : rev.project;
      starsRow.appendChild(pill);
    }

    const quote = document.createElement('p');
    quote.className = 'testimonial-quote';
    quote.textContent = `"${rev.quote || ''}"`;

    topWrap.appendChild(starsRow);
    topWrap.appendChild(quote);

    const author = document.createElement('div');
    author.className = 'testimonial-author';

    const initials = (rev.name || 'CL')
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map(part => part[0].toUpperCase())
      .join('');

    const avatar = document.createElement('div');
    avatar.className = 'author-avatar-initials';
    avatar.textContent = initials || 'CL';

    const info = document.createElement('div');
    const nameEl = document.createElement('div');
    nameEl.className = 'author-name';
    nameEl.textContent = rev.name || 'Client';

    const roleEl = document.createElement('div');
    roleEl.className = 'author-role';
    roleEl.textContent = rev.role || (rev.createdAt ? `Reviewed ${rev.createdAt}` : 'Verified Client');

    info.appendChild(nameEl);
    info.appendChild(roleEl);
    author.appendChild(avatar);
    author.appendChild(info);

    card.appendChild(topWrap);
    card.appendChild(author);
    grid.appendChild(card);
  });
}

function initReviewForm() {
  const form = document.getElementById('reviewForm');
  const starContainer = document.getElementById('reviewStarInput');
  const ratingInput = document.getElementById('reviewRatingValue');
  if (!form || !starContainer || !ratingInput) return;

  const stars = Array.from(starContainer.querySelectorAll('.star-btn'));
  const applyStarSelection = (val) => {
    ratingInput.value = String(val);
    stars.forEach(btn => {
      const r = Number(btn.dataset.rating);
      btn.classList.toggle('active', r <= val);
    });
  };

  stars.forEach(btn => {
    btn.addEventListener('click', () => applyStarSelection(Number(btn.dataset.rating)));
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;

    const name = document.getElementById('reviewName')?.value.trim() || '';
    const role = document.getElementById('reviewRole')?.value.trim() || '';
    const project = document.getElementById('reviewProject')?.value.trim() || '';
    const quote = document.getElementById('reviewQuote')?.value.trim() || '';
    const rating = Number(ratingInput.value) || 5;

    if (!name || !quote) return;

    const newReview = {
      id: `review-${Date.now()}`,
      name,
      role: role || 'Client',
      project,
      rating,
      quote,
      createdAt: new Date().toISOString().slice(0, 10)
    };

    submitBtn.disabled = true;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Submitting Review...';

    studioState.localReviews.unshift(newReview);
    writeStorageJson(STORAGE_KEYS.localReviews, studioState.localReviews);
    renderDynamicReviews();
    renderStudioLists();

    try {
      const response = await fetch('https://formsubmit.co/ajax/sackeyferdinand79@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          name,
          role: newReview.role,
          project: project || 'General Portfolio',
          rating: `${rating}/5 Stars`,
          review: quote,
          json_for_github: JSON.stringify(newReview),
          _subject: `New Client Review (${rating}/5 Stars) from ${name}`,
          _captcha: 'false'
        })
      });
      const data = await response.json();
      if (!response.ok || (data.success !== true && data.success !== 'true')) {
        throw new Error(data.message || 'Email delivery failed');
      }
      showToast('Thank you! Your review has been posted and sent to Ferdinand\'s Gmail.', 'success');
    } catch {
      showToast('Review saved on your screen! (Auto-email unavailable offline—please publish via Studio or email directly.)', 'error');
    } finally {
      form.reset();
      applyStarSelection(5);
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalText;
    }
  });
}

// ==========================================================================
// 10. Owner Upload & GitHub Publisher Studio
// ==========================================================================
function getGhConfig() {
  const saved = readStorageJson(STORAGE_KEYS.ghConfig, {});
  return {
    owner: saved.owner || 'phanpop79',
    repo: saved.repo || 'creative-portfolio',
    branch: saved.branch || 'main',
    token: saved.token || ''
  };
}

function updateGhStatusBadge(connectedText) {
  const badge = document.getElementById('githubStatusBadge');
  if (!badge) return;
  const cfg = getGhConfig();
  const isConnected = Boolean(cfg.token);
  badge.className = `gh-status-pill ${isConnected ? 'connected' : 'disconnected'}`;
  badge.innerHTML = '<i class="fas fa-circle"></i> <span></span>';
  badge.querySelector('span').textContent = isConnected
    ? (connectedText || `Connected: ${cfg.owner}/${cfg.repo}`)
    : 'GitHub Not Connected';
}

function openStudioModal(tabName = 'upload') {
  const modal = document.getElementById('studioModal');
  if (!modal) return;
  switchStudioTab(tabName);
  renderStudioLists();
  updateGhStatusBadge();
  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function switchStudioTab(tabName) {
  document.querySelectorAll('.studio-tab').forEach(tab => {
    tab.classList.toggle('active', tab.dataset.studioTab === tabName);
  });
  document.querySelectorAll('.studio-pane').forEach(pane => {
    pane.classList.toggle('active', pane.dataset.studioPane === tabName);
  });
}

function initOwnerStudio() {
  const openBtn = document.getElementById('openStudioBtn');
  if (openBtn) {
    openBtn.addEventListener('click', () => openStudioModal('upload'));
  }

  ['navUploadLink', 'navStudioBtn'].forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener('click', (e) => {
        e.preventDefault();
        openStudioModal('upload');
      });
    }
  });

  if (window.location.hash === '#studio') {
    openStudioModal('upload');
  }
  window.addEventListener('hashchange', () => {
    if (window.location.hash === '#studio') {
      openStudioModal('upload');
    }
  });

  document.querySelectorAll('.studio-tab').forEach(tab => {
    tab.addEventListener('click', () => switchStudioTab(tab.dataset.studioTab));
  });

  const cfg = getGhConfig();
  const ownerInput = document.getElementById('ghOwnerInput');
  const repoInput = document.getElementById('ghRepoInput');
  const tokenInput = document.getElementById('ghTokenInput');
  if (ownerInput) ownerInput.value = cfg.owner;
  if (repoInput) repoInput.value = cfg.repo;
  if (tokenInput) tokenInput.value = cfg.token;
  updateGhStatusBadge();

  initStudioFilePicker();
  initStudioUploadActions();
  initStudioReviewPublisher();
  initStudioGithubSettings();
}

function initStudioFilePicker() {
  const fileInput = document.getElementById('studioFileInput');
  const dropzone = document.getElementById('studioDropzone');
  if (!fileInput || !dropzone) return;

  const addFiles = (files) => {
    Array.from(files).forEach(file => {
      if (file.type && file.type.startsWith('image/')) {
        studioState.pendingFiles.push(file);
      }
    });
    renderPendingFilePreviews();
  };

  fileInput.addEventListener('change', (e) => {
    addFiles(e.target.files);
    fileInput.value = '';
  });

  ['dragenter', 'dragover'].forEach(evt => {
    dropzone.addEventListener(evt, (e) => {
      e.preventDefault();
      dropzone.classList.add('dragover');
    });
  });

  ['dragleave', 'drop'].forEach(evt => {
    dropzone.addEventListener(evt, (e) => {
      e.preventDefault();
      dropzone.classList.remove('dragover');
    });
  });

  dropzone.addEventListener('drop', (e) => {
    if (e.dataTransfer?.files) addFiles(e.dataTransfer.files);
  });
}

function renderPendingFilePreviews() {
  const container = document.getElementById('studioFilePreviewList');
  if (!container) return;
  container.innerHTML = '';

  studioState.pendingFiles.forEach((file, idx) => {
    const item = document.createElement('div');
    item.className = 'studio-preview-item';

    const img = document.createElement('img');
    img.alt = file.name;
    const reader = new FileReader();
    reader.onload = () => { img.src = reader.result; };
    reader.readAsDataURL(file);

    const removeBtn = document.createElement('button');
    removeBtn.type = 'button';
    removeBtn.className = 'studio-preview-remove';
    removeBtn.innerHTML = '<i class="fas fa-times"></i>';
    removeBtn.addEventListener('click', () => {
      studioState.pendingFiles.splice(idx, 1);
      renderPendingFilePreviews();
    });

    item.appendChild(img);
    item.appendChild(removeBtn);
    container.appendChild(item);
  });
}

function optimizeImageForUpload(file, maxDimension = 1800, quality = 0.86) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Failed to read image file.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Invalid image format.'));
      img.onload = () => {
        let { width, height } = img;
        if (width > maxDimension || height > maxDimension) {
          if (width >= height) {
            height = Math.round((height * maxDimension) / width);
            width = maxDimension;
          } else {
            width = Math.round((width * maxDimension) / height);
            height = maxDimension;
          }
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);
        const dataUrl = canvas.toDataURL('image/jpeg', quality);
        const base64 = dataUrl.split(',')[1];
        resolve({ dataUrl, base64 });
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

function slugifyName(text) {
  return (text || 'photo')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 40) || 'photo';
}

function utf8ToBase64(str) {
  const bytes = new TextEncoder().encode(str);
  let binary = '';
  bytes.forEach(b => { binary += String.fromCharCode(b); });
  return btoa(binary);
}

function base64ToUtf8(b64) {
  const binary = atob(b64.replace(/\s/g, ''));
  const bytes = Uint8Array.from(binary, c => c.charCodeAt(0));
  return new TextDecoder().decode(bytes);
}

async function githubRequest(path, options = {}) {
  const cfg = getGhConfig();
  if (!cfg.token) {
    throw new Error('NO_TOKEN');
  }
  const url = `https://api.github.com/repos/${encodeURIComponent(cfg.owner)}/${encodeURIComponent(cfg.repo)}${path}`;
  const response = await fetch(url, {
    ...options,
    headers: {
      'Accept': 'application/vnd.github+json',
      'Authorization': `Bearer ${cfg.token}`,
      'Content-Type': 'application/json',
      ...(options.headers || {})
    }
  });
  if (!response.ok) {
    const errBody = await response.json().catch(() => ({}));
    throw new Error(errBody.message || `GitHub API error (${response.status})`);
  }
  return response.json();
}

async function getGithubJsonFile(filePath) {
  const cfg = getGhConfig();
  try {
    const res = await githubRequest(`/contents/${filePath}?ref=${encodeURIComponent(cfg.branch)}`);
    const parsed = JSON.parse(base64ToUtf8(res.content || ''));
    return { data: Array.isArray(parsed) ? parsed : [], sha: res.sha };
  } catch (err) {
    if (String(err.message).includes('404') || String(err.message).toLowerCase().includes('not found')) {
      return { data: [], sha: null };
    }
    throw err;
  }
}

async function putGithubFile(filePath, base64Content, message, sha = null) {
  const cfg = getGhConfig();
  const body = {
    message,
    content: base64Content,
    branch: cfg.branch
  };
  if (sha) body.sha = sha;
  return githubRequest(`/contents/${filePath}`, {
    method: 'PUT',
    body: JSON.stringify(body)
  });
}

function initStudioUploadActions() {
  const form = document.getElementById('studioUploadForm');
  const localBtn = document.getElementById('saveLocalPreviewBtn');
  const exportBtn = document.getElementById('exportGalleriesJsonBtn');
  const statusEl = document.getElementById('studioUploadStatus');
  if (!form) return;

  const setStatus = (msg, isError = false) => {
    if (!statusEl) return;
    statusEl.textContent = msg;
    statusEl.style.color = isError ? '#ef4444' : 'var(--accent-wp)';
  };

  const buildItemsFromPending = async (useLocalDataUrl) => {
    const client = document.getElementById('studioClientName')?.value.trim();
    const category = document.getElementById('studioCategory')?.value || 'Photography';
    const titlePrefix = document.getElementById('studioPhotoTitle')?.value.trim();
    const caption = document.getElementById('studioCaption')?.value.trim();

    if (!client) {
      throw new Error('Please enter a Client / Album Name.');
    }
    if (studioState.pendingFiles.length === 0) {
      throw new Error('Please select at least one image to upload.');
    }

    const today = new Date().toISOString().slice(0, 10);
    const items = [];
    for (let i = 0; i < studioState.pendingFiles.length; i++) {
      const file = studioState.pendingFiles[i];
      const maxDim = useLocalDataUrl ? 1200 : 1800;
      const qual = useLocalDataUrl ? 0.78 : 0.86;
      const optimized = await optimizeImageForUpload(file, maxDim, qual);
      const baseTitle = file.name.replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' ');
      const title = titlePrefix
        ? (studioState.pendingFiles.length > 1 ? `${titlePrefix} #${i + 1}` : titlePrefix)
        : baseTitle;
      const slug = slugifyName(`${client}-${baseTitle}`);
      const repoImagePath = `assets/images/client-uploads/${slug}-${Date.now()}-${i + 1}.jpg`;

      items.push({
        entry: {
          id: `gallery-${Date.now()}-${i + 1}`,
          client,
          category,
          title,
          caption: caption || `Uploaded for ${client}`,
          image: useLocalDataUrl ? optimized.dataUrl : repoImagePath,
          createdAt: today
        },
        repoImagePath,
        base64: optimized.base64,
        previewDataUrl: optimized.dataUrl
      });
    }
    return items;
  };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const cfg = getGhConfig();
    if (!cfg.token) {
      setStatus('Connect your GitHub Personal Access Token first (see the GitHub Connection tab).', true);
      switchStudioTab('github');
      return;
    }

    const submitBtn = document.getElementById('publishToGithubBtn');
    const origHtml = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Uploading to GitHub...';

    try {
      const prepared = await buildItemsFromPending(false);
      for (let i = 0; i < prepared.length; i++) {
        setStatus(`Uploading image ${i + 1} of ${prepared.length} to GitHub...`);
        await putGithubFile(
          prepared[i].repoImagePath,
          prepared[i].base64,
          `Add client gallery image: ${prepared[i].entry.title}`
        );
      }

      setStatus('Updating assets/data/galleries.json on GitHub...');
      const { data: currentManifest, sha } = await getGithubJsonFile('assets/data/galleries.json');
      const newEntries = prepared.map(p => p.entry);
      const updatedManifest = [...newEntries, ...currentManifest];

      await putGithubFile(
        'assets/data/galleries.json',
        utf8ToBase64(JSON.stringify(updatedManifest, null, 2) + '\n'),
        `Publish ${newEntries.length} client gallery picture(s) for ${newEntries[0].client}`,
        sha
      );

      // Show immediately in current browser while GitHub Pages finishes rebuilding
      const immediateEntries = prepared.map(p => ({ ...p.entry, image: p.previewDataUrl }));
      studioState.remoteGalleries = [...immediateEntries, ...studioState.remoteGalleries];
      studioState.pendingFiles = [];
      renderPendingFilePreviews();
      form.reset();
      renderClientGallery();
      renderStudioLists();

      setStatus('Published to GitHub! GitHub Pages will update the live site for all clients in ~1-2 minutes.');
      showToast('Pictures uploaded and published to GitHub!', 'success');
    } catch (err) {
      setStatus(err.message || 'Failed to upload to GitHub.', true);
      showToast(err.message || 'GitHub upload failed.', 'error');
    } finally {
      submitBtn.disabled = false;
      submitBtn.innerHTML = origHtml;
    }
  });

  if (localBtn) {
    localBtn.addEventListener('click', async () => {
      try {
        const prepared = await buildItemsFromPending(true);
        const newEntries = prepared.map(p => p.entry);
        studioState.localGalleries = [...newEntries, ...studioState.localGalleries];
        if (!writeStorageJson(STORAGE_KEYS.localGalleries, studioState.localGalleries)) {
          throw new Error('Browser storage is full—publish directly to GitHub instead.');
        }
        studioState.pendingFiles = [];
        renderPendingFilePreviews();
        form.reset();
        renderClientGallery();
        renderStudioLists();
        setStatus('Saved to local preview! Use "Upload & Publish to GitHub" so clients on other devices can see them.');
        showToast('Added to local preview gallery.', 'success');
      } catch (err) {
        setStatus(err.message, true);
      }
    });
  }

  if (exportBtn) {
    exportBtn.addEventListener('click', () => {
      downloadJsonFile('galleries.json', studioState.remoteGalleries);
    });
  }
}

function initStudioReviewPublisher() {
  const form = document.getElementById('studioReviewForm');
  const exportBtn = document.getElementById('exportReviewsJsonBtn');
  if (exportBtn) {
    exportBtn.addEventListener('click', () => {
      downloadJsonFile('reviews.json', getAllReviews().map(({ source, ...rest }) => rest));
    });
  }
  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = document.getElementById('studioRevName')?.value.trim();
    const role = document.getElementById('studioRevRole')?.value.trim() || 'Client';
    const project = document.getElementById('studioRevProject')?.value.trim() || '';
    const rating = Number(document.getElementById('studioRevRating')?.value) || 5;
    const quote = document.getElementById('studioRevQuote')?.value.trim();

    if (!name || !quote) return;

    const reviewObj = {
      id: `review-${Date.now()}`,
      name,
      role,
      project,
      rating,
      quote,
      createdAt: new Date().toISOString().slice(0, 10)
    };

    await publishReviewObjectToGithub(reviewObj);
    form.reset();
  });
}

async function publishReviewObjectToGithub(reviewObj) {
  const cfg = getGhConfig();
  if (!cfg.token) {
    showToast('Connect your GitHub token in the GitHub Connection tab first.', 'error');
    switchStudioTab('github');
    return false;
  }

  try {
    const { data: currentReviews, sha } = await getGithubJsonFile('assets/data/reviews.json');
    const cleanReview = {
      id: reviewObj.id,
      name: reviewObj.name,
      role: reviewObj.role || 'Client',
      project: reviewObj.project || '',
      rating: Number(reviewObj.rating) || 5,
      quote: reviewObj.quote,
      createdAt: reviewObj.createdAt || new Date().toISOString().slice(0, 10)
    };
    const updated = [cleanReview, ...currentReviews.filter(r => r.id !== cleanReview.id)];
    await putGithubFile(
      'assets/data/reviews.json',
      utf8ToBase64(JSON.stringify(updated, null, 2) + '\n'),
      `Publish client review from ${cleanReview.name}`,
      sha
    );

    studioState.remoteReviews = updated;
    studioState.localReviews = studioState.localReviews.filter(r => r.id !== cleanReview.id);
    writeStorageJson(STORAGE_KEYS.localReviews, studioState.localReviews);
    renderDynamicReviews();
    renderStudioLists();
    showToast('Review published to GitHub! Live in ~1-2 minutes.', 'success');
    return true;
  } catch (err) {
    showToast(err.message || 'Failed to publish review to GitHub.', 'error');
    return false;
  }
}

function renderStudioLists() {
  const galleryList = document.getElementById('studioGalleryManageList');
  if (galleryList) {
    const items = getAllGalleries();
    galleryList.innerHTML = '';
    if (items.length === 0) {
      galleryList.innerHTML = '<p style="font-size:13px; color:var(--text-muted);">No client pictures published yet.</p>';
    } else {
      items.forEach(item => {
        const row = document.createElement('div');
        row.className = 'studio-manage-row';

        const thumb = document.createElement('img');
        thumb.className = 'studio-manage-thumb';
        thumb.src = isSafeImageSrc(item.image) ? item.image : '';
        thumb.alt = item.title || '';

        const meta = document.createElement('div');
        meta.className = 'studio-manage-meta';
        const strong = document.createElement('strong');
        strong.textContent = `${item.title || 'Untitled'} (${item.client || 'Client'})`;
        const span = document.createElement('span');
        span.textContent = `${item.category || 'Photography'} • ${item.source === 'local' ? 'Local Preview' : 'GitHub'}`;
        meta.appendChild(strong);
        meta.appendChild(span);

        const delBtn = document.createElement('button');
        delBtn.type = 'button';
        delBtn.className = 'btn btn-outline btn-sm';
        delBtn.innerHTML = '<i class="fas fa-trash"></i>';
        delBtn.title = 'Remove picture';
        delBtn.addEventListener('click', async () => {
          if (item.source === 'local') {
            studioState.localGalleries = studioState.localGalleries.filter(g => g.id !== item.id);
            writeStorageJson(STORAGE_KEYS.localGalleries, studioState.localGalleries);
            renderClientGallery();
            renderStudioLists();
            showToast('Removed from local preview.', 'success');
            return;
          }
          const cfg = getGhConfig();
          if (!cfg.token) {
            showToast('Connect your GitHub token first to remove published items.', 'error');
            switchStudioTab('github');
            return;
          }
          try {
            const { data: current, sha } = await getGithubJsonFile('assets/data/galleries.json');
            const updated = current.filter(g => g.id !== item.id);
            await putGithubFile(
              'assets/data/galleries.json',
              utf8ToBase64(JSON.stringify(updated, null, 2) + '\n'),
              `Remove client gallery item ${item.title || item.id}`,
              sha
            );
            studioState.remoteGalleries = updated;
            renderClientGallery();
            renderStudioLists();
            showToast('Removed from GitHub galleries.json.', 'success');
          } catch (err) {
            showToast(err.message || 'Could not remove item from GitHub.', 'error');
          }
        });

        row.appendChild(thumb);
        row.appendChild(meta);
        row.appendChild(delBtn);
        galleryList.appendChild(row);
      });
    }
  }

  const reviewList = document.getElementById('studioReviewManageList');
  if (reviewList) {
    const reviews = getAllReviews();
    reviewList.innerHTML = '';
    if (reviews.length === 0) {
      reviewList.innerHTML = '<p style="font-size:13px; color:var(--text-muted);">No dynamic reviews yet.</p>';
    } else {
      reviews.forEach(rev => {
        const row = document.createElement('div');
        row.className = 'studio-manage-row';

        const meta = document.createElement('div');
        meta.className = 'studio-manage-meta';
        const strong = document.createElement('strong');
        strong.textContent = `${rev.name} — ${'★'.repeat(Number(rev.rating) || 5)}`;
        const span = document.createElement('span');
        span.textContent = `${rev.source === 'local' ? 'Pending Local' : 'Published on GitHub'} • "${rev.quote}"`;
        meta.appendChild(strong);
        meta.appendChild(span);

        const btnWrap = document.createElement('div');
        btnWrap.style.cssText = 'display:flex; gap:6px; flex-shrink:0;';

        if (rev.source === 'local') {
          const pubBtn = document.createElement('button');
          pubBtn.type = 'button';
          pubBtn.className = 'btn btn-primary btn-sm';
          pubBtn.innerHTML = '<i class="fab fa-github"></i> Publish';
          pubBtn.addEventListener('click', () => publishReviewObjectToGithub(rev));
          btnWrap.appendChild(pubBtn);
        }

        const delBtn = document.createElement('button');
        delBtn.type = 'button';
        delBtn.className = 'btn btn-outline btn-sm';
        delBtn.innerHTML = '<i class="fas fa-trash"></i>';
        delBtn.addEventListener('click', async () => {
          if (rev.source === 'local') {
            studioState.localReviews = studioState.localReviews.filter(r => r.id !== rev.id);
            writeStorageJson(STORAGE_KEYS.localReviews, studioState.localReviews);
            renderDynamicReviews();
            renderStudioLists();
            return;
          }
          const cfg = getGhConfig();
          if (!cfg.token) {
            showToast('Connect your GitHub token first.', 'error');
            switchStudioTab('github');
            return;
          }
          try {
            const { data: current, sha } = await getGithubJsonFile('assets/data/reviews.json');
            const updated = current.filter(r => r.id !== rev.id);
            await putGithubFile(
              'assets/data/reviews.json',
              utf8ToBase64(JSON.stringify(updated, null, 2) + '\n'),
              `Remove review from ${rev.name}`,
              sha
            );
            studioState.remoteReviews = updated;
            renderDynamicReviews();
            renderStudioLists();
            showToast('Review removed from GitHub.', 'success');
          } catch (err) {
            showToast(err.message || 'Failed to remove review.', 'error');
          }
        });

        btnWrap.appendChild(delBtn);
        row.appendChild(meta);
        row.appendChild(btnWrap);
        reviewList.appendChild(row);
      });
    }
  }
}

function initStudioGithubSettings() {
  const saveBtn = document.getElementById('saveGhConfigBtn');
  const clearBtn = document.getElementById('clearGhConfigBtn');
  const msgEl = document.getElementById('ghConnectionMsg');
  if (!saveBtn) return;

  const setMsg = (msg, isError = false) => {
    if (!msgEl) return;
    msgEl.textContent = msg;
    msgEl.style.color = isError ? '#ef4444' : '#10b981';
  };

  saveBtn.addEventListener('click', async () => {
    const owner = document.getElementById('ghOwnerInput')?.value.trim() || 'phanpop79';
    const repo = document.getElementById('ghRepoInput')?.value.trim() || 'creative-portfolio';
    const token = document.getElementById('ghTokenInput')?.value.trim() || '';

    if (!token) {
      setMsg('Please paste a GitHub Personal Access Token first.', true);
      return;
    }

    writeStorageJson(STORAGE_KEYS.ghConfig, { owner, repo, branch: 'main', token });
    setMsg('Testing connection to GitHub...');
    try {
      const repoInfo = await githubRequest('');
      const canPush = repoInfo.permissions ? repoInfo.permissions.push : true;
      if (!canPush) {
        throw new Error('Token connected, but it does not have write (Contents) permission.');
      }
      updateGhStatusBadge(`Connected: ${repoInfo.full_name}`);
      setMsg(`Connected to ${repoInfo.full_name}! You can now upload pictures and publish reviews.`);
      showToast('GitHub connected successfully!', 'success');
    } catch (err) {
      updateGhStatusBadge();
      setMsg(err.message || 'Could not verify repository access.', true);
    }
  });

  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      localStorage.removeItem(STORAGE_KEYS.ghConfig);
      const tokenInput = document.getElementById('ghTokenInput');
      if (tokenInput) tokenInput.value = '';
      updateGhStatusBadge();
      setMsg('GitHub token cleared from this browser.');
    });
  }
}

function downloadJsonFile(filename, data) {
  const blob = new Blob([JSON.stringify(data, null, 2) + '\n'], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}
