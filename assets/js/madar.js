// Madar Digital — Interactive UI, Live PageSpeed Tool, Currency Switcher & FormSubmit AJAX
document.addEventListener('DOMContentLoaded', () => {
  // 1. Mobile Drawer Toggle
  const burger = document.getElementById('burgerBtn');
  const drawer = document.getElementById('mobileDrawer');
  if (burger && drawer) {
    burger.addEventListener('click', () => drawer.classList.toggle('open'));
  }

  // 2. FAQ Accordion
  document.querySelectorAll('.faq-q').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      item.classList.toggle('open');
    });
  });

  // 3. Currency / Market Pricing Switcher
  const pricingMap = {
    sar: { p1: '3,500 ريال', p2: '5,200 ريال', p3: '1,800 ريال / موقع', hook: '375 ريال ($100) فقط أول سنة' },
    aed: { p1: '3,500 درهم', p2: '5,000 درهم', p3: '1,800 درهم / موقع', hook: '370 درهم ($100) فقط أول سنة' },
    egp: { p1: '12,000 ج.م', p2: '18,500 ج.م', p3: 'حسب حجم الشراكة', hook: '$100 فقط أول سنة (أو ما يعادلها)' },
    usd: { p1: '$950', p2: '$1,450', p3: '$480 / موقع', hook: '$100 فقط أول سنة (بدلاً من $150-$200)' }
  };
  document.querySelectorAll('.curr-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.curr-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const d = pricingMap[btn.dataset.curr];
      if (!d) return;
      document.querySelectorAll('[data-price="p1"]').forEach(el => el.textContent = d.p1);
      document.querySelectorAll('[data-price="p2"]').forEach(el => el.textContent = d.p2);
      document.querySelectorAll('[data-price="p3"]').forEach(el => el.textContent = d.p3);
      document.querySelectorAll('[data-price="hook"]').forEach(el => el.textContent = d.hook);
    });
  });

  // 4. Unified FormSubmit AJAX handler for all consultation & lead forms
  document.querySelectorAll('form[data-madar-form]').forEach(form => {
    form.addEventListener('submit', async e => {
      e.preventDefault();
      const btn = form.querySelector('button[type="submit"]');
      const toast = form.parentElement.querySelector('.toast');
      const origText = btn ? btn.textContent : '';
      if (btn) { btn.disabled = true; btn.textContent = 'جاري الإرسال...'; }
      const payload = Object.fromEntries(new FormData(form).entries());
      payload._subject = 'عميل جديد من موقع مدار الرقمية: ' + (payload.company || payload.full_name || 'طلب استشارة');
      payload._template = 'table';
      try {
        await fetch('https://formsubmit.co/ajax/growth.webaudit@gmail.com', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
          body: JSON.stringify(payload)
        });
      } catch (_) {}
      if (toast) toast.style.display = 'block';
      if (btn) { btn.disabled = false; btn.textContent = origText; }
      form.reset();
    });
  });

  // 5. Live Google PageSpeed SEO Checker
  const auditForm = document.getElementById('auditForm');
  if (auditForm) {
    auditForm.addEventListener('submit', async e => {
      e.preventDefault();
      const urlVal = document.getElementById('auditUrl').value.trim();
      const resBox = document.getElementById('auditResult');
      const titleEl = document.getElementById('auditStatusTitle');
      const gaugesEl = document.getElementById('auditGauges');
      const sumEl = document.getElementById('auditSummary');
      resBox.style.display = 'block';
      gaugesEl.style.display = 'none';
      titleEl.textContent = 'جاري تحليل الموقع مباشرة عبر محرك Google PageSpeed Insights...';
      sumEl.textContent = 'لحظات قليلة ونستخرج تقييم سرعة الجوال وتوافق جوجل (SEO)...';

      // Send lead to growth.webaudit@gmail.com silently
      try {
        const p = Object.fromEntries(new FormData(auditForm).entries());
        p._subject = 'طلب فحص SEO فوري من مدار الرقمية: ' + urlVal;
        fetch('https://formsubmit.co/ajax/growth.webaudit@gmail.com', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
          body: JSON.stringify(p)
        });
      } catch (_) {}

      const colorFor = s => s >= 85 ? '#34d399' : (s >= 55 ? '#fbbf24' : '#fb7185');
      try {
        const api = 'https://www.googleapis.com/pagespeedonline/v5/runPagespeed?url=' + encodeURIComponent(urlVal) + '&strategy=mobile&category=performance&category=seo&category=best-practices';
        const r = await fetch(api);
        const data = await r.json();
        if (data?.lighthouseResult?.categories) {
          const c = data.lighthouseResult.categories;
          const p = Math.round((c.performance?.score || 0) * 100);
          const s = Math.round((c.seo?.score || 0) * 100);
          const b = Math.round((c['best-practices']?.score || 0) * 100);
          document.getElementById('scorePerf').textContent = p + '/100';
          document.getElementById('scorePerf').style.color = colorFor(p);
          document.getElementById('scoreSeo').textContent = s + '/100';
          document.getElementById('scoreSeo').style.color = colorFor(s);
          document.getElementById('scoreBest').textContent = b + '/100';
          document.getElementById('scoreBest').style.color = colorFor(b);
          gaugesEl.style.display = 'grid';
          titleEl.textContent = 'تم استخراج النتيجة الحية لموقعك بنجاح!';
          sumEl.textContent = p < 75
            ? 'يوجد بطء واضح على الجوال يؤثر مباشرة على ترتيبك في جوجل ويهدر ميزانية إعلاناتك. استلمنا بياناتك وسنرسل لك خطة التصدّر الكاملة قريباً.'
            : 'البنية الأساسية جيدة، ويمكننا مضاعفة زياراتك المجانية عبر هندسة SEO متقدمة واستهداف الكلمات الشرائية الأولى في الخليج. استلمنا بياناتك وسنتواصل معك بالتقرير المفصل.';
        } else { throw new Error('fallback'); }
      } catch (_) {
        titleEl.textContent = 'تم استلام رابط موقعك للفحص الهندسي العميق!';
        sumEl.textContent = 'سيجري فريقنا الهندسي فحصاً كاملاً (السرعة + الكود + الكلمات البحثية + مقارنة أقوى 3 منافسين في مدينتك) وإرسال التقرير لك على وسيلة التواصل المسجلة قريباً.';
      }
    });
  }
});
