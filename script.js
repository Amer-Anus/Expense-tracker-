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


    const description = descriptionE1.value.trim();
    const amount = parseFloat(amountE1.value);

    transactions.push({
        id: Date.now(),
        description,
        amount,
    });

    localStorage.setItem("transactions", JSON.stringify(transactions));

    updateTransactionList();
    updateSummary();

    transactionFormE1.reset();
}

function updateTransactionList() {
    transactionListE1.innerHTML = "";

    const sortedTransactions = [...transactions].reverse();

    sortedTransactions.forEach((transaction) => {
        const transactionE1 = createTransactionElement(transaction);
        transactionListE1.appendChild(transactionE1);
    });
}

function createTransactionElement(transaction) {
    const li = document.createElement("li");
    li.classList.add("transaction");
    li.classList.add(transaction.amount > 0 ? "income" : "expense");

    li.innerHTML = `
    <span>${transaction.description}</span>
    <span>

    ${formatCurrency(transaction.amount)}
    <button class="delete-btn" onclick="removeTransaction(${transaction.id})">x</button>
    </span>
    `;

    return li;
}

function updateSummary() {

    const balance = transactions.reduce((acc, transaction) => acc + transaction.amount, 0);

    const income = transactions
    .filter((transaction) => transaction.amount > 0)
    .reduce((acc, transaction) => acc + transaction.amount, 0);

    const expenses = transactions
    .filter((transaction) => transaction.amount < 0)
    .reduce((acc, transaction) => acc + transaction.amount, 0);


    balanceE1.textContent = formatCurrency(balance);
    incomeAmountE1.textContent = formatCurrency(income);
    expenseAmountE1.textContent = formatCurrency(expenses);
}

function formatCurrency(number) {
    return new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
    }).format(number);
}

function removeTransaction(id) {

    transactions = transactions.filter((transaction) => transaction.id !== id);

    localStorage.setItem("transaction", JSON.stringify(transactions));

    updateTransactionList();
    updateSummary();
}


updateTransactionList();
updateSummary();