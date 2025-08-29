let morningTotal = 0;
let eveningTotal = 0;
let expenseTotal = 0;
let balance = 0;

function addIncome(type) {
  let noteField = document.getElementById(type + "Note");
  let amountField = document.getElementById(type + "Input");
  let note = noteField.value;
  let amount = parseInt(amountField.value);

  if (!isNaN(amount)) {
    if (type === "morning") {
      morningTotal += amount;
      document.getElementById("morningTotal").innerText = morningTotal;
    }
    if (type === "evening") {
      eveningTotal += amount;
      document.getElementById("eveningTotal").innerText = eveningTotal;
    }

    balance += amount;
    document.getElementById("balance").innerText = balance;

    addTransaction(type.charAt(0).toUpperCase()+type.slice(1)+" Income", note, amount);

    noteField.value = "";
    amountField.value = "";
  }
}

function addExpense() {
  let note = document.getElementById("expenseNote").value;
  let amount = parseInt(document.getElementById("expenseInput").value);

  if (!isNaN(amount)) {
    expenseTotal += amount;
    balance -= amount;

    document.getElementById("expenseTotal").innerText = expenseTotal;
    document.getElementById("balance").innerText = balance;

    addTransaction("Expense", note, -amount);

    document.getElementById("expenseNote").value = "";
    document.getElementById("expenseInput").value = "";
  }
}

function addTransaction(type, note, amount) {
  let table = document.getElementById("transactionTable");
  let row = document.createElement("tr");

  let date = new Date().toLocaleDateString();

  row.innerHTML = `
    <td>${date}</td>
    <td>${type}</td>
    <td>${note || "-"}</td>
    <td>${amount}</td>
  `;
  table.appendChild(row);
}

function sendDailySummary() {
  document.getElementById("modalMorning").innerText = morningTotal;
  document.getElementById("modalEvening").innerText = eveningTotal;
  document.getElementById("modalExpenses").innerText = expenseTotal;
  document.getElementById("modalBalance").innerText = balance;

  document.getElementById("reportModal").style.display = "block";
}

function closeReport() {
  document.getElementById("reportModal").style.display = "none";
}
