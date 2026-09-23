/**
 * 3EG S.A.S. - Lógica de Interacción Técnica
 * Control de Carrusel Multi-Producto, Captura de Leads y Navegación
 */

document.addEventListener('DOMContentLoaded', () => {
  initShowcaseCarousel();
  initContactForm();
  initMobileMenu();
});

/**
 * Control del Carrusel Técnico Multi-Producto
 */
function initShowcaseCarousel() {
  const tabs = document.querySelectorAll('.showcase-tab-btn');
  const slides = document.querySelectorAll('.showcase-slide');
  const prevBtn = document.getElementById('carousel-prev');
  const nextBtn = document.getElementById('carousel-next');
  const counterCurrent = document.getElementById('carousel-current');
  const counterTotal = document.getElementById('carousel-total');

  if (!slides.length) return;

  let currentIndex = 0;
  const totalSlides = slides.length;

  if (counterTotal) {
    counterTotal.textContent = String(totalSlides).padStart(2, '0');
  }

  function goToSlide(index) {
    if (index < 0) index = totalSlides - 1;
    if (index >= totalSlides) index = 0;

    currentIndex = index;

    // Actualizar diapositivas
    slides.forEach((slide, i) => {
      slide.classList.toggle('active', i === currentIndex);
    });

    // Actualizar tabs
    tabs.forEach((tab, i) => {
      tab.classList.toggle('active', i === currentIndex);
    });

    // Actualizar contador
    if (counterCurrent) {
      counterCurrent.textContent = String(currentIndex + 1).padStart(2, '0');
    }
  }

  // Eventos en pestañas
  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const targetIndex = parseInt(tab.dataset.slideIndex, 10);
      if (!isNaN(targetIndex)) {
        goToSlide(targetIndex);
      }
    });
  });

  // Flechas de navegación
  if (prevBtn) {
    prevBtn.addEventListener('click', () => goToSlide(currentIndex - 1));
  }
  if (nextBtn) {
    nextBtn.addEventListener('click', () => goToSlide(currentIndex + 1));
  }

  // Navegación con teclado dentro de la sección
  const showcaseSection = document.getElementById('showcase');
  if (showcaseSection) {
    showcaseSection.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') goToSlide(currentIndex - 1);
      if (e.key === 'ArrowRight') goToSlide(currentIndex + 1);
    });
  }
}

/**
 * Manejo del Formulario de Captura de Clientes & Contacto Técnico
 */
function initContactForm() {
  const form = document.getElementById('lead-contact-form');
  const alertBox = document.getElementById('form-status-alert');

  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('contact-name')?.value.trim() || '';
    const email = document.getElementById('contact-email')?.value.trim() || '';
    const company = document.getElementById('contact-company')?.value.trim() || '';
    const interest = document.getElementById('contact-interest')?.value || '';
    const message = document.getElementById('contact-message')?.value.trim() || '';

    if (!name || !email) {
      alert('Por favor complete su nombre y correo corporativo.');
      return;
    }

    // Mensaje estructurado para WhatsApp
    const waText = encodeURIComponent(
      `Hola equipo de 3EG,\n\n` +
      `Me contacto desde la web oficial.\n` +
      `*Nombre:* ${name}\n` +
      `*Empresa:* ${company || 'No especificada'}\n` +
      `*Correo:* ${email}\n` +
      `*Interés:* ${interest}\n` +
      `*Mensaje:* ${message || 'Solicito más información técnica.'}`
    );

    const waUrl = `https://wa.me/573057002124?text=${waText}`;

    // Mostrar feedback visual
    if (alertBox) {
      alertBox.className = 'form-status-alert success';
      alertBox.innerHTML = `
        <strong>Solicitud recibida.</strong> Nos pondremos en contacto a la brevedad.<br>
        También puede <a href="${waUrl}" target="_blank" rel="noopener noreferrer" style="color: #065f46; font-weight:700; text-decoration: underline;">iniciar chat directo en WhatsApp con estos datos aquí ↗</a>.
      `;
    }

    form.reset();
  });
}

/**
 * Menú móvil
 */
function initMobileMenu() {
  const toggleBtn = document.getElementById('mobile-menu-toggle');
  const navLinks = document.querySelector('.nav-links');

  if (!toggleBtn || !navLinks) return;

  toggleBtn.addEventListener('click', () => {
    const isOpen = navLinks.style.display === 'flex';
    navLinks.style.display = isOpen ? 'none' : 'flex';
    if (!isOpen) {
      navLinks.style.flexDirection = 'column';
      navLinks.style.position = 'absolute';
      navLinks.style.top = '72px';
      navLinks.style.left = '0';
      navLinks.style.width = '100%';
      navLinks.style.backgroundColor = '#ffffff';
      navLinks.style.padding = '20px 24px';
      navLinks.style.borderBottom = '1px solid #e2e8f0';
      navLinks.style.boxShadow = '0 10px 15px -3px rgba(0,0,0,0.1)';
    }
  });

  // Cerrar al hacer clic en un enlace en móvil
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      if (window.innerWidth <= 768) {
        navLinks.style.display = 'none';
      }
    });
  });
}
