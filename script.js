// --- الترجمات ---
const translations = {
  ar: {
    welcome: 'مرحباً بك في Bayan Salary',
    desc: 'خدمة مقدمة من البنك العربي الوطني (ANB)',
    home: 'الرئيسية',
    account: 'كشف الحساب',
    transfer: 'التحويل',
    salary: 'تتبع الراتب',
    atm: 'أقرب صراف',
    support: 'الدعم الفني',
    back: 'عودة',
    update: 'تحديث العد',
    confirm: 'تأكيد التحويل',
    transfer_money: 'تحويل الأموال',
    recipient: 'المستلم:',
    amount: 'المبلغ (ر.س):',
    note: 'ملاحظة:',
    date: 'التاريخ',
    desc: 'الوصف',
    amount_col: 'المبلغ (ر.س)',
    salary_transfer: 'تحويل راتب',
    electricity_bill: 'فاتورة الكهرباء',
    water_bill: 'فاتورة المياه',
    fuel_purchase: 'شراء بنزين',
    restaurant_purchase: 'شراء من مطعم',
    balance: 'رصيد الحساب:',
    phone: 'الهاتف: 0551764832',
    email: 'البريد: raa7240@gmail.com',
    address: 'الرياض، شارع الملك فهد',
    account_desc: 'عرض رصيدك وتفاصيل المعاملات',
    transfer_desc: 'تحويل الأموال بسهولة وآمان',
    salary_desc: 'كم يوم بقي على الراتب؟',
    atm_desc: 'اعثر على أقرب صراف بنكي',
    support_desc: 'لأي استفسار، نحن هنا',
    atm_desc2: 'نعرض لك أقرب فروع البنك العربي الوطني (ANB)',
    sara: 'سارة',
    raghd: 'رغد',
    jawhara: 'الجوهرة',
    find_atm: 'ابحث عن أقرب صراف',
    open_map: 'افتح في Google Maps'
  },
  en: {
    welcome: 'Welcome to Bayan Salary',
    desc: 'Service provided by ANB National Bank',
    home: 'Home',
    account: 'Account',
    transfer: 'Transfer',
    salary: 'Salary',
    atm: 'ATM',
    support: 'Support',
    back: 'Back',
    update: 'Update',
    confirm: 'Confirm Transfer',
    transfer_money: 'Transfer money',
    recipient: 'Recipient:',
    amount: 'Amount (SAR):',
    note: 'Note:',
    date: 'Date',
    desc: 'Description',
    amount_col: 'Amount (SAR)',
    salary_transfer: 'Salary Transfer',
    electricity_bill: 'Electricity Bill',
    water_bill: 'Water Bill',
    fuel_purchase: 'Fuel Purchase',
    restaurant_purchase: 'Restaurant Purchase',
    balance: 'Account Balance:',
    phone: 'Phone: 0551764832',
    email: 'Email: raa7240@gmail.com',
    address: 'Riyadh, King Fahd Street',
    account_desc: 'View your balance and transaction details',
    transfer_desc: 'Transfer money easily and securely',
    salary_desc: 'How many days left until salary?',
    atm_desc: 'Find the nearest ATM',
    support_desc: 'We are here for you',
    atm_desc2: 'We show you the nearest ANB branches',
    sara: 'Sara',
    raghd: 'Raghad',
    jawhara: 'Jawhara',
    find_atm: 'Find Nearest ATM',
    open_map: 'Open in Google Maps'
  }
};

// --- تغيير اللغة ---
function changeLanguage(lang) {
  document.querySelectorAll('[data-tr]').forEach(el => {
    const key = el.getAttribute('data-tr');
    if (translations[lang][key]) {
      el.innerHTML = translations[lang][key];
    }
  });
  document.getElementById('html').lang = lang;
  if (lang === 'ar') {
    document.getElementById('html').dir = 'rtl';
    document.body.style.fontFamily = "'Cairo', sans-serif";
  } else {
    document.getElementById('html').dir = 'ltr';
    document.body.style.fontFamily = "'Roboto', sans-serif";
  }
}

