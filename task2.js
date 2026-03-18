// 1. Grocery Bill Calculator
// ===============================
function calculateBill() {
    let items = parseInt(prompt("Enter number of items:"));
    let total = 0;

    for (let i = 1; i <= items; i++) {
        let price = parseFloat(prompt("Enter price of item " + i + ":"));
        total += price;
    }

    if (total > 5000) {
        total = total - (total * 0.10);
    }

    console.log("Final Grocery Bill: " + total);
}


// ===============================
// 2. Student Result System
// ===============================
function calculateGrade(avg) {
    if (avg >= 80) return "A";
    else if (avg >= 60) return "B";
    else if (avg >= 40) return "C";
    else return "Fail";
}

function studentResult() {
    let name = prompt("Enter student name:");
    let total = 0;

    for (let i = 1; i <= 5; i++) {
        let marks = parseFloat(prompt("Enter marks for subject " + i + ":"));
        total += marks;
    }

    let average = total / 5;
    let grade = calculateGrade(average);

    console.log("Student Name: " + name);
    console.log("Total Marks: " + total);
    console.log("Average: " + average);
    console.log("Grade: " + grade);
}


// ===============================
// 3. ATM Withdrawal System
// ===============================
let balance = 10000;

function withdrawMoney() {
    for (let i = 1; i <= 3; i++) {
        let amount = parseFloat(prompt("Enter amount to withdraw:"));

        if (amount > balance) {
            console.log("Insufficient balance");
        } else {
            balance -= amount;
            console.log("Withdrawal successful");
            console.log("Remaining balance: " + balance);
        }
    }
}


// ===============================
// 4. Restaurant Order System
// ===============================
function calculateOrder() {
    let item = prompt("Enter item (burger/pizza/drink):").toLowerCase();
    let quantity = parseInt(prompt("Enter quantity:"));

    let price = 0;

    if (item === "burger") price = 500;
    else if (item === "pizza") price = 1200;
    else if (item === "drink") price = 200;
    else {
        console.log("Invalid item selected");
        return;
    }

    let total = price * quantity;

    if (total > 2000) {
        total = total - (total * 0.15);
    }

    console.log("Final Restaurant Bill: " + total);
}


// ===============================
// 5. Employee Salary Calculator
// ===============================
function calculateSalary(hours) {
    let rate = 500;

    if (hours > 40) {
        return (40 * rate) + ((hours - 40) * rate * 1.5);
    } else {
        return hours * rate;
    }
}

function employeeSalary() {
    for (let i = 1; i <= 3; i++) {
        let name = prompt("Enter employee name:");
        let hours = parseFloat(prompt("Enter hours worked:"));

        let salary = calculateSalary(hours);

        console.log("Employee Name: " + name);
        console.log("Salary: " + salary);
    }
}


// ===============================
// MAIN MENU (Run Programs)
// ===============================
let choice;

do {
    choice = prompt(
        "Select Program:\n" +
        "1. Grocery Bill\n" +
        "2. Student Result\n" +
        "3. ATM System\n" +
        "4. Restaurant Order\n" +
        "5. Employee Salary\n" +
        "6. Exit"
    );

    switch (choice) {
        case "1":
            calculateBill();
            break;
        case "2":
            studentResult();
            break;
        case "3":
            withdrawMoney();
            break;
        case "4":
            calculateOrder();
            break;
        case "5":
            employeeSalary();
            break;
        case "6":
            console.log("Program exited");
            break;
        default:
            console.log("Invalid choice");
    }

} while (choice !== "6");