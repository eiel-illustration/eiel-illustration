/* ============================================
   eiel - Ilustración Emotiva
   Main JavaScript
   ============================================ */

// Language translations
const translations = {
  es: {
    // Navigation
    nav_home: "Inicio",
    nav_about: "Sobre Mí",
    nav_services: "Servicios",
    nav_gallery: "Galería",
    nav_brand: "Marca",
    nav_contact: "Contacto",
    
    // Hero Section
    hero_subtitle: "Ilustración con alma",
    hero_title: "Creando arte que <span>toca el corazón</span>",
    hero_text: "Transmitiendo emociones a través del dibujo. Dibujo con el corazón para tocar el tuyo.",
    hero_cta: "Descubre mi arte",
    
    // About Section
    about_subtitle: "Sobre Mí",
    about_title: "Alba, ilustradora emocional",
    about_text1: "Desde que tengo uso de razón, el dibujo ha sido mi forma de expresar lo que las palabras no pueden decir. Nací en Barcelona, pero actualmente resido en Stuttgart, donde continuo creando arte que conecta con las emociones más profundas de las personas.",
    about_text2: "Mi filosofía es simple: cada dibujo debe contar una historia, provocar un sentimiento, dejar una huella. No dibujo solo para crear imágenes, dibujo para crear memorias.",
    about_quote: "\"Dibujo con el corazón para tocar el tuyo\"",
    about_location: "Barcelona → Stuttgart",
    
    // Services Section
    services_subtitle: "Servicios",
    services_title: "Ilustraciones que cuentan historias",
    service1_title: "Live Art",
    service1_desc: "Dibujo en vivo tu día especial, capturando momentos únicos mientras suceden. Una experiencia única y memorable para bodas, eventos corporativos y celebraciones.",
    service1_price: "Desde 350€",
    service2_title: "Dibujos Personalizados",
    service2_desc: "Ilustraciones únicas creadas específicamente para ti. Regalos especiales para personas especiales, desde retratos hasta escenas personalizadas.",
    service2_price: "Desde 80€",
    service3_title: "Dibujos Natales",
    service3_desc: "Captura los primeros momentos de tu bebé con una ilustración suave y emotiva. Recuerdos eternos de la llegada del nuevo miembro de la familia.",
    service3_price: "Desde 120€",
    service_cta: "Más información",
    
    // Gallery Section
    gallery_subtitle: "Galería",
    gallery_title: "Mis últimos trabajos",
    filter_all: "Todos",
    filter_illustrations: "Ilustraciones",
    filter_events: "Eventos",
    filter_branding: "Branding",
    
    // Brand Section
    brand_subtitle: "Marca",
    brand_title: "Propuestas de marca",
    brand_desc: "Ayudo a pequeñas marcas y emprendedores a encontrar su identidad visual a través de ilustraciones únicas y personalizadas.",
    brand1_title: "Identidad Visual",
    brand1_desc: "Logos, paletas de color y elementos de marca diseñados para conectar con tu audiencia.",
    brand2_title: "Ilustraciones Editorial",
    brand2_desc: "Artwork para libros, revistas y publicaciones que necesitan un toque artístico único.",
    
    // Contact Section
    contact_subtitle: "Contacto",
    contact_title: "Hablemos",
    contact_text: "¿Tienes un proyecto en mente? ¿Estás planificando tu boda y quieresregalar a tus invitados una experiencia única? ¡Escríbeme!",
    contact_name: "Nombre",
    contact_email: "Email",
    contact_service: "Servicio",
    contact_date: "Fecha del evento",
    contact_message: "Tu mensaje",
    contact_submit: "Enviar mensaje",
    contact_success: "¡Gracias por tu mensaje! Te responderé lo antes posible.",
    
    // Service options
    service_live: "Live Art - Dibujo en vivo",
    service_custom: "Dibujo personalizado",
    service_newborn: "Dibujo natal",
    service_brand: "Branding e identidad visual",
    service_other: "Otro",
    
    // Footer
    footer_desc: "Ilustración emotiva y personalizada. Creando arte que toca el corazón.",
    footer_quick: "Enlaces rápidos",
    footer_contact: "Contacto",
    footer_rights: "Todos los derechos reservados.",
    
    // Placeholders
    name_placeholder: "Tu nombre",
    email_placeholder: "tu@email.com",
    message_placeholder: "Cuéntame sobre tu proyecto...",
  },
  
  de: {
    // Navigation
    nav_home: "Startseite",
    nav_about: "Über mich",
    nav_services: "Dienstleistungen",
    nav_gallery: "Galerie",
    nav_brand: "Marke",
    nav_contact: "Kontakt",
    
    // Hero Section
    hero_subtitle: "Illustration mit Seele",
    hero_title: "Kunst erschaffen, die das <span>Herz berührt</span>",
    hero_text: "Emotionen durch Zeichnungen vermitteln. Ich zeichne mit dem Herzen, um deines zu berühren.",
    hero_cta: "Entdecke meine Kunst",
    
    // About Section
    about_subtitle: "Über mich",
    about_title: "Alba, emotionale Illustratorin",
    about_text1: "Seit ich denken kann, ist Zeichnen meine Art, das auszudrücken, was Worte nicht können. Ich wurde in Barcelona geboren, lebe aber derzeit in Stuttgart, wo ich weiterhin Kunst schaffe, die mit den tiefsten Emotionen der Menschen verbunden ist.",
    about_text2: "Meine Philosophie ist einfach: Jede Zeichnung soll eine Geschichte erzählen, ein Gefühl hervorrufen, einen Eindruck hinterlassen. Ich zeichne nicht nur, um Bilder zu erstellen, ich zeichne, um Erinnerungen zu schaffen.",
    about_quote: "\"Ich zeichne mit dem Herzen, um deines zu berühren\"",
    about_location: "Barcelona → Stuttgart",
    
    // Services Section
    services_subtitle: "Dienstleistungen",
    services_title: "Illustrationen, die Geschichten erzählen",
    service1_title: "Live Art",
    service1_desc: "Zeichne live deinen besonderen Tag und halte einzigartige Momente fest, während sie geschehen. Ein einzigartiges und unvergessliches Erlebnis für Hochzeiten, Firmenevents und Feiern.",
    service1_price: "Ab 350€",
    service2_title: "Personalisierte Zeichnungen",
    service2_desc: "Einzigartige Illustrationen, speziell für dich erstellt. Besondere Geschenke für besondere Menschen, von Porträts bis hin zu personalisierten Szenen.",
    service2_price: "Ab 80€",
    service3_title: "Neugeborenen-Zeichnungen",
    service3_desc: "Halte die ersten Momente deines Babys mit einer sanften und emotionalen Illustration fest. Bleibende Erinnerungen an das neue Familienmitglied.",
    service3_price: "Ab 120€",
    service_cta: "Mehr Infos",
    
    // Gallery Section
    gallery_subtitle: "Galerie",
    gallery_title: "Meine neuesten Arbeiten",
    filter_all: "Alle",
    filter_illustrations: "Illustrationen",
    filter_events: "Events",
    filter_branding: "Branding",
    
    // Brand Section
    brand_subtitle: "Marke",
    brand_title: "Markenvorschläge",
    brand_desc: "Ich helfe kleinen Marken und Gründern, ihre visuelle Identität durch einzigartige und personalisierte Illustrationen zu finden.",
    brand1_title: "Visuelle Identität",
    brand1_desc: "Logos, Farbpaletten und Markenelemente, die entwickelt wurden, um mit deiner Zielgruppe zu verbinden.",
    brand2_title: "Editorial Illustration",
    brand2_desc: "Kunstwerke für Bücher, Zeitschriften und Publikationen, die einen einzigartigen künstlerischen Touch benötigen.",
    
    // Contact Section
    contact_subtitle: "Kontakt",
    contact_title: "Lass uns reden",
    contact_text: "Hast du ein Projekt im Sinn? Planst du eine Hochzeit und möchtest deinen Gästen ein einzigartiges Erlebnis schenken? Schreib mir!",
    contact_name: "Name",
    contact_email: "E-Mail",
    contact_service: "Dienstleistung",
    contact_date: "Veranstaltungsdatum",
    contact_message: "Deine Nachricht",
    contact_submit: "Nachricht senden",
    contact_success: "Danke für deine Nachricht! Ich werde so schnell wie möglich antworten.",
    
    // Service options
    service_live: "Live Art - Live-Zeichnen",
    service_custom: "Personalisierte Zeichnung",
    service_newborn: "Neugeborenen-Zeichnung",
    service_brand: "Branding & visuelle Identität",
    service_other: "Anderes",
    
    // Footer
    footer_desc: "Emotionale und personalisierte Illustration. Kunst erschaffen, die das Herz berührt.",
    footer_quick: "Schnelllinks",
    footer_contact: "Kontakt",
    footer_rights: "Alle Rechte vorbehalten.",
    
    // Placeholders
    name_placeholder: "Dein Name",
    email_placeholder: "deine@email.de",
    message_placeholder: "Erzähl mir von deinem Projekt...",
  },
  
  en: {
    // Navigation
    nav_home: "Home",
    nav_about: "About Me",
    nav_services: "Services",
    nav_gallery: "Gallery",
    nav_brand: "Brand",
    nav_contact: "Contact",
    
    // Hero Section
    hero_subtitle: "Illustration with soul",
    hero_title: "Creating art that <span>touches the heart</span>",
    hero_text: "Transmitting emotions through drawing. I draw with my heart to touch yours.",
    hero_cta: "Discover my art",
    
    // About Section
    about_subtitle: "About Me",
    about_title: "Alba, emotional illustrator",
    about_text1: "Since I can remember, drawing has been my way of expressing what words cannot say. I was born in Barcelona, but I currently live in Stuttgart, where I continue creating art that connects with people's deepest emotions.",
    about_text2: "My philosophy is simple: each drawing should tell a story, evoke a feeling, leave a mark. I don't just draw to create images, I draw to create memories.",
    about_quote: "\"I draw with my heart to touch yours\"",
    about_location: "Barcelona → Stuttgart",
    
    // Services Section
    services_subtitle: "Services",
    services_title: "Illustrations that tell stories",
    service1_title: "Live Art",
    service1_desc: "Drawing live your special day, capturing unique moments as they happen. A unique and memorable experience for weddings, corporate events and celebrations.",
    service1_price: "From 350€",
    service2_title: "Custom Drawings",
    service2_desc: "Unique illustrations created specifically for you. Special gifts for special people, from portraits to personalized scenes.",
    service2_price: "From 80€",
    service3_title: "Newborn Drawings",
    service3_desc: "Capture your baby's first moments with a soft and emotional illustration. Lasting memories of the new family member's arrival.",
    service3_price: "From 120€",
    service_cta: "More info",
    
    // Gallery Section
    gallery_subtitle: "Gallery",
    gallery_title: "My latest works",
    filter_all: "All",
    filter_illustrations: "Illustrations",
    filter_events: "Events",
    filter_branding: "Branding",
    
    // Brand Section
    brand_subtitle: "Brand",
    brand_title: "Brand proposals",
    brand_desc: "I help small brands and entrepreneurs find their visual identity through unique and personalized illustrations.",
    brand1_title: "Visual Identity",
    brand1_desc: "Logos, color palettes and brand elements designed to connect with your audience.",
    brand2_title: "Editorial Illustration",
    brand2_desc: "Artwork for books, magazines and publications that need a unique artistic touch.",
    
    // Contact Section
    contact_subtitle: "Contact",
    contact_title: "Let's talk",
    contact_text: "Do you have a project in mind? Are you planning your wedding and want to give your guests a unique experience? Write to me!",
    contact_name: "Name",
    contact_email: "Email",
    contact_service: "Service",
    contact_date: "Event date",
    contact_message: "Your message",
    contact_submit: "Send message",
    contact_success: "Thank you for your message! I'll get back to you as soon as possible.",
    
    // Service options
    service_live: "Live Art - Live drawing",
    service_custom: "Custom drawing",
    service_newborn: "Newborn drawing",
    service_brand: "Branding & visual identity",
    service_other: "Other",
    
    // Footer
    footer_desc: "Emotional and personalized illustration. Creating art that touches the heart.",
    footer_quick: "Quick links",
    footer_contact: "Contact",
    footer_rights: "All rights reserved.",
    
    // Placeholders
    name_placeholder: "Your name",
    email_placeholder: "your@email.com",
    message_placeholder: "Tell me about your project...",
  }
};

