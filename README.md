
# SpendWise - Interactive Budget Tracker

## Project Description

SpendWise is a simple and interactive budgeting application that helps users manage their monthly budgets and track their expenses.

Users can set a monthly budget, add expenses, view their total spending, calculate their remaining balance, and delete expense records.

## Improvements Made This Week

This week, SpendWise was upgraded from a basic JavaScript foundation into an interactive budgeting application.

The improvements include:

- Added a form for setting a monthly budget.
- Added a form for recording expenses.
- Added automatic expense calculations.
- Added dynamic dashboard updates.
- Added expense categories.
- Added the ability to delete expense records.
- Added budget status messages.

## 1. Conditional Statements

Conditional statements allow SpendWise to make decisions based on user information.

The project uses `if`, `else if`, and `else` statements to:

- Check whether the budget is valid.
- Check whether an expense amount is valid.
- Prevent expenses from being added before a budget is set.
- Warn users when they exceed their budget.
- Inform users when their remaining balance is low.

## 2. Arrays

SpendWise uses an array called `expenses` to store multiple expense records.

Each expense is stored as an object containing:

- Expense name.
- Expense amount.
- Expense category.

The `push()` method adds new expenses to the array, while `splice()` removes an expense when the user clicks Delete.

## 3. Loops

The project uses `for` loops to:

- Calculate the total amount spent.
- Go through all stored expenses.
- Display expense records in the dashboard.

Loops make it easier to process multiple expense records without writing repeated code.

## 4. DOM Manipulation

DOM manipulation allows JavaScript to update the webpage without reloading it.

SpendWise uses:

- `document.getElementById()` to select webpage elements.
- `document.createElement()` to create expense table rows and cells.
- `textContent` to display expense information.
- `appendChild()` to add elements to the webpage.
- `innerHTML` to clear or update the expense list.
- `classList.add()` to apply budget status styling.

## 5. Event Handling

SpendWise uses event listeners to respond to user actions.

The application listens for:

- Budget form submission.
- Expense form submission.
- Delete button clicks.

The `preventDefault()` method prevents forms from reloading the webpage when submitted.

These events allow users to interact with the application and see updated results immediately.

## 6. Budget Calculations

The application uses reusable functions to calculate:

**Total Expenses**

Total Expenses = Sum of all recorded expense amounts.

**Remaining Balance**

Remaining Balance = Monthly Budget - Total Expenses.

The `calculateTotalExpenses()` function adds all expense amounts.

The `calculateBalance()` function calculates the remaining balance.

The `updateDashboard()` function refreshes the displayed budget information.

## 7. Challenges Encountered and Solutions

### Challenge 1: Managing Multiple Expenses

It was difficult to manage several expense records using individual variables.

Solution: An array of expense objects was introduced to store multiple records in one collection.

### Challenge 2: Updating the Dashboard

The dashboard initially displayed static information.

Solution: DOM manipulation was used to update budget totals and expense records dynamically.

### Challenge 3: Validating User Input

Invalid or empty values could affect budget calculations.

Solution: Conditional statements were added to validate budget amounts, expense names, and expense categories.

### Challenge 4: Handling User Actions

The application needed to respond to button clicks and form submissions.

Solution: Event listeners were added to handle form submissions and expense deletion.

## 8. How to Run the Project

1. Open the SpendWise folder in Visual Studio Code.
2. Open `index.html` in a web browser.
3. Enter a monthly budget.
4. Add expenses using the expense form.
5. View the updated dashboard and expense table.
6. Delete an expense using its Delete button.
7. Open the browser console using F12 to view calculation results.

## 9. Project Files

- `index.html` - Structure of the application.
- `style.css` - Styling and responsive layout.
- `script.js` - JavaScript functionality and calculations.
- `README.md` - Project documentation.

## Conclusion

SpendWise now demonstrates JavaScript decision making, arrays, loops, DOM manipulation, and event handling.

The application responds to user actions and updates its budget information dynamically.
