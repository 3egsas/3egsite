/**
 * 3EG S.A.S. - Lógica de Interacción Técnica
 * Control de Carrusel Multi-Producto, Captura de Leads y Navegación
 */

document.addEventListener('DOMContentLoaded', () => {
  initShowcaseCarousel();
  initProtectedEmails();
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
 * Reconstruye el correo corporativo en tiempo de ejecución para evitar
 * que bots recolectores (scrapers) extraigan la dirección del código fuente.
 */
function getCorporateEmail() {
  const codes = [99, 111, 110, 116, 97, 99, 116, 111, 64, 51, 101, 103, 46, 99, 111];
  return String.fromCharCode(...codes);
}

function initProtectedEmails() {
  const email = getCorporateEmail();
  document.querySelectorAll('[data-protected-email]').forEach((link) => {
    link.setAttribute('href', `mailto:${email}`);
    const label = link.querySelector('[data-email-text]');
    if (label) {
      label.textContent = email;
    }
  });
}

/**
 * Manejo del Formulario de Captura de Clientes & Contacto Técnico
 */
function initContactForm() {
  const form = document.getElementById('lead-contact-form');
  const alertBox = document.getElementById('form-status-alert');
  const submitBtn = document.getElementById('contact-submit-btn');

  if (!form) return;

  const loadedAt = Date.now();
  const requiredInputs = form.querySelectorAll('[required]');

  requiredInputs.forEach((input) => {
    input.addEventListener('blur', () => {
      if (input.value && !input.checkValidity()) {
        input.setAttribute('aria-invalid', 'true');
      }
    });
    input.addEventListener('input', () => {
      if (input.checkValidity()) {
        input.removeAttribute('aria-invalid');
      }
    });
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    if (!form.checkValidity()) {
      const firstInvalid = form.querySelector(':invalid');
      if (firstInvalid) {
        firstInvalid.setAttribute('aria-invalid', 'true');
        firstInvalid.focus();
      }
      return;
    }

    const formData = new FormData(form);

    // Filtro anti-bots: campo honeypot oculto o envío automatizado instantáneo (<1.5s)
    if (formData.get('_honey') || Date.now() - loadedAt < 1500) {
      form.reset();
      return;
    }

    const targetEmail = getCorporateEmail();
    // ponytail: FormSubmit requiere 1 clic de activación en el primer envío real desde 3eg.co
    const endpoint = `https://formsubmit.co/ajax/${encodeURIComponent(targetEmail)}`;

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = 'Enviando...';
    }

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: formData
      });
      const result = await response.json().catch(() => ({}));
      const isSuccess = response.ok && result.success !== 'false' && result.success !== false;

      if (!isSuccess) {
        throw new Error(result.message || 'No se pudo completar el envío automático.');
      }

      if (alertBox) {
        alertBox.className = 'form-status-alert success';
        alertBox.textContent = 'Solicitud enviada correctamente. Nuestro equipo de ingeniería responderá a su correo corporativo en menos de 24 horas hábiles.';
      }
      form.reset();
    } catch (err) {
      if (alertBox) {
        const subject = encodeURIComponent(`Solicitud técnica: ${formData.get('interest') || '3EG'}`);
        const body = encodeURIComponent(
          `Nombre: ${formData.get('name') || ''}\n` +
          `Empresa: ${formData.get('company') || 'No especificada'}\n` +
          `Correo: ${formData.get('email') || ''}\n` +
          `Interés: ${formData.get('interest') || ''}\n\n` +
          `${formData.get('message') || ''}`
        );

        alertBox.className = 'form-status-alert error';
        alertBox.textContent = 'No fue posible conectar con el servidor de envíos en este momento. Puede ';
        const fallbackLink = document.createElement('a');
        fallbackLink.href = `mailto:${targetEmail}?subject=${subject}&body=${body}`;
        fallbackLink.style.fontWeight = '700';
        fallbackLink.style.textDecoration = 'underline';
        fallbackLink.textContent = 'enviar su consulta directamente desde su cliente de correo aquí';
        alertBox.appendChild(fallbackLink);
        alertBox.appendChild(document.createTextNode('.'));
      }
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Enviar Solicitud';
      }
    }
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