// Current language
let currentLang = localStorage.getItem('eiel-lang') || 'es';

// DOM Elements
const langButtons = document.querySelectorAll('.lang-btn');
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const header = document.querySelector('.header');
const fadeElements = document.querySelectorAll('.fade-in');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  setLanguage(currentLang);
  initScrollAnimations();
  initNavigation();
  initLightbox();
  initForm();
  initGalleryFilters();
});

// Language Switching
function setLanguage(lang) {
  currentLang = lang;
  localStorage.setItem('eiel-lang', lang);
  
  // Update language buttons
  langButtons.forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });
  
  // Update all translatable elements
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    if (translations[lang][key]) {
      el.textContent = translations[lang][key];
    }
  });
  
  // Update elements with innerHTML (for HTML content)
  document.querySelectorAll('[data-i18n-html]').forEach(el => {
    const key = el.dataset.i18nHtml;
    if (translations[lang][key]) {
      el.innerHTML = translations[lang][key];
    }
  });
  
  // Update placeholders
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.dataset.i18nPlaceholder;
    if (translations[lang][key]) {
      el.placeholder = translations[lang][key];
    }
  });
  
  // Update select options
  updateSelectOptions(lang);
}

function updateSelectOptions(lang) {
  const serviceSelect = document.getElementById('service');
  if (serviceSelect) {
    const options = serviceSelect.querySelectorAll('option');
    options[0].textContent = translations[lang].service_live;
    options[1].textContent = translations[lang].service_custom;
    options[2].textContent = translations[lang].service_newborn;
    options[3].textContent = translations[lang].service_brand;
    options[4].textContent = translations[lang].service_other;
  }
}

