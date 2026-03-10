(function() {
'use strict';

const WHATSAPP = '963915166502';
let lang = 'ar';

const texts = {
  website: { ar: 'تصميم مواقع', en: 'Website Design' },
  app: { ar: 'إنشاء تطبيقات', en: 'App Development' },
  cards: { ar: 'كروت عمل', en: 'Business Cards' },
  qr: { ar: 'رموز QR', en: 'QR Codes' },
  systems: { ar: 'إنشاء منظومات', en: 'Systems' },
  surveys: { ar: 'استبيانات احترافية', en: 'Surveys' },
  delivery: {
    website: { ar: '48 ساعة', en: '48 Hours' },
    app: { ar: 'حسب المشروع', en: 'Based on Project' },
    cards: { ar: '12 ساعة', en: '12 Hours' },
    qr: { ar: '1 ساعة', en: '1 Hour' },
    systems: { ar: 'حسب المشروع', en: 'Based on Project' },
    surveys: { ar: 'حسب الأسئلة', en: 'Based on Questions' }
  },
  website_type: {
    simple: { ar: 'موقع بسيط', en: 'Simple Site' },
    interactive: { ar: 'موقع تفاعلي', en: 'Interactive Site' },
    full: { ar: 'موقع متكامل', en: 'Full Website' }
  },
  website_hosting: {
    with: { ar: 'مع خبر واستضافة', en: 'With Hosting' },
    without: { ar: 'بدون خبر واستضافة', en: 'Without Hosting' }
  },
  app_type: {
    full: { ar: 'تطبيق كامل', en: 'Full App' },
    web: { ar: 'تطبيق ويب', en: 'Web App' },
    ui: { ar: 'واجهة فقط', en: 'UI Only' }
  },
  card_style: {
    modern: { ar: 'مودرن', en: 'Modern' },
    classic: { ar: 'كلاسيكي', en: 'Classic' },
    custom: { ar: 'مخصص', en: 'Custom' }
  },
  qr_type: {
    url: { ar: 'رابط', en: 'URL' },
    data: { ar: 'بيانات', en: 'Data' }
  },
  survey_questions: {
    5: { ar: '1-5 أسئلة', en: '1-5 Questions' },
    10: { ar: '6-10 أسئلة', en: '6-10 Questions' },
    20: { ar: '11-20 سؤالاً', en: '11-20 Questions' },
    50: { ar: '21-50 سؤالاً', en: '21-50 Questions' },
    custom: { ar: 'أكثر من 50', en: '50+' }
  }
};

function t(key) {
  const parts = key.split('.');
  let obj = texts;
  for (const p of parts) {
    if (obj && obj[p]) obj = obj[p];
    else return key;
  }
  return obj && obj[lang] ? obj[lang] : key;
}

function setLang(newLang) {
  lang = newLang;
  const root = document.getElementById('html-root');
  root.lang = lang === 'ar' ? 'ar' : 'en';
  root.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.querySelectorAll('.lang-btn').forEach(b => b.classList.toggle('active', b.dataset.lang === lang));
  document.querySelectorAll('.service-tab').forEach(t => {
    const txt = t.querySelector('.tab-text');
    if (txt) txt.textContent = t.dataset[lang] || '';
  });
  document.querySelectorAll('[data-ar][data-en]').forEach(el => {
    if (!el.classList.contains('service-tab')) el.textContent = el.dataset[lang] || '';
  });
  document.querySelectorAll('[data-placeholder-ar][data-placeholder-en]').forEach(el => {
    el.placeholder = el.dataset[`placeholder${lang === 'ar' ? 'Ar' : 'En'}`] || '';
  });
  updateSummary();
}

function getSelectedService() {
  const tab = document.querySelector('.service-tab.active');
  return tab ? tab.dataset.service : 'website';
}

function getOrderData() {
  const svc = getSelectedService();
  let details = '';
  const opt = (name) => {
    const el = document.querySelector(`input[name="${name}"]:checked`);
    return el ? el.value : '';
  };
  if (svc === 'website') {
    details = `${t('website_type.' + opt('website_type'))} - ${t('website_hosting.' + opt('website_hosting'))}`;
  } else if (svc === 'app') {
    details = t('app_type.' + opt('app_type'));
  } else if (svc === 'cards') {
    details = t('card_style.' + opt('card_style'));
  } else if (svc === 'qr') {
    details = t('qr_type.' + opt('qr_type'));
  } else if (svc === 'systems') {
    details = document.querySelector('textarea[name="systems_desc"]')?.value || '-';
  } else if (svc === 'surveys') {
    const q = document.querySelector('select[name="survey_questions"]')?.value || '10';
    const st = document.querySelector('select[name="survey_type"]');
    const stVal = st?.options[st.selectedIndex]?.text || '';
    details = `${t('survey_questions.' + q)} - ${stVal}`;
  }
  return {
    service: t(svc),
    delivery: t('delivery.' + svc),
    details
  };
}

function updateSummary() {
  const data = getOrderData();
  const el = document.getElementById('summary-content');
  if (!el) return;
  el.innerHTML = `
    <strong>${lang === 'ar' ? 'الخدمة' : 'Service'}:</strong> ${data.service}<br>
    <strong>${lang === 'ar' ? 'التفاصيل' : 'Details'}:</strong> ${data.details}<br>
    <strong>${lang === 'ar' ? 'مدة التسليم' : 'Delivery'}:</strong> ${data.delivery}
  `;
}

function openModal() {
  const m = document.getElementById('modal');
  m.classList.add('open');
  m.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  updateSummary();
}

function closeModal() {
  const m = document.getElementById('modal');
  m.classList.remove('open');
  m.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

function switchPanel(service) {
  document.querySelectorAll('.service-tab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.service-panel').forEach(p => p.classList.remove('active'));
  const tab = document.querySelector(`.service-tab[data-service="${service}"]`);
  const panel = document.querySelector(`.service-panel[data-panel="${service}"]`);
  if (tab) tab.classList.add('active');
  if (panel) panel.classList.add('active');
  document.querySelectorAll('.service-tab .tab-text').forEach(tabEl => {
    const t = tabEl.closest('.service-tab');
    if (t) tabEl.textContent = t.dataset[lang] || '';
  });
  updateSummary();
}

function showToast() {
  const toast = document.getElementById('toast');
  const txt = document.querySelector('.toast-text');
  if (txt) txt.textContent = lang === 'ar' ? 'تم إرسال طلبك بنجاح! سنتواصل معك خلال 24 ساعة.' : 'Your order has been sent successfully! We will contact you within 24 hours.';
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 4000);
}

function buildWhatsAppMessage(formData, orderData) {
  const lines = [
    `*${lang === 'ar' ? 'طلب جديد - YST' : 'New Order - YST'}*`,
    '',
    `*${lang === 'ar' ? 'الخدمة' : 'Service'}:* ${orderData.service}`,
    `*${lang === 'ar' ? 'التفاصيل' : 'Details'}:* ${orderData.details}`,
    `*${lang === 'ar' ? 'مدة التسليم' : 'Delivery'}:* ${orderData.delivery}`,
    '',
    `*${lang === 'ar' ? 'الاسم' : 'Name'}:* ${formData.fullname}`,
    `*${lang === 'ar' ? 'الهاتف' : 'Phone'}:* ${formData.phone}`
  ];
  if (formData.email) lines.push(`*${lang === 'ar' ? 'البريد' : 'Email'}:* ${formData.email}`);
  if (formData.notes) lines.push(`*${lang === 'ar' ? 'ملاحظات' : 'Notes'}:* ${formData.notes}`);
  return lines.join('\n');
}

function submitOrder(e) {
  e.preventDefault();
  const form = document.getElementById('customer-form');
  const fd = new FormData(form);
  const formData = Object.fromEntries(fd.entries());
  const orderData = getOrderData();
  const msg = encodeURIComponent(buildWhatsAppMessage(formData, orderData));
  const url = `https://wa.me/${WHATSAPP}?text=${msg}`;
  window.open(url, '_blank', 'noopener');
  showToast();
  closeModal();
  form.reset();
}

function initScrollAnimations() {
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) e.target.classList.add('visible');
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' });
  document.querySelectorAll('[data-animate], .stat-card').forEach(el => obs.observe(el));
}

function init() {
  setLang('ar');
  document.querySelectorAll('.service-tab .tab-text').forEach(tabEl => {
    const t = tabEl.closest('.service-tab');
    if (t) tabEl.textContent = t.dataset.ar;
  });
  document.getElementById('order-btn')?.addEventListener('click', openModal);
  document.getElementById('modal-close')?.addEventListener('click', closeModal);
  document.getElementById('modal')?.addEventListener('click', (e) => {
    if (e.target.id === 'modal') closeModal();
  });
  document.querySelectorAll('.lang-btn').forEach(b => {
    b.addEventListener('click', () => setLang(b.dataset.lang));
  });
  document.querySelectorAll('.service-tab').forEach(tab => {
    tab.addEventListener('click', () => switchPanel(tab.dataset.service));
  });
  document.querySelectorAll('.option-card input, select').forEach(el => {
    el.addEventListener('change', updateSummary);
  });
  document.querySelector('textarea[name="systems_desc"]')?.addEventListener('input', updateSummary);
  document.getElementById('edit-summary')?.addEventListener('click', () => {
    document.querySelector('.service-selector')?.scrollIntoView({ behavior: 'smooth' });
  });
  document.getElementById('customer-form')?.addEventListener('submit', submitOrder);
  initScrollAnimations();
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
})();
