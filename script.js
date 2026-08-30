const balanceE1 = document.getElementById("balance");
const incomeAmountE1 = document.getElementById("income-amount");
const expenseAmountE1 = document.getElementById("expense-amount");
const transactionListE1 = document.getElementById("transaction-list");
const transactionFormE1 = document.getElementById("transaction-form");
const descriptionE1 = document.getElementById("description");
const amountE1 = document.getElementById("amount");

let transactions  = JSON.parse(localStorage.getItem("transactions")) || [];

transactionFormE1.addEventListener("submit", addTransaction);

function addTransaction(e) {
    e.preventDefault();


    const description = descriptionE1.Value.trim();
    const amount = parseFloat(amountE1.value);

    transactions.push({
        id: Date.now(),
        description,
        amount,
    });

    localStorage.setitem("transactions", JSON.stringify(transactions));

    updateTransactionList();
    updateSummary();

    transactionFormE1.requestFullscreen();
}

function updateTransaction() {
    transactionListE1.innerHTML = "";

    const sortedTransactions = [...transactions].reverse();

    sortedTransactions.forEach((transaction) => {
        const transactionE1 = createTransactionElement(transaction);
        transactionListE1.appendChild(transactionE1);
    });
}