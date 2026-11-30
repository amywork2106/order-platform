const products = [
  { id: 'mug', name: 'Everyday Ceramic Mug', detail: 'Sandstone · 12 oz', price: 24, icon: '☕', tone: 'sand' },
  { id: 'tote', name: 'Market Day Tote', detail: 'Washed canvas · Natural', price: 32, icon: '▱', tone: 'sage' },
  { id: 'candle', name: 'Sunday Morning Candle', detail: 'Cedar & bergamot · 8 oz', price: 28, icon: '♨', tone: 'rose' },
];
const bag = new Map();
let order = null;
let refundAttempts = 0;
let refundedTotal = 0;
const money = (amount) => `$${amount.toFixed(2)}`;
const calculateTotal = () => [...bag].reduce((sum, [id, quantity]) => {
  const product = products.find((item) => item.id === id);
  return sum + product.price * quantity;
}, 0);
function draw() {
  document.querySelector('#products').innerHTML = products.map((item) => `
    <article class="product"><div class="product-art ${item.tone}"><span>${item.icon}</span><small>PARCEL &amp; PINE</small></div>
      <div class="product-info"><div><h3>${item.name}</h3><p>${item.detail}</p></div><strong>${money(item.price)}</strong></div>
      <button class="add" data-add="${item.id}">Add to bag <span>+</span></button></article>`).join('');
  document.querySelector('#products').querySelectorAll('[data-add]').forEach((button) => button.addEventListener('click', () => {
    const id = button.dataset.add;
    bag.set(id, (bag.get(id) || 0) + 1);
    button.textContent = 'Added ✓';
    setTimeout(drawBag, 250);
    drawBag();
  }));
  drawBag();
}
function drawBag() {
  const rows = [...bag].map(([id, quantity]) => {
    const item = products.find((product) => product.id === id);
    return `<div class="bag-line"><span class="mini-art ${item.tone}">${item.icon}</span><div class="bag-name"><strong>${item.name}</strong><small>${money(item.price)} each</small></div><div class="quantity"><button data-change="${id}" data-by="-1" aria-label="Remove one">−</button><span>${quantity}</span><button data-change="${id}" data-by="1" aria-label="Add one">+</button></div><strong>${money(item.price * quantity)}</strong></div>`;
  });
  document.querySelector('#bag-lines').innerHTML = rows.length ? rows.join('') : '<p class="empty">Your bag is waiting for something lovely.</p>';
  document.querySelectorAll('[data-change]').forEach((button) => button.addEventListener('click', () => {
    const id = button.dataset.change;
    const next = (bag.get(id) || 0) + Number(button.dataset.by);
    if (next <= 0) bag.delete(id); else bag.set(id, next);
    drawBag();
  }));
  const qty = [...bag.values()].reduce((sum, value) => sum + value, 0);
  const subtotal = calculateTotal();
  const shipping = subtotal === 0 ? 0 : subtotal >= 50 ? 0 : 5.95;
  document.querySelector('#item-count').textContent = qty;
  document.querySelector('#subtotal').textContent = money(subtotal);
  document.querySelector('#shipping').textContent = subtotal === 0 ? '—' : shipping ? money(shipping) : 'Free';
  document.querySelector('#total').textContent = money(subtotal + shipping);
  document.querySelector('#checkout').disabled = qty === 0;
}
document.querySelector('#checkout').addEventListener('click', () => {
  order = { id: `PP-${Math.floor(4100 + Math.random() * 500)}`, total: calculateTotal() + (calculateTotal() >= 50 ? 0 : 5.95), quantity: [...bag.values()].reduce((sum, value) => sum + value, 0) };
  refundAttempts = 0;
  refundedTotal = 0;
  document.querySelector('#retry-refund').disabled = true;
  document.querySelector('#order-number').textContent = order.id;
  document.querySelector('#order-summary').textContent = `${order.quantity} item${order.quantity === 1 ? '' : 's'} · ${money(order.total)} · Ships in 1–2 business days`;
  document.querySelector('#captured').textContent = money(order.total);
  document.querySelector('#order-panel').hidden = false;
  document.querySelector('#refund-result').innerHTML = '<span>No refunds issued</span>';
  document.querySelector('#order-panel').scrollIntoView({ behavior: 'smooth', block: 'center' });
});
function issueRefund() {
  if (!order) return;
  refundAttempts += 1;
  refundedTotal += order.total;
  const entries = Array.from({ length: refundAttempts }, (_, index) => `
    <div class="refund-entry"><span>Refund RF-${order.id.slice(-4)}-${String(index + 1).padStart(2, '0')}</span><strong>${money(order.total)}</strong></div>`).join('');
  document.querySelector('#refund-result').innerHTML = `<div class="refund-list">${entries}</div><div class="refund-summary"><span>Refunds <strong>${refundAttempts}</strong></span><span>Total refunded <strong>${money(refundedTotal)}</strong></span></div>`;
  document.querySelector('#retry-refund').disabled = false;
}
document.querySelector('#refund').addEventListener('click', issueRefund);
document.querySelector('#retry-refund').addEventListener('click', issueRefund);
draw();
