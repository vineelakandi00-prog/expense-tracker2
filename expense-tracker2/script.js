let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

// Add expense
function addExpense() {
  let amount = parseFloat(document.getElementById("amount").value);
  let category = document.getElementById("category").value;
  let date = document.getElementById("date").value;
  let description = document.getElementById("description").value;

  // Validation
  if (!amount || amount <= 0 || !category || !date) {
    alert("Please enter valid details!");
    return;
  }

  let expense = { amount, category, date, description };
  expenses.push(expense);
  localStorage.setItem("expenses", JSON.stringify(expenses));

  clearForm();
  renderExpenses();
}

// Clear form inputs
function clearForm() {
  document.getElementById("amount").value = "";
  document.getElementById("category").value = "";
  document.getElementById("date").value = "";
  document.getElementById("description").value = "";
}

// Render expenses
function renderExpenses(filtered = expenses) {
  let list = document.getElementById("expenseList");
  list.innerHTML = "";

  if (filtered.length === 0) {
    document.getElementById("noExpenses").style.display = "block";
  } else {
    document.getElementById("noExpenses").style.display = "none";
  }

  filtered.forEach((exp, index) => {
    let row = `<tr>
      <td>${exp.date}</td>
      <td>${exp.category}</td>
      <td>${exp.description}</td>
      <td>₹${exp.amount}</td>
      <td><button onclick="deleteExpense(${index})">Delete</button></td>
    </tr>`;
    list.innerHTML += row;
  });

  calculateTotals();
}

// Delete expense with confirmation
function deleteExpense(index) {
  if (confirm("Are you sure you want to delete this expense?")) {
    expenses.splice(index, 1);
    localStorage.setItem("expenses", JSON.stringify(expenses));
    renderExpenses();
  }
}

// Calculate totals
function calculateTotals() {
  let today = new Date().toISOString().split("T")[0];
  let month = new Date().getMonth();

  let todayTotal = 0, monthTotal = 0, overallTotal = 0;

  expenses.forEach(exp => {
    overallTotal += exp.amount;
    if (exp.date === today) todayTotal += exp.amount;
    if (new Date(exp.date).getMonth() === month) monthTotal += exp.amount;
  });

  document.getElementById("todayTotal").innerText = todayTotal;
  document.getElementById("monthTotal").innerText = monthTotal;
  document.getElementById("overallTotal").innerText = overallTotal;
  document.getElementById("expenseCount").innerText = expenses.length;
}

// Apply filter and search
function applyFilter() {
  let filter = document.getElementById("filter").value;
  let search = document.getElementById("search").value.toLowerCase();

  let today = new Date().toISOString().split("T")[0];
  let month = new Date().getMonth();

  let filtered = expenses.filter(exp => {
    let match = true;
    if (filter === "today") match = exp.date === today;
    else if (filter === "month") match = new Date(exp.date).getMonth() === month;
    else if (filter !== "all") match = exp.category === filter;

    let searchMatch = exp.description.toLowerCase().includes(search) || exp.category.toLowerCase().includes(search);
    return match && searchMatch;
  });

  renderExpenses(filtered);
}

// Initial render
renderExpenses();
