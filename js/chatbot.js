// ==========================================================================
// ЛАЗЕР ТК — ИИ-Консультант (Чат-бот)
// База знаний по продукции/услугам + проверка статуса заказа
// ==========================================================================

(function() {
  'use strict';

  // --- База знаний ---
  const KNOWLEDGE_BASE = {
    greeting: {
      patterns: ['привет', 'здравствуйте', 'добрый день', 'добрый вечер', 'доброе утро', 'хай', 'hello', 'hi'],
      response: 'Здравствуйте! 👋 Я виртуальный помощник Лазер ТК. Могу рассказать о наших штанцформах, услугах, материалах или проверить статус вашего заказа. Чем могу помочь?'
    },

    // Продукция
    shtantsformy: {
      patterns: ['штанцформ', 'штамп', 'вырубн', 'штанц', 'вырубка', 'высечк'],
      response: '🔧 <b>Штанцформы / Вырубные штампы:</b>\n\n• <b>Для бумаги/картона</b> — плоские штанцформы для тигельных и плоскопечатных прессов\n• <b>Для гофрокартона</b> — штампы для прокатных (ротационных) высекальных прессов\n• <b>Для пакетов «Майка»</b> — прорубка ручек в полиэтиленовых пакетах\n• <b>Для пластика</b> — вырубка пластика толщиной до 2 мм\n\nИзготавливаем из высококачественных материалов на современном оборудовании. С 1999 года в отрасли!\n\n<a href="shtantsformy.html">Подробнее о штанцформах →</a>'
    },

    bumaga: {
      patterns: ['бумаг', 'картон', 'тигель', 'плоскопечат'],
      response: '📄 <b>Штанцформы для бумаги/картона:</b>\n\nПлоские штанцформы для вырубки и высечки из тонких листовых материалов на тигельных и плоскопечатных прессах.\n\nПодходят для:\n• Упаковка из картона\n• Этикетки и ценники\n• Папки и конверты\n• POS-материалы\n\n📞 Для расчёта: <a href="tel:+73833120470">+7 (383) 312-04-70</a>'
    },

    gofra: {
      patterns: ['гофр', 'гофрокартон', 'прокатн', 'ротацион'],
      response: '📦 <b>Штанцформы для гофрокартона:</b>\n\nШтампы для вырубки упаковки из гофрокартона на прокатных (ротационных) высекальных прессах.\n\nИзготавливаем:\n• Для трёхслойного гофрокартона\n• Для пятислойного гофрокартона\n• Лотки, коробки, транспортная тара\n\n📞 Для расчёта: <a href="tel:+73833120470">+7 (383) 312-04-70</a>'
    },

    plastik: {
      patterns: ['пластик', 'пвх', 'полимер'],
      response: '🧊 <b>Штанцформы для пластика:</b>\n\nИзготавливаем из специально разработанных ножей для вырубки пластика толщиной до 2 мм.\n\nПрименение:\n• Блистерная упаковка\n• ПЭТ-контейнеры\n• Пластиковые карты\n• Рекламные изделия\n\n📞 Для расчёта: <a href="tel:+73833120470">+7 (383) 312-04-70</a>'
    },

    mayка: {
      patterns: ['майка', 'пакет', 'ручк', 'полиэтилен'],
      response: '🛍️ <b>Штампы для пакетов «Майка»:</b>\n\nСпециализированные штампы для прорубки ручек в полиэтиленовых пакетах типа «Майка».\n\n📞 Для расчёта: <a href="tel:+73833120470">+7 (383) 312-04-70</a>'
    },

    // Услуги
    uslugi: {
      patterns: ['услуг', 'сервис', 'делает', 'можете', 'предлага'],
      response: '⚡ <b>Наши услуги:</b>\n\n• <b>Производство штанцформ</b> — все типы вырубных штампов\n• <b>Проектирование упаковки</b> — от идеи до чертежа\n• <b>Лазерная резка</b> — фанера, пластик, металл, макеты\n• <b>Ремонт штанцформ</b> — замена ножей, доработка\n• <b>Биговальные контрматрицы</b> — проектирование и производство\n• <b>Доработка штанцформ</b> — дорезка, монтаж/демонтаж\n\n<a href="uslugi.html">Подробнее об услугах →</a>'
    },

    proektirovanie: {
      patterns: ['проектиров', 'разработ', 'конструкц', 'дизайн упаковки', 'чертёж', 'чертеж'],
      response: '📐 <b>Проектирование упаковки:</b>\n\nРазработка конструкции упаковки — от идеи до готового чертежа с учётом технологических требований вырубки.\n\n• Разработка новых конструкций\n• Адаптация существующих\n• Оптимизация раскладки на листе\n\n<a href="uslugi.html#proektirovanie">Подробнее →</a>'
    },

    lazer: {
      patterns: ['лазер', 'резк', 'фане', 'макет'],
      response: '🔥 <b>Лазерная резка:</b>\n\n• Резка макетов упаковки для утверждения\n• Лазерная резка фанеры\n• Резка пластика\n• Резка металла\n\nТочная резка на современном оборудовании.\n\n<a href="uslugi.html#lazernaya-rezka">Подробнее →</a>'
    },

    // Материалы
    materialy: {
      patterns: ['материал', 'расходн', 'комплектующ'],
      response: '🛠️ <b>Расходные материалы для вырубки:</b>\n\n• <b>Биговальные каналы</b> — оригинальные и совместимые\n• <b>Пертинаксовые контрматрицы</b> — тиражестойкость до 1500 тыс. листов\n• <b>Приправочная лента</b> — различной толщины\n• <b>Пробойники</b> — стандартные и нестандартные\n• <b>Линейки для штампов</b> — вырубные и биговальные\n• <b>Фанера</b> — специальная для штанцформ\n\n<a href="materialy.html">Каталог материалов →</a>'
    },

    kanaly: {
      patterns: ['канал', 'биговал'],
      response: '📏 <b>Биговальные каналы:</b>\n\nКаналы для биговки различных типов материалов. Предлагаем оригинальные и совместимые варианты.\n\n<a href="materialy.html#kanaly">Подробнее →</a>'
    },

    kontrmatritsy: {
      patterns: ['контрматриц', 'пертинакс', 'матриц'],
      response: '🔩 <b>Пертинаксовые контрматрицы:</b>\n\nТиражестойкость выше, чем у обычных биговальных матриц — до 350–1500 тыс. листов. Удобство монтажа.\n\n<a href="materialy.html#kontrmatritsy">Подробнее →</a>'
    },

    // Цены
    tseny: {
      patterns: ['цен', 'стоимост', 'сколько', 'прайс', 'расчёт', 'расчет', 'почём', 'дорого', 'бюджет'],
      response: '💰 <b>Стоимость штанцформ:</b>\n\nСтоимость рассчитывается индивидуально и зависит от:\n• Размеров штанцформы\n• Сложности контура\n• Типа вырубаемого материала\n• Тиража\n\nДля расчёта свяжитесь с менеджерами:\n📞 <a href="tel:+73833120470">+7 (383) 312-04-70</a>\n💬 <a href="https://wa.me/79231877904">WhatsApp</a>\n\n<a href="tseny.html">Страница цен →</a>'
    },

    // Контакты
    kontakty: {
      patterns: ['контакт', 'адрес', 'где вы', 'находит', 'телефон', 'как связ', 'позвон', 'написат', 'email', 'почт'],
      response: '📍 <b>Наши контакты:</b>\n\n📞 Телефон: <a href="tel:+73833120470">+7 (383) 312-04-70</a>\n💬 WhatsApp: <a href="https://wa.me/79231877904">+7-923-187-79-04</a>\n✉️ Telegram: <a href="https://t.me/lasertk">@lasertk</a>\n📧 Email: <a href="mailto:info@silaz.ru">info@silaz.ru</a>\n\n🏭 Адрес: г. Новосибирск, Бердское шоссе 61/2, к.1\n\n<a href="kontakty.html">Страница контактов →</a>'
    },

    // Доставка
    dostavka: {
      patterns: ['доставк', 'доставляет', 'регион', 'отправ', 'получ'],
      response: '🚚 <b>Доставка:</b>\n\nДоставляем штанцформы по всей России!\n\n• Транспортные компании\n• Курьерская доставка\n• Самовывоз из Новосибирска\n\nДля уточнения сроков и стоимости доставки:\n📞 <a href="tel:+73833120470">+7 (383) 312-04-70</a>'
    },

    // Сроки
    sroki: {
      patterns: ['срок', 'быстр', 'долго', 'когда', 'дней', 'неделю'],
      response: '⏱️ <b>Сроки изготовления:</b>\n\nСроки зависят от сложности заказа и загруженности производства. Обычно:\n\n• Простые штампы: 3–5 рабочих дней\n• Средней сложности: 5–7 рабочих дней\n• Сложные/крупные: 7–14 рабочих дней\n\nТочные сроки — после расчёта заказа.\n📞 <a href="tel:+73833120470">+7 (383) 312-04-70</a>'
    },

    // О компании
    about: {
      patterns: ['о компании', 'о вас', 'кто вы', 'история', 'опыт', 'лет'],
      response: '🏭 <b>О компании Лазер ТК:</b>\n\nМы работаем с <b>1999 года</b> — более 25 лет в отрасли!\n\n✅ Высококачественные расходные материалы\n✅ Точное современное оборудование\n✅ Опытные мастера\n✅ Технологическая поддержка клиентов\n✅ Доставка по всей России\n\nНам доверяют лидеры полиграфической отрасли региона.'
    },

    // Заказ
    zakaz: {
      patterns: ['заказ', 'оформ', 'купить', 'приобрест', 'заявк'],
      response: '📋 <b>Как сделать заказ:</b>\n\n1️⃣ Свяжитесь с нами и опишите задачу\n2️⃣ Мы подготовим расчёт\n3️⃣ Согласование и проектирование\n4️⃣ Изготовление штанцформы\n5️⃣ Контроль качества и отправка\n\n📞 <a href="tel:+73833120470">+7 (383) 312-04-70</a>\n💬 <a href="https://wa.me/79231877904">WhatsApp</a>\n✉️ <a href="https://t.me/lasertk">Telegram</a>'
    },

    // Качество
    kachestvo: {
      patterns: ['качеств', 'гарант', 'надёжн', 'надежн'],
      response: '⭐ <b>Наше качество:</b>\n\n• <b>Стабильно высокое качество</b> каждого штампа\n• <b>Точные сроки</b> — вы начнёте вырубку вовремя\n• <b>Техподдержка</b> — поможем с настройкой\n• <b>Нас рекомендуют</b> лидеры полиграфической отрасли региона'
    },

    // Статус заказа
    tracking: {
      patterns: ['статус', 'отслед', 'трекинг', 'где мой заказ', 'готов ли', 'track'],
      response: '📦 <b>Проверка статуса заказа:</b>\n\nВы можете проверить статус прямо здесь! Напишите:\n<code>заказ НОМЕР</code>\n\nНапример: <code>заказ 26a5271</code>\n\nНомер заказа указан в вашем договоре или накладной.\n\nИли перейдите на <a href="tracking.html">страницу отслеживания →</a>'
    },

    // Ремонт
    remont: {
      patterns: ['ремонт', 'поломк', 'сломал', 'замен'],
      response: '🔧 <b>Ремонт штанцформ:</b>\n\n• Замена вышедших из строя ножей\n• Производство запасных комплектов\n• Монтаж и демонтаж элементов\n• Дорезка и доработка существующих штампов\n\n📞 <a href="tel:+73833120470">+7 (383) 312-04-70</a>'
    },

    // Работы
    raboty: {
      patterns: ['работ', 'портфолио', 'пример', 'образц'],
      response: '📸 <b>Наши работы:</b>\n\nПосмотрите примеры наших штанцформ:\n\n• Штанцформа для вырубки пазлов\n• Вырубной штамп для ценников с европодвесом\n• Упаковка со скруглённым сгибом\n• Штанцформа для пластика 2 мм\n• Лоток из трёхслойного гофрокартона\n• Декор национальной бурятской одежды\n\n<a href="nashi-raboty.html">Смотреть все работы →</a>'
    }
  };

  // --- Быстрые кнопки ---
  const QUICK_ACTIONS = [
    { label: '🔧 Штанцформы', text: 'Расскажите о штанцформах' },
    { label: '💰 Цены', text: 'Какие цены?' },
    { label: '📦 Статус заказа', text: 'Проверить статус заказа' },
    { label: '📞 Контакты', text: 'Ваши контакты' }
  ];

  // --- Supabase ---
  const SUPABASE_URL = 'https://zbcwwhokslsngzdckxgp.supabase.co';
  const SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InpiY3d3aG9rc2xzbmd6ZGNreGdwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDI5MDA3MTcsImV4cCI6MjA1ODQ3NjcxN30.V3OLUPF6ZCVp-BOsvf1_B5dOp_VbfgDQvjPTobjiR_M';

  // --- Создание виджета ---
  function createChatWidget() {
    const widget = document.createElement('div');
    widget.id = 'ai-chat-widget';
    widget.innerHTML = `
      <button class="chat-fab" id="chatFab" title="ИИ-Консультант">
        <svg class="chat-fab-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
          <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14H6l-2 2V4h16v12z"/>
          <circle cx="8" cy="10" r="1.2"/>
          <circle cx="12" cy="10" r="1.2"/>
          <circle cx="16" cy="10" r="1.2"/>
        </svg>
        <svg class="chat-fab-close" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
          <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/>
        </svg>
        <span class="chat-fab-pulse"></span>
      </button>

      <div class="chat-window" id="chatWindow">
        <div class="chat-header">
          <div class="chat-header-info">
            <div class="chat-avatar">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width="22" height="22">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/>
              </svg>
            </div>
            <div>
              <div class="chat-header-title">ИИ-Консультант</div>
              <div class="chat-header-status">Лазер ТК · Онлайн</div>
            </div>
          </div>
          <button class="chat-header-close" onclick="toggleChat()">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
              <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/>
            </svg>
          </button>
        </div>

        <div class="chat-messages" id="chatMessages"></div>

        <div class="chat-quick-actions" id="chatQuickActions">
          ${QUICK_ACTIONS.map(a => `<button class="chat-quick-btn" onclick="sendQuickAction('${a.text}')">${a.label}</button>`).join('')}
        </div>

        <div class="chat-input-area">
          <input type="text" class="chat-input" id="chatInput" placeholder="Напишите вопрос..." autocomplete="off">
          <button class="chat-send-btn" id="chatSendBtn" onclick="sendMessage()">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
              <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/>
            </svg>
          </button>
        </div>
      </div>
    `;
    document.body.appendChild(widget);

    // Обработчики
    document.getElementById('chatFab').addEventListener('click', toggleChat);
    document.getElementById('chatInput').addEventListener('keypress', function(e) {
      if (e.key === 'Enter') sendMessage();
    });

    // Приветствие с задержкой
    setTimeout(() => {
      addBotMessage('Здравствуйте! 👋 Я виртуальный помощник <b>Лазер ТК</b>. Чем могу помочь?\n\nМогу рассказать о штанцформах, услугах, ценах или проверить статус вашего заказа.');
    }, 500);
  }

  // --- Переключение чата ---
  window.toggleChat = function() {
    const widget = document.getElementById('ai-chat-widget');
    widget.classList.toggle('open');
  };

  // --- Быстрые действия ---
  window.sendQuickAction = function(text) {
    const input = document.getElementById('chatInput');
    input.value = text;
    sendMessage();
  };

  // --- Отправка сообщения ---
  window.sendMessage = function() {
    const input = document.getElementById('chatInput');
    const text = input.value.trim();
    if (!text) return;

    addUserMessage(text);
    input.value = '';

    // Скрыть быстрые действия
    const quickActions = document.getElementById('chatQuickActions');
    if (quickActions) quickActions.style.display = 'none';

    // Имитация задержки «печатает»
    showTyping();

    setTimeout(async () => {
      hideTyping();
      const response = await getResponse(text);
      addBotMessage(response);
    }, 600 + Math.random() * 800);
  };

  // --- Получение ответа ---
  async function getResponse(text) {
    const lower = text.toLowerCase();

    // Проверка статуса заказа: «заказ НОМЕР»
    const orderMatch = lower.match(/заказ\s+([a-zа-яёa-z0-9]+)/i) || lower.match(/^([a-z0-9]{5,})$/i);
    if (orderMatch) {
      return await checkOrder(orderMatch[1]);
    }

    // Поиск по базе знаний
    let bestMatch = null;
    let bestScore = 0;

    for (const [key, entry] of Object.entries(KNOWLEDGE_BASE)) {
      for (const pattern of entry.patterns) {
        if (lower.includes(pattern)) {
          const score = pattern.length;
          if (score > bestScore) {
            bestScore = score;
            bestMatch = entry;
          }
        }
      }
    }

    if (bestMatch) {
      return bestMatch.response;
    }

    // Ответ по умолчанию
    return 'Я пока не могу ответить на этот вопрос, но наши специалисты с удовольствием помогут! 😊\n\n📞 <a href="tel:+73833120470">+7 (383) 312-04-70</a>\n💬 <a href="https://wa.me/79231877904">WhatsApp</a>\n✉️ <a href="https://t.me/lasertk">Telegram</a>\n\nИли задайте другой вопрос — я знаю многое о наших штанцформах, услугах и материалах!';
  }

  // --- Проверка статуса заказа ---
  async function checkOrder(orderNumber) {
    try {
      const url = `${SUPABASE_URL}/rest/v1/orders_public?order_number=eq.${orderNumber}`;
      const response = await fetch(url, {
        headers: {
          'apikey': SUPABASE_KEY,
          'Authorization': `Bearer ${SUPABASE_KEY}`
        }
      });
      const data = await response.json();

      if (data.length === 0) {
        return `❌ Заказ <b>«${orderNumber}»</b> не найден.\n\nПроверьте номер — он указан в договоре или накладной.\n\nИли перейдите на <a href="tracking.html">страницу отслеживания</a> для подробного поиска.`;
      }

      const order = data[0];
      const statusEmoji = {
        'Принят': '📋',
        'Расчёт': '🧮', 'Расчет': '🧮',
        'В очереди': '⏳', 'Согласуется': '🤝',
        'Проектируется': '📐', 'Режется лазером': '🔥',
        'Собирается': '🔧', 'На контроле': '✅',
        'Готов': '✅', 'Сдан': '📦', 'Отправлен': '🚚'
      };

      const emoji = statusEmoji[order.status] || '📋';
      let msg = `${emoji} <b>Заказ №${order.order_number}</b>\n\n`;
      msg += `<b>Статус:</b> ${order.status || '—'}\n`;
      if (order.client_name) msg += `<b>Клиент:</b> ${order.client_name}\n`;
      if (order.date_order) msg += `<b>Дата заказа:</b> ${new Date(order.date_order).toLocaleDateString('ru-RU')}\n`;
      if (order.date_deadline) msg += `<b>Срок:</b> ${new Date(order.date_deadline).toLocaleDateString('ru-RU')}\n`;
      msg += `<b>Готов:</b> ${order.is_done ? '✅ Да' : '⏳ В работе'}\n`;
      msg += `\n<a href="tracking.html">Подробнее на странице отслеживания →</a>`;

      return msg;
    } catch (err) {
      return '⚠️ Не удалось проверить статус. Попробуйте позже или позвоните:\n📞 <a href="tel:+73833120470">+7 (383) 312-04-70</a>';
    }
  }

  // --- UI-функции ---
  function addUserMessage(text) {
    const container = document.getElementById('chatMessages');
    const msg = document.createElement('div');
    msg.className = 'chat-message user';
    msg.innerHTML = `<div class="chat-bubble user">${escapeHtml(text)}</div>`;
    container.appendChild(msg);
    scrollToBottom();
  }

  function addBotMessage(html) {
    const container = document.getElementById('chatMessages');
    const msg = document.createElement('div');
    msg.className = 'chat-message bot';
    msg.innerHTML = `<div class="chat-bubble bot">${html.replace(/\n/g, '<br>')}</div>`;
    container.appendChild(msg);
    scrollToBottom();
  }

  function showTyping() {
    const container = document.getElementById('chatMessages');
    const typing = document.createElement('div');
    typing.className = 'chat-message bot';
    typing.id = 'typingIndicator';
    typing.innerHTML = `<div class="chat-bubble bot typing-dots"><span></span><span></span><span></span></div>`;
    container.appendChild(typing);
    scrollToBottom();
  }

  function hideTyping() {
    const el = document.getElementById('typingIndicator');
    if (el) el.remove();
  }

  function scrollToBottom() {
    const container = document.getElementById('chatMessages');
    setTimeout(() => { container.scrollTop = container.scrollHeight; }, 50);
  }

  function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }

  // --- Инициализация ---
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', createChatWidget);
  } else {
    createChatWidget();
  }
})();
