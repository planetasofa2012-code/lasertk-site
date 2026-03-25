// ==========================================================================
// ЛАЗЕР ТК — Main JavaScript
// ==========================================================================

// --- Хедер: тень при скролле ---
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
  if (window.scrollY > 20) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
});

// --- Мобильное меню ---
function toggleMenu() {
  const mobileNav = document.getElementById('mobileNav');
  const burger = document.getElementById('burger');
  mobileNav.classList.toggle('open');
  burger.classList.toggle('active');
}

// --- Анимация появления элементов (Intersection Observer) ---
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const fadeObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      fadeObserver.unobserve(entry.target);
    }
  });
}, observerOptions);

document.querySelectorAll('.fade-up').forEach(el => {
  fadeObserver.observe(el);
});

// --- Маска телефона ---
function initPhoneMask(input) {
  if (!input) return;

  input.addEventListener('input', function(e) {
    let value = e.target.value.replace(/\D/g, '');

    if (value.startsWith('7') || value.startsWith('8')) {
      value = value.substring(1);
    }

    let formatted = '+7';
    if (value.length > 0) formatted += ' (' + value.substring(0, 3);
    if (value.length > 3) formatted += ') ' + value.substring(3, 6);
    if (value.length > 6) formatted += '-' + value.substring(6, 8);
    if (value.length > 8) formatted += '-' + value.substring(8, 10);

    e.target.value = formatted;
  });

  input.addEventListener('focus', function(e) {
    if (!e.target.value) {
      e.target.value = '+7';
    }
  });
}

// Инициализация масок
document.querySelectorAll('[data-phone-mask]').forEach(initPhoneMask);

// --- Отслеживание заказа ---
const SUPABASE_URL = 'https://zbcwwhokslsngzdckxgp.supabase.co';
const SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InpiY3d3aG9rc2xzbmd6ZGNreGdwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDI5MDA3MTcsImV4cCI6MjA1ODQ3NjcxN30.V3OLUPF6ZCVp-BOsvf1_B5dOp_VbfgDQvjPTobjiR_M';

// Маппинг статусы → этапы прогресс-бара
const STATUS_MAP = {
  'Принят': 1,
  'Расчёт': 2, 'Расчет': 2, 'В очереди': 2, 'Согласуется': 2,
  'Проектируется': 3, 'Режется лазером': 3, 'Собирается': 3, 'На контроле': 3,
  'Готов': 4,
  'Сдан': 5, 'Отправлен': 5
};

const STEP_NAMES = ['Заявка', 'Расчёт', 'Производство', 'Готов', 'Выдан'];

async function checkOrderStatus() {
  const orderInput = document.getElementById('orderNumber');
  const phoneInput = document.getElementById('phoneNumber');
  const resultDiv = document.getElementById('trackingResult');
  const errorDiv = document.getElementById('trackingError');

  if (!orderInput || !phoneInput) return;

  const orderNumber = orderInput.value.trim();
  const phone = phoneInput.value.replace(/\D/g, '');

  if (!orderNumber) {
    showError('Введите номер заказа');
    return;
  }

  // Запрос к Supabase
  const btn = document.getElementById('trackingBtn');
  const btnText = btn.textContent;
  btn.textContent = 'Проверяем...';
  btn.disabled = true;

  try {
    let url = `${SUPABASE_URL}/rest/v1/orders_public?order_number=eq.${orderNumber}`;
    if (phone.length >= 10) {
      const normalizedPhone = '+7' + phone.slice(-10);
      url += `&phone=eq.${encodeURIComponent(normalizedPhone)}`;
    }

    const response = await fetch(url, {
      headers: {
        'apikey': SUPABASE_KEY,
        'Authorization': `Bearer ${SUPABASE_KEY}`
      }
    });

    const data = await response.json();

    if (data.length === 0) {
      showError('Заказ не найден. Проверьте номер и телефон.');
      if (resultDiv) resultDiv.style.display = 'none';
    } else {
      const order = data[0];
      displayOrderResult(order);
      if (errorDiv) errorDiv.style.display = 'none';
    }
  } catch (err) {
    showError('Ошибка связи с сервером. Попробуйте позже.');
    console.error(err);
  } finally {
    btn.textContent = btnText;
    btn.disabled = false;
  }
}

function showError(msg) {
  const errorDiv = document.getElementById('trackingError');
  if (errorDiv) {
    errorDiv.textContent = msg;
    errorDiv.style.display = 'block';
  }
}

function displayOrderResult(order) {
  const resultDiv = document.getElementById('trackingResult');
  if (!resultDiv) return;

  const step = STATUS_MAP[order.status] || 1;

  // Построить прогресс
  let stepsHtml = '';
  STEP_NAMES.forEach((name, i) => {
    const stepNum = i + 1;
    let cls = '';
    if (stepNum < step) cls = 'completed';
    if (stepNum === step) cls = 'active';
    stepsHtml += `
      <div class="progress-step ${cls}">
        <div class="progress-step-dot"></div>
        <div class="progress-step-label">${name}</div>
      </div>`;
  });

  resultDiv.innerHTML = `
    <div class="order-info-card">
      <h3>${order.client_name || 'Заказ'}</h3>
      <div class="order-number">Заказ №${order.order_number}</div>

      <div class="progress-steps">${stepsHtml}</div>

      <div class="order-details">
        <div class="order-detail-item">
          <label>Статус</label>
          <p>${order.status || '—'}</p>
        </div>
        <div class="order-detail-item">
          <label>Дата заказа</label>
          <p>${order.date_order ? new Date(order.date_order).toLocaleDateString('ru-RU') : '—'}</p>
        </div>
        <div class="order-detail-item">
          <label>Срок</label>
          <p>${order.date_deadline ? new Date(order.date_deadline).toLocaleDateString('ru-RU') : '—'}</p>
        </div>
        <div class="order-detail-item">
          <label>Готов</label>
          <p>${order.is_done ? '✅ Да' : '⏳ В работе'}</p>
        </div>
      </div>
    </div>`;
  resultDiv.style.display = 'block';
}

// --- Активная страница в навигации ---
(function highlightCurrentPage() {
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav a, .nav-dropdown > a').forEach(link => {
    const href = link.getAttribute('href');
    if (href && href.includes(currentPage)) {
      link.classList.add('active');
    }
  });
})();
