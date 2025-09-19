// Elements
const balanceEl = document.getElementById('balance');
const incomeEl = document.getElementById('income');
const expenseEl = document.getElementById('expense');
const list = document.getElementById('list');
const form = document.getElementById('form');
const text = document.getElementById('text');
const amount = document.getElementById('amount');
const type = document.getElementById('type');
const clearBtn = document.getElementById('clear-btn');

let transactions = JSON.parse(localStorage.getItem('transactions')) || [];

function formatCurrency(num){
  return '₹' + Number(num).toFixed(2);
}

function renderTransactions(){
  list.innerHTML = '';
  let total = 0, inc = 0, exp = 0;

  transactions.forEach(tr => {
    const li = document.createElement('li');
    li.className = 'transaction';
    li.dataset.id = tr.id;

    const desc = document.createElement('span');
    desc.className = 'description';
    desc.textContent = tr.text;

    const amt = document.createElement('span');
    amt.className = 'amount ' + (tr.amount >= 0 ? 'plus' : 'minus');
    amt.textContent = (tr.amount >= 0 ? '+' : '-') + formatCurrency(Math.abs(tr.amount));

    const del = document.createElement('button');
    del.className = 'delete-btn';
    del.textContent = 'x';
    del.addEventListener('click', () => removeTransaction(tr.id));

    li.appendChild(desc);
    li.appendChild(amt);
    li.appendChild(del);
    list.appendChild(li);

    total += tr.amount;
    if (tr.amount >= 0) inc += tr.amount; else exp += Math.abs(tr.amount);
  });

  balanceEl.innerText = formatCurrency(total);
  incomeEl.innerText = formatCurrency(inc);
  expenseEl.innerText = formatCurrency(exp);

  localStorage.setItem('transactions', JSON.stringify(transactions));
}

function addTransaction(e){
  e.preventDefault();
  const desc = text.value.trim();
  const val = parseFloat(amount.value);
  if (!desc || isNaN(val) || val === 0) {
    alert('Enter a valid description and non-zero amount.');
    return;
  }
  const tr = {
    id: Date.now(),
    text: desc,
    amount: type.value === 'income' ? Math.abs(val) : -Math.abs(val)
  };
  transactions.push(tr);
  text.value = '';
  amount.value = '';
  type.value = 'expense';
  renderTransactions();
}

function removeTransaction(id){
  transactions = transactions.filter(t => t.id !== id);
  renderTransactions();
}

clearBtn.addEventListener('click', () => {
  if (confirm('Clear all transactions?')) {
    transactions = [];
    renderTransactions();
  }
});

form.addEventListener('submit', addTransaction);

// initial render
renderTransactions();
