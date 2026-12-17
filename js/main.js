/* HendricksMeat — site script */
{
  /* ============================================================
     WHATSAPP SETTINGS — the only place you need to change.
     WhatsApp number in international format, digits only
     (27 + the number without the leading 0).
     ============================================================ */
  const WHATSAPP_NUMBER = '27826869623'; // 082 686 9623

  const MESSAGES = {
    enquire:  "Hi HendricksMeat, I'd like to enquire about placing an order.",
    order:    "Hi HendricksMeat, I'd like to place an order.",
    meat:     "Hi HendricksMeat, I'd like to order fresh meat. Could you send me what's available?",
    poultry:  "Hi HendricksMeat, I'd like to order fresh poultry. Could you send me what's available?",
    braai:    "Hi HendricksMeat, I'm planning a braai and would like to order meat.",
    list:     "Hi HendricksMeat, could you please send me your current product list and prices?",
    delivery: "Hi HendricksMeat, do you deliver to my area? My suburb is: ",
    monthend: "Hi HendricksMeat, I'd like to find out more about your month-end payment option.",
    about:    "Hi HendricksMeat, I'd like to get in touch."
  };

  const waLink = key => 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(MESSAGES[key] || MESSAGES.enquire);

  document.querySelectorAll('[data-wa]').forEach(a => {
    a.href = waLink(a.dataset.wa);
    a.target = '_blank';
    a.rel = 'noopener';
  });

  /* Mobile menu */
  const btn = document.querySelector('.menu-btn');
  const menu = document.getElementById('menu');
  if (btn && menu) {
    const set = open => {
      btn.setAttribute('aria-expanded', String(open));
      menu.classList.toggle('open', open);
    };
    btn.addEventListener('click', () => set(btn.getAttribute('aria-expanded') !== 'true'));
    menu.addEventListener('click', e => { if (e.target.closest('a')) set(false); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') set(false); });
    window.matchMedia('(min-width: 900px)').addEventListener('change', () => set(false));
  }

  /* Photo slots: show the photo once it loads; keep the labelled placeholder if it is missing */
  document.querySelectorAll('.ph img').forEach(img => {
    const ok = () => img.closest('.ph').classList.add('has-img');
    const bad = () => img.remove();
    if (img.complete) { img.naturalWidth ? ok() : bad(); }
    else { img.addEventListener('load', ok); img.addEventListener('error', bad); }
  });

  /* Footer year */
  const y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
}
