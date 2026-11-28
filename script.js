const modal = document.querySelector('#purchase-modal');
const purchaseButtons = document.querySelectorAll('.purchase-button');
const closeButtons = document.querySelectorAll('[data-close-modal]');
const copyButton = document.querySelector('#copy-contact');
const copyStatus = document.querySelector('#copy-status');

let selectedPackage = '';
let selectedPrice = '';

function openModal(button){
  selectedPackage = button.dataset.package || 'Pacote selecionado';
  selectedPrice = button.dataset.price || '';
  document.querySelector('#modal-package').textContent = selectedPackage;
  document.querySelector('#modal-price').textContent = selectedPrice;
  modal.classList.add('is-open');
  modal.setAttribute('aria-hidden','false');
  document.body.style.overflow='hidden';
  modal.querySelector('.modal-close').focus();
}
function closeModal(){ modal.classList.remove('is-open'); modal.setAttribute('aria-hidden','true'); document.body.style.overflow=''; }

purchaseButtons.forEach(button => button.addEventListener('click', () => openModal(button)));
closeButtons.forEach(button => button.addEventListener('click', closeModal));
document.addEventListener('keydown', event => { if(event.key === 'Escape' && modal.classList.contains('is-open')) closeModal(); });

copyButton.addEventListener('click', async () => {
  const message = `Olá! Quero comprar o ${selectedPackage} por ${selectedPrice}.`;
  try { await navigator.clipboard.writeText(message); copyStatus.textContent = 'Mensagem copiada. Envie ao contato de vendas.'; }
  catch { copyStatus.textContent = message; }
});

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => { if(entry.isIntersecting){ entry.target.classList.add('visible'); observer.unobserve(entry.target); } });
}, { threshold:.12 });
document.querySelectorAll('.reveal').forEach(element => observer.observe(element));
