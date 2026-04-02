// Store transactions globally
let transactions = [];

// 1. Load transactions from localStorage on page load
function loadTransactions() {
  transactions = JSON.parse(localStorage.getItem('transactions')) || [];
  renderTransactions(transactions);
  updateTotals();
}

// 2. Add new transaction
function addTransaction() {
  const description = document.getElementById('description').value.trim();
  const amount = parseFloat(document.getElementById('amount').value);
  const type = document.getElementById('type').value;

  // Validation
  if (description === '' || isNaN(amount) || amount <= 0) {
    alert("Please enter valid description and amount");
    return;
  }

  // Create transaction object
  const transaction = {
    id: Date.now(),
    description: description,
    amount: amount,
    type: type,
    date: new Date().toLocaleDateString()
  };

  // Add to array
  transactions.push(transaction);

  // Save to localStorage
  localStorage.setItem('transactions', JSON.stringify(transactions));

  // Update UI
  renderTransactions(transactions);
  updateTotals();

  // Clear form
  document.getElementById('description').value = '';
  document.getElementById('amount').value = '';
}

// 3. Delete transaction
function deleteTransaction(id) {
  transactions = transactions.filter(transaction => transaction.id !== id);

  localStorage.setItem('transactions', JSON.stringify(transactions));

  renderTransactions(transactions);
  updateTotals();
}

// 4. Update summary totals
function updateTotals() {
  let totalIncome = 0;
  let totalExpense = 0;

  transactions.forEach(t => {
    if (t.type === "income") {
      totalIncome += t.amount;
    } else {
      totalExpense += t.amount;
    }
  });

  const balance = totalIncome - totalExpense;

  document.getElementById('totalIncome').textContent = `$${totalIncome.toFixed(2)}`;
  document.getElementById('totalExpense').textContent = `$${totalExpense.toFixed(2)}`;
  document.getElementById('netBalance').textContent = `$${balance.toFixed(2)}`;
  document.getElementById('balance').textContent = `$${balance.toFixed(2)}`;
}

// 5. Render transactions list
function renderTransactions(transactions) {
  const list = document.getElementById('transactionsList');
  list.innerHTML = '';

  transactions.forEach(t => {
    const item = document.createElement('div');
    item.classList.add('transaction-item');

    item.innerHTML = `
      <div class="transaction-info">
        <h4>${t.description}</h4>
        <small>${t.date}</small>
      </div>
      <div class="transaction-amount ${t.type}">
        ${t.type === 'income' ? '+' : '-'}$${t.amount.toFixed(2)}
      </div>
      <button class="delete-btn" onclick="deleteTransaction(${t.id})">Delete</button>
    `;

    list.appendChild(item);
  });
}

// ===== INITIALIZE APP =====
loadTransactions();

// ===== EVENT LISTENERS =====
document.addEventListener('DOMContentLoaded', function () {

  // Add transaction using Enter key
  document.getElementById('amount').addEventListener('keypress', function (e) {
    if (e.key === 'Enter') {
      addTransaction();
    }
  });

});