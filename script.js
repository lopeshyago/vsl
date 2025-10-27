// Atualiza ano no footer
document.addEventListener('DOMContentLoaded', () => {
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Constrói link do WhatsApp incluindo a página atual como origem
  const whatsappBtns = [
    document.getElementById('whatsapp-top'),
    document.getElementById('whatsapp-hero'),
    document.getElementById('whatsapp-main'),
  ].filter(Boolean);

  const defaultNumber = 'SEU_NUMERO_AQUI'; // Substitua por 5599999999999
  const base = `https://wa.me/${defaultNumber}`;
  const params = new URLSearchParams({
    text: `Quero falar sobre a Fusion - vim da landing: ${location.href}`,
  });

  whatsappBtns.forEach((btn) => {
    // Se o href já tiver wa.me, respeita; senão, aplica base+params
    const href = btn.getAttribute('href') || '';
    if (!href.includes('wa.me')) {
      btn.setAttribute('href', `${base}?${params.toString()}`);
      btn.setAttribute('target', '_blank');
      btn.setAttribute('rel', 'noopener');
    }
  });
});

