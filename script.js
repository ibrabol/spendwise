
// ========================================
// SpendWise - Interactive Budget Tracker
// ========================================

// 1. APPLICATION VARIABLES
let monthlyBudget = 0;
let expenses = [];

// 2. SELECT HTML ELEMENTS USING THE DOM
const budgetForm = document.getElementById("budget-form");
const budgetInput = document.getElementById("budget-input");

const expenseForm = document.getElementById("expense-form");
const expenseName = document.getElementById("expense-name");
const expenseAmount = document.getElementById("expense-amount");
const expenseCategory = document.getElementById("expense-category");

const budgetDisplay = document.getElementById("budget-display");
const expensesDisplay = document.getElementById("expenses-display");
const balanceDisplay = document.getElementById("balance-display");

const expenseList = document.getElementById("expense-list");
const budgetMessage = document.getElementById("budget-message");

// 3. FUNCTION TO CALCULATE TOTAL EXPENSES
function calculateTotalExpenses() {
    let total = 0;

    for (let i = 0; i < expenses.length; i++) {
        total += expenses[i].amount;
    }

    return total;
}

// 4. FUNCTION TO CALCULATE REMAINING BALANCE
function calculateBalance(budget, totalSpent) {
    return budget - totalSpent;
}

// 5. FUNCTION TO DISPLAY BUDGET STATUS
function updateBudgetMessage(balance) {
    budgetMessage.className = "";

    if (monthlyBudget <= 0) {
        budgetMessage.textContent = "Please set your monthly budget.";
    } else if (balance < 0) {
        budgetMessage.textContent =
            "Warning: You have exceeded your monthly budget!";
        budgetMessage.classList.add("danger");
    } else if (balance === 0) {
        budgetMessage.textContent =
            "You have used your entire monthly budget.";
        budgetMessage.classList.add("warning");
    } else if (balance <= monthlyBudget * 0.2) {
        budgetMessage.textContent =
            "Careful! You have 20% or less of your budget remaining.";
        budgetMessage.classList.add("warning");
    } else {
        budgetMessage.textContent =
            "Good job! Your spending is within your budget.";
        budgetMessage.classList.add("success");
    }
}

// 6. FUNCTION TO DISPLAY EXPENSE RECORDS
function displayExpenses() {

    // Clear the previous expense list
    expenseList.innerHTML = "";

    // Conditional statement for an empty array
    if (expenses.length === 0) {
        expenseList.innerHTML =
            '<tr><td colspan="4">No expenses recorded yet.</td></tr>';
        return;
    }

    // Loop through the expenses array
    for (let i = 0; i < expenses.length; i++) {

        const expense = expenses[i];

        const row = document.createElement("tr");

        const nameCell = document.createElement("td");
        nameCell.textContent = expense.name;

        const categoryCell = document.createElement("td");
        categoryCell.textContent = expense.category;

        const amountCell = document.createElement("td");
        amountCell.textContent =
            "KSh " + expense.amount.toLocaleString("en-KE", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2
            });

        const actionCell = document.createElement("td");

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-button";

        // Event listener for deleting an expense
        deleteButton.addEventListener("click", function () {
            expenses.splice(i, 1);
            updateDashboard();
        });

        actionCell.appendChild(deleteButton);

        row.appendChild(nameCell);
        row.appendChild(categoryCell);
        row.appendChild(amountCell);
        row.appendChild(actionCell);

        expenseList.appendChild(row);
    }
}

// 7. FUNCTION TO UPDATE THE DASHBOARD
function updateDashboard() {

    const totalExpenses = calculateTotalExpenses();

    const remainingBalance = calculateBalance(
        monthlyBudget,
        totalExpenses
    );

    // Update dashboard information
    budgetDisplay.textContent =
        "KSh " + monthlyBudget.toLocaleString("en-KE", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        });

    expensesDisplay.textContent =
        "KSh " + totalExpenses.toLocaleString("en-KE", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        });

    balanceDisplay.textContent =
        "KSh " + remainingBalance.toLocaleString("en-KE", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        });

    // Update expense records and budget feedback
    displayExpenses();
    updateBudgetMessage(remainingBalance);

    // Display results in the console too
    console.log("SpendWise Budget Summary");
    console.log("Monthly Budget: KSh " + monthlyBudget);
    console.log("Total Expenses: KSh " + totalExpenses);
    console.log("Remaining Balance: KSh " + remainingBalance);
}

// 8. EVENT LISTENER FOR THE BUDGET FORM
budgetForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const enteredBudget = Number(budgetInput.value);

    if (!Number.isFinite(enteredBudget) || enteredBudget <= 0) {
        alert("Please enter a valid budget greater than zero.");
        return;
    }

    monthlyBudget = enteredBudget;

    updateDashboard();

    alert("Your monthly budget has been saved successfully!");
});

// 9. EVENT LISTENER FOR THE EXPENSE FORM
expenseForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const name = expenseName.value.trim();
    const amount = Number(expenseAmount.value);
    const category = expenseCategory.value;

    // Validate user input using conditionals
    if (name === "") {
        alert("Please enter an expense name.");
        return;
    }

    if (!Number.isFinite(amount) || amount <= 0) {
        alert("Please enter a valid expense amount.");
        return;
    }

    if (category === "") {
        alert("Please select an expense category.");
        return;
    }

    if (monthlyBudget <= 0) {
        alert("Please set your monthly budget before adding expenses.");
        return;
    }

    // Store expense as an object inside the array
    const newExpense = {
        name: name,
        amount: amount,
        category: category
    };

    expenses.push(newExpense);

    // Update the dashboard after adding an expense
    updateDashboard();

    // Clear the form
    expenseForm.reset();
});

// 10. INITIAL DASHBOARD DISPLAY
updateDashboard();