// Language button click handlers
langButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    setLanguage(btn.dataset.lang);
  });
});

// Mobile Navigation
hamburger?.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  navMenu.classList.toggle('active');
});

// Close mobile menu on link click
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
  });
});

// Header scroll effect
window.addEventListener('scroll', () => {
  header?.classList.toggle('scrolled', window.scrollY > 50);
});

// Navigation - Active link on scroll
function initNavigation() {
  const sections = document.querySelectorAll('section[id]');
  
  window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      
      if (scrollY >= sectionTop - 200) {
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

// Scroll Animations
function initScrollAnimations() {
  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
  };
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, observerOptions);
  
  fadeElements.forEach(el => observer.observe(el));
}

// Gallery Lightbox
function initLightbox() {
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const galleryItems = document.querySelectorAll('.gallery-item');
  const closeBtn = document.querySelector('.lightbox-close');
  const prevBtn = document.querySelector('.lightbox-prev');
  const nextBtn = document.querySelector('.lightbox-next');
  
  let currentIndex = 0;
  const images = Array.from(galleryItems).map(item => item.querySelector('img').src);
  
  function openLightbox(index) {
    currentIndex = index;
    lightboxImg.src = images[index];
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
  
  function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
  }
  
  function showPrev() {
    currentIndex = (currentIndex - 1 + images.length) % images.length;
    lightboxImg.src = images[currentIndex];
  }
  
  function showNext() {
    currentIndex = (currentIndex + 1) % images.length;
    lightboxImg.src = images[currentIndex];
  }
  
  galleryItems.forEach((item, index) => {
    item.addEventListener('click', () => openLightbox(index));
  });
  
  closeBtn?.addEventListener('click', closeLightbox);
  prevBtn?.addEventListener('click', showPrev);
  nextBtn?.addEventListener('click', showNext);
  
  // Close on background click
  lightbox?.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  
  // Keyboard navigation
  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('active')) return;
    
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') showPrev();
    if (e.key === 'ArrowRight') showNext();
  });
}

