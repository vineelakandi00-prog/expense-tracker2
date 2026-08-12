let expenses = [];
let total = 0;

function addExpense() {
  let amount = document.getElementById("amount").value;
  let category = document.getElementById("category").value;

  if (amount && category) {
    expenses.push({ amount: parseFloat(amount), category: category });
    total += parseFloat(amount);

    let listItem = document.createElement("li");
    listItem.textContent = `${category}: ₹${amount}`;
    document.getElementById("expenseList").appendChild(listItem);

    document.getElementById("total").innerText = total;

    // Clear inputs
    document.getElementById("amount").value = "";
    document.getElementById("category").value = "";
  } else {
    alert("Please enter both amount and category!");
  }
}
