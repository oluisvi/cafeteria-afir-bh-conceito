const DATA_URL = 'menu.json';
const WA_NUMBER = '553172405832';
const MAX_SELECTION = 6;

let items = [];
let section = 'TODAS';
let query = '';
const selected = new Set();

const filters = document.querySelector('#filters');
const list = document.querySelector('#menu-list');
const count = document.querySelector('#count');
const search = document.querySelector('#search');
const selectionPanel = document.querySelector('#selection-panel');
const selectionItems = document.querySelector('#selection-items');
const selectionCount = document.querySelector('#selection-count');
const selectionLink = document.querySelector('#selection-link');
const selectionFeedback = document.querySelector('#selection-feedback');

function titleCase(value) {
  return value.toLocaleLowerCase('pt-BR').replace(/(^|[\s-])\p{L}/gu, (match, prefix) => prefix + match.slice(prefix.length).toLocaleUpperCase('pt-BR'));
}

function displayCategory(item) {
  const category = (item.category || '').trim();
  return !category || /\d+\s*item$/i.test(category) ? titleCase(item.section) : titleCase(category);
}

function drawFilters() {
  const sections = ['TODAS', ...new Set(items.map(item => item.section))];
  filters.innerHTML = sections.map(value => `
    <button class="chip" type="button" aria-pressed="${value === section}" data-section="${esc(value)}">
      ${value === 'TODAS' ? 'Tudo' : esc(titleCase(value))}
    </button>`).join('');
}

function draw() {
  const normalizedQuery = query.trim().toLocaleLowerCase('pt-BR');
  const visible = items.filter(item => {
    const text = `${item.name} ${item.description || ''} ${item.category || ''} ${item.section}`.toLocaleLowerCase('pt-BR');
    return (section === 'TODAS' || item.section === section) && (!normalizedQuery || text.includes(normalizedQuery));
  });

  count.textContent = `${visible.length} ${visible.length === 1 ? 'opção encontrada' : 'opções encontradas'} · adicione até ${MAX_SELECTION} para consultar`;
  list.innerHTML = visible.length ? visible.map(item => {
    const isSelected = selected.has(item.key);
    return `<article class="menu-item${isSelected ? ' is-selected' : ''}">
      <div class="menu-item-meta"><span>${esc(displayCategory(item))}</span><span>${esc(titleCase(item.section))}</span></div>
      <div class="menu-item-heading"><h3>${esc(item.name)}</h3><strong>${esc(item.pricePrefix || '')}${esc(item.price || 'Consulte')}</strong></div>
      ${item.description ? `<p>${esc(item.description)}</p>` : '<p class="menu-description-fallback">Consulte os detalhes diretamente com a equipe.</p>'}
      <button class="add-item" type="button" data-add="${item.key}" aria-pressed="${isSelected}">${isSelected ? 'Na sua lista ✓' : 'Adicionar à consulta <span aria-hidden="true">＋</span>'}</button>
    </article>`;
  }).join('') : '<p class="empty">Não encontramos essa opção. Tente outra busca ou escolha uma categoria.</p>';
}

function drawSelection() {
  const chosen = [...selected].map(key => items.find(item => item.key === key)).filter(Boolean);
  selectionPanel.hidden = chosen.length === 0;
  selectionCount.textContent = `${chosen.length} ${chosen.length === 1 ? 'opção' : 'opções'}`;
  selectionItems.innerHTML = chosen.map(item => `<button class="selection-chip" type="button" data-remove="${item.key}" aria-label="Remover ${esc(item.name)}">${esc(item.name)} <span aria-hidden="true">×</span></button>`).join('');
  selectionFeedback.textContent = chosen.length >= MAX_SELECTION ? `Limite de ${MAX_SELECTION} opções por consulta.` : 'Sua seleção serve para perguntar; a equipe confirma valores e disponibilidade.';
  const message = chosen.length
    ? `Oi! Vi o cardápio da Afir e queria consultar os valores e a disponibilidade destas opções:\n${chosen.map(item => `• ${item.name}`).join('\n')}\n\nEssa lista não é um pedido confirmado.`
    : 'Oi! Vim pelo site da Afir e queria tirar uma dúvida sobre o cardápio.';
  selectionLink.href = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`;
}

function esc(value) {
  return String(value || '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
}

filters.addEventListener('click', event => {
  const button = event.target.closest('[data-section]');
  if (!button) return;
  section = button.dataset.section;
  drawFilters();
  draw();
});

list.addEventListener('click', event => {
  const button = event.target.closest('[data-add]');
  if (!button) return;
  const key = Number(button.dataset.add);
  if (selected.has(key)) {
    selected.delete(key);
  } else if (selected.size < MAX_SELECTION) {
    selected.add(key);
  } else {
    selectionFeedback.textContent = `A lista comporta até ${MAX_SELECTION} opções. Remova uma para adicionar outra.`;
  }
  draw();
  drawSelection();
});

selectionItems.addEventListener('click', event => {
  const button = event.target.closest('[data-remove]');
  if (!button) return;
  selected.delete(Number(button.dataset.remove));
  draw();
  drawSelection();
});

document.querySelector('#clear-selection').addEventListener('click', () => {
  selected.clear();
  draw();
  drawSelection();
});

search.addEventListener('input', () => {
  query = search.value;
  draw();
});

document.addEventListener('keydown', event => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
    event.preventDefault();
    search.focus();
  }
});

fetch(DATA_URL).then(response => {
  if (!response.ok) throw new Error('menu');
  return response.json();
}).then(data => {
  items = (data.items || []).map((item, key) => ({ ...item, key }));
  drawFilters();
  draw();
  drawSelection();
}).catch(() => {
  count.textContent = 'Cardápio temporariamente indisponível';
  list.innerHTML = '<p class="empty">Não foi possível carregar as opções agora. Consulte a equipe da Afir.</p>';
});