// --- قارئ صوتي ---
function speak(key) {
  const text = document.querySelector(`[data-tr="${key}"]`)?.innerText || key;
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = document.getElementById('html').lang === 'ar' ? 'ar-SA' : 'en-US';
  speechSynthesis.speak(utterance);
}

// --- التحكم في الوضع الليلي ---
const body = document.body;
const themeToggle = document.getElementById('theme-toggle');
themeToggle.addEventListener('click', () => {
  body.classList.toggle('dark-mode');
  themeToggle.textContent = body.classList.contains('dark-mode') ? 'الوضع النهاري' : 'الوضع الليلي';
});

// --- عرض القسم ---
function showSection(id) {
  document.querySelectorAll('.section').forEach(sec => {
    sec.classList.remove('active');
    sec.style.display = 'none';
  });
  const section = document.getElementById(id);
  if (section) {
    section.classList.add('active');
    section.style.display = 'block';
  }
  if (id === 'salary') updateCountdown();
  if (id === 'atm') initMap();
}

// --- العد التنازلي للراتب ---
function updateCountdown() {
  const now = new Date();
  let salaryDate = new Date(now.getFullYear(), 7, 27);
  if (now > salaryDate) salaryDate = new Date(now.getFullYear() + 1, 7, 27);
  const diff = salaryDate - now;
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const el = document.getElementById('countdown');
  const lang = document.getElementById('html').lang;
  if (days > 0) {
    el.innerHTML = lang === 'ar' ? `⏳ بقي <strong>${days}</strong> يوم على راتبك (27 أغسطس)` :
                   `⏳ <strong>${days}</strong> days until your salary (August 27)`;
  } else if (days === 0) {
    el.innerHTML = lang === 'ar' ? '🎉 راتبك اليوم! مبروك 🎉' : '🎉 Salary day! Congratulations 🎉';
  } else {
    el.innerHTML = lang === 'ar' ? 'تم استلام الراتب.' : 'Salary received.';
  }
}

// --- قراءة معلومات الراتب صوتيًا ---
function readSalaryInfo() {
  const days = document.getElementById('countdown').innerText.match(/\d+/)?.[0] || '0';
  const text = `موعد نزول الراتب بعد ${days} أيام، وهو 27 أغسطس`;
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = document.getElementById('html').lang === 'ar' ? 'ar-SA' : 'en-US';
  speechSynthesis.speak(utterance);
}

// --- فتح نموذج التحويل ---
function openTransferForm(name, img) {
  document.getElementById('recipient-name').textContent = name;
  showSection('transfer-form');
}

// --- تأكيد التحويل ---
let accountBalance = 15000; // الرصيد الافتراضي

function confirmTransfer() {
  const amount = parseFloat(document.getElementById('amount').value);
  if (!amount || amount <= 0) {
    alert('الرجاء إدخال مبلغ صحيح');
    return;
  }
  if (amount > accountBalance) {
    alert('المبلغ أكبر من رصيد الحساب');
    return;
  }

  const phone = prompt('أدخل رقم الجوال لتأكيد التحويل:');
  if (!phone) {
    alert('الرجاء إدخال رقم الجوال');
    return;
  }

  // توليد رمز تحقق عشوائي
  const otp = Math.floor(100000 + Math.random() * 900000).toString();
  console.log('رمز التحقق (للاختبار):', otp);
  const userOtp = prompt(`تم إرسال رمز إلى ${phone}\nالرمز: ${otp}\nأدخل الرمز للتأكيد:`);

  if (userOtp === otp) {
    accountBalance -= amount;
    alert(`تم التحويل بنجاح بمبلغ ${amount} ر.س\nالرصيد المتبقي: ${accountBalance} ر.س`);
    window.location.href = 'api.html';
  } else {
    alert('الرمز غير صحيح');
  }
}

// --- الخريطة ---
let map;
function initMap() {
  map = new google.maps.Map(document.getElementById("map"), {
    zoom: 14,
    center: { lat: 24.7136, lng: 46.6753 },
  });
  new google.maps.Marker({
    position: { lat: 24.7136, lng: 46.6753 },
    map: map,
    title: "فرع ANB - الرياض",
  });
}

// --- عند التحميل ---
window.onload = () => {
  changeLanguage('ar');
  showSection('home');
};