// Gallery Filters
function initGalleryFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');
  
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Update active button
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      
      const filter = btn.dataset.filter;
      
      // Filter items
      galleryItems.forEach(item => {
        if (filter === 'all' || item.dataset.category === filter) {
          item.style.display = 'block';
          setTimeout(() => {
            item.style.opacity = '1';
            item.style.transform = 'scale(1)';
          }, 50);
        } else {
          item.style.opacity = '0';
          item.style.transform = 'scale(0.8)';
          setTimeout(() => {
            item.style.display = 'none';
          }, 300);
        }
      });
    });
  });
}

// Form Handling
function initForm() {
  const form = document.getElementById('contact-form');
  const successMessage = document.querySelector('.form-success');
  
  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Get form data
    const formData = new FormData(form);
    const data = Object.fromEntries(formData);
    
    // Basic validation
    let isValid = true;
    const name = document.getElementById('name');
    const email = document.getElementById('email');
    const message = document.getElementById('message');
    
    // Reset errors
    document.querySelectorAll('.form-group input, .form-group textarea').forEach(el => {
      el.style.borderColor = '';
    });
    
    if (!data.name || data.name.trim() === '') {
      name.style.borderColor = '#e74c3c';
      isValid = false;
    }
    
    if (!data.email || !isValidEmail(data.email)) {
      email.style.borderColor = '#e74c3c';
      isValid = false;
    }
    
    if (!data.message || data.message.trim() === '') {
      message.style.borderColor = '#e74c3c';
      isValid = false;
    }
    
    if (isValid) {
      // Show success message
      form.reset();
      successMessage.classList.add('show');
      
      // Hide success message after 5 seconds
      setTimeout(() => {
        successMessage.classList.remove('show');
      }, 5000);
      
      // Here you would typically send the data to a server
      console.log('Form data:', data);
    }
  });
}

function isValidEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});
