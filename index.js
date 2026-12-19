
/* -------------------------------------------------------------------------
   1) Personalized Greeting — Easy
   Ask the user for their name and age, then print a personalized message.
   Example: name = "Ahmed", age = "20"
            -> "Hello Ahmed! You are 20 years old and you were born around 2006"
   ------------------------------------------------------------------------- */
function question1() {
  const name = prompt("1) Enter your name:");
  const age = Number(prompt("1) Enter your age:"));

  // Birth year = current year - age (Ahmed, 20 in 2026 -> 2006)
  const currentYear = new Date().getFullYear();
  const birthYear = currentYear - age;

  console.log("Hello " + name + "! You are " + age + " years old and you were born around " + birthYear);
}


/* -------------------------------------------------------------------------
   2) Currency Converter — Easy
   Get an amount in EGP and convert it to USD, EUR and GBP.
   Rates: USD = 47.22, EUR = 54.35, GBP = 61.95
   Example: 1000 -> "1000 EGP = $21.18 USD, €18.40 EUR, £16.14 GBP"
   ------------------------------------------------------------------------- */
function question2() {
  const egp = Number(prompt("2) Enter the amount in EGP:"));

  const usdRate = 47.22;
  const eurRate = 54.35;
  const gbpRate = 61.95;

  // 1000 / 47.22 = 21.1775 -> 21.18 (the real division, rounded to 2 decimals)
  const usd = (egp / usdRate).toFixed(2);
  const eur = (egp / eurRate).toFixed(2);
  const gbp = (egp / gbpRate).toFixed(2);

  console.log(egp + " EGP = $" + usd + " USD, €" + eur + " EUR, £" + gbp + " GBP");
}


/* -------------------------------------------------------------------------
   3) Even or Odd Checker — Easy
   Get a number from the user and check if it is even or odd.
   Example: 24 -> "24 is an even number" / 17 -> "17 is an odd number"
   ------------------------------------------------------------------------- */
function question3() {
  const number = Number(prompt("3) Enter a number:"));

  if (number % 2 === 0) {
    console.log(number + " is an even number");
  } else {
    console.log(number + " is an odd number");
  }
}


/* -------------------------------------------------------------------------
   4) Time of Day Greeting — Easy
   Declare a variable hour (0 - 23) and greet depending on it.
   0-11  -> "Good morning!"
   12-17 -> "Good afternoon!"
   18-23 -> "Good evening!"
   ------------------------------------------------------------------------- */
function question4() {
  const hour = 20; // try 8, 14 or 20 to see the three cases

  if (hour >= 0 && hour <= 11) {
    console.log("Good morning!");
  } else if (hour >= 12 && hour <= 17) {
    console.log("Good afternoon!");
  } else {
    console.log("Good evening!");
  }
}


/* -------------------------------------------------------------------------
   5) Average Score Calculator — Easy
   Ask for three subject scores, calculate the average and show pass/fail.
   Pass is an average of 50 or more.
   Example: 60, 70, 55 -> "Average: 61.67, Status: Pass"
   ------------------------------------------------------------------------- */
function question5() {
  const score1 = Number(prompt("5) Enter the first score:"));
  const score2 = Number(prompt("5) Enter the second score:"));
  const score3 = Number(prompt("5) Enter the third score:"));

  const average = (score1 + score2 + score3) / 3;

  let status;
  if (average >= 50) {
    status = "Pass";
  } else {
    status = "Fail";
  }

  console.log("Average: " + average.toFixed(2) + ", Status: " + status);
}


/* -------------------------------------------------------------------------
   6) Simple Calculator — Easy
   Get two numbers and an operator (+ - * /), then show the result.
   Example: 10, 5, "+" -> "10 + 5 = 15"
   ------------------------------------------------------------------------- */
function question6() {
  const num1 = Number(prompt("6) Enter the first number:"));
  const num2 = Number(prompt("6) Enter the second number:"));
  const operator = prompt("6) Enter the operator: +  -  *  /");

  let result;

  switch (operator) {
    case "+":
      result = num1 + num2;
      break;
    case "-":
      result = num1 - num2;
      break;
    case "*":
      result = num1 * num2;
      break;
    case "/":
      result = num1 / num2;
      break;
    default:
      result = "Invalid operator";
  }

  if (result === "Invalid operator") {
    console.log(result);
  } else {
    console.log(num1 + " " + operator + " " + num2 + " = " + result);
  }
}


/* -------------------------------------------------------------------------
   7) Multiplication Table — Easy
   Get a number and print its multiplication table from 1 to 10.
   Example: 7 -> "7 x 1 = 7", "7 x 2 = 14", ... , "7 x 10 = 70"
   ------------------------------------------------------------------------- */
function question7() {
  const number = Number(prompt("7) Enter a number:"));

  for (let i = 1; i <= 10; i++) {
    console.log(number + " x " + i + " = " + number * i);
  }
}


/* -------------------------------------------------------------------------
   8) Even Numbers Printer — Easy
   Use a for loop to print the even numbers from 2 to 10.
   Expected console output: 246810
   ------------------------------------------------------------------------- */
function question8() {
  let output = "";

  for (let i = 2; i <= 10; i++) {
    if (i % 2 === 0) {
      output = output + i; // 2, then 24, then 246 ...
    }
  }

  console.log(output);
}


/* -------------------------------------------------------------------------
   9) Factorial Calculator — Easy
   Use a for loop to calculate the factorial of 5 (5*4*3*2*1).
   Only the final result is logged.
   Expected console output: 120
   ------------------------------------------------------------------------- */
function question9() {
  let factorial = 1;

  for (let i = 5; i >= 1; i--) {
    factorial = factorial * i;
  }

  console.log(factorial);
}


/* -------------------------------------------------------------------------
   10) Smallest Integer Finder — Easy
   Use a while loop to find the smallest integer n where n * n > 50.
   Expected console output: 8   (because 7 * 7 = 49 and 8 * 8 = 64)
   ------------------------------------------------------------------------- */
function question10() {
  let n = 1;

  while (n * n <= 50) {
    n++;
  }

  console.log(n);
}


/* -------------------------------------------------------------------------
   11) Value Swapper — Intermediate
   Get two numbers from the user and swap them without a third variable.
   Example: 5, 10 -> "After Swapping: num1=10, num2=5"
   ------------------------------------------------------------------------- */
function question11() {
  let num1 = Number(prompt("11) Enter the first number:"));
  let num2 = Number(prompt("11) Enter the second number:"));

  // Swapping with arithmetic only, no third variable
  num1 = num1 + num2; // num1 now holds the sum
  num2 = num1 - num2; // sum - num2 = the original num1
  num1 = num1 - num2; // sum - new num2 = the original num2

  console.log("After Swapping: num1=" + num1 + ", num2=" + num2);
}


/* -------------------------------------------------------------------------
   12) Movie Access Checker — Easy
   Get the user's age and ticket status, then decide if they can enter.
   Access is granted when age >= 18 OR the user has a ticket.
   Example: age 16 + ticket "yes" -> "Access granted: true"
   ------------------------------------------------------------------------- */
function question12() {
  const age = Number(prompt("12) Enter your age:"));
  const ticketAnswer = prompt("12) Do you have a ticket? (yes / no)");

  // "yes" becomes true, anything else becomes false
  const hasTicket = ticketAnswer.toLowerCase() === "yes";

  const canEnter = age >= 18 || hasTicket;

  console.log("Access granted: " + canEnter);
}


/* -------------------------------------------------------------------------
   13) Largest Number Finder — Easy
   Get three numbers and find the largest one using nested if statements.
   Example: 45, 67, 23 -> "Largest number is: 67"
   ------------------------------------------------------------------------- */
function question13() {
  const a = Number(prompt("13) Enter the first number:"));
  const b = Number(prompt("13) Enter the second number:"));
  const c = Number(prompt("13) Enter the third number:"));

  let largest;

  if (a >= b) {
    if (a >= c) {
      largest = a;
    } else {
      largest = c;
    }
  } else {
    if (b >= c) {
      largest = b;
    } else {
      largest = c;
    }
  }

  console.log("Largest number is: " + largest);
}


/* -------------------------------------------------------------------------
   14) Salary Calculator — Easy
   Get the hours worked and the hourly rate. Hours above 40 are paid 1.5x.
   Example: 45 hours, rate 20 -> "Regular: $800, Overtime: $150, Total: $950"
   ------------------------------------------------------------------------- */
function question14() {
  const hours = Number(prompt("14) Enter the hours worked:"));
  const rate = Number(prompt("14) Enter the hourly rate:"));

  const normalHours = 40;
  let regularPay;
  let overtimePay;

  if (hours > normalHours) {
    regularPay = normalHours * rate;
    overtimePay = (hours - normalHours) * rate * 1.5;
  } else {
    regularPay = hours * rate;
    overtimePay = 0;
  }

  const total = regularPay + overtimePay;

  console.log("Regular: $" + regularPay + ", Overtime: $" + overtimePay + ", Total: $" + total);
}


/* -------------------------------------------------------------------------
   15) BMI Calculator — Easy
   Get weight (kg) and height (m), calculate the BMI and categorize it.
   Underweight < 18.5 | Normal 18.5 - 24.9 | Overweight 25 - 29.9 | Obese 30+
   Example: 70 kg, 1.75 m -> "BMI: 22.86 - Normal weight"
   ------------------------------------------------------------------------- */
function question15() {
  const weight = Number(prompt("15) Enter your weight in kg:"));
  const height = Number(prompt("15) Enter your height in meters:"));

  const bmi = weight / (height * height);

  let category;

  if (bmi < 18.5) {
    category = "Underweight";
  } else if (bmi < 25) {
    category = "Normal weight";
  } else if (bmi < 30) {
    category = "Overweight";
  } else {
    category = "Obese";
  }

  console.log("BMI: " + bmi.toFixed(2) + " - " + category);
}


/* -------------------------------------------------------------------------
   16) Shopping Cart Total — Intermediate
   Get the purchase amount, add 10% tax, take 5% off when the amount is
   more than $100, then show the final price.
   Example: 120 -> "Subtotal: $120, Tax: $12, Discount: $6, Final: $126"
   ------------------------------------------------------------------------- */
function question16() {
  const amount = Number(prompt("16) Enter the purchase amount:"));

  const tax = amount * 0.10;

  let discount = 0;
  if (amount > 100) {
    discount = amount * 0.05;
  }

  const finalPrice = amount + tax - discount;

  console.log("Subtotal: $" + amount + ", Tax: $" + tax + ", Discount: $" + discount + ", Final: $" + finalPrice);
}


/* -------------------------------------------------------------------------
   17) ATM Simulator — Easy
   Ask for the operation (1: Balance, 2: Withdraw, 3: Deposit) and the amount.
   Example: operation 2, amount 100, balance 500 -> "Withdrew $100. New balance: $400"
   ------------------------------------------------------------------------- */
function question17() {
  let currentBalance = 500;

  const operation = prompt("17) Choose an operation:\n1 = Balance\n2 = Withdraw\n3 = Deposit");

  switch (operation) {
    case "1":
      console.log("Your balance is: $" + currentBalance);
      break;

    case "2": {
      const amount = Number(prompt("17) Enter the amount to withdraw:"));
      currentBalance = currentBalance - amount;
      console.log("Withdrew $" + amount + ". New balance: $" + currentBalance);
      break;
    }

    case "3": {
      const amount = Number(prompt("17) Enter the amount to deposit:"));
      currentBalance = currentBalance + amount;
      console.log("Deposited $" + amount + ". New balance: $" + currentBalance);
      break;
    }

    default:
      console.log("Invalid operation");
  }
}


/* -------------------------------------------------------------------------
   18) FizzBuzz — Easy
   Print the numbers from 1 to 100, but:
   multiples of 3 -> "Fizz", multiples of 5 -> "Buzz",
   multiples of both -> "FizzBuzz".
   ------------------------------------------------------------------------- */
function question18() {
  for (let i = 1; i <= 100; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
      console.log("FizzBuzz");
    } else if (i % 3 === 0) {
      console.log("Fizz");
    } else if (i % 5 === 0) {
      console.log("Buzz");
    } else {
      console.log(i);
    }
  }
}


/* -------------------------------------------------------------------------
   19) Star Pattern Printer — Hard
   Print a left-aligned triangle of stars using nested for loops.
   Example: rows = 5 ->
   *
   **
   ***
   ****
   *****
   ------------------------------------------------------------------------- */
function question19() {
  const rows = Number(prompt("19) Enter the number of rows:"));

  for (let line = 1; line <= rows; line++) {
    let stars = "";

    for (let star = 1; star <= line; star++) {
      stars = stars + "*";
    }

    console.log(stars);
  }
}


/* -------------------------------------------------------------------------
   20) Sum of Digits — Medium
   Get a number and add up all of its digits using a loop.
   Example: 123 -> "Sum of digits: 6" / 4097 -> "Sum of digits: 20"
   ------------------------------------------------------------------------- */
function question20() {
  const number = prompt("20) Enter a number:");

  let sum = 0;

  for (let i = 0; i < number.length; i++) {
    sum = sum + Number(number[i]);
  }

  console.log("Sum of digits: " + sum);
}


/* -------------------------------------------------------------------------
   Runs every question one after the other (used by the "Run all" button).
   ------------------------------------------------------------------------- */
function runAll() {
  const questions = [
    question1, question2, question3, question4, question5,
    question6, question7, question8, question9, question10,
    question11, question12, question13, question14, question15,
    question16, question17, question18, question19, question20
  ];

  for (let i = 0; i < questions.length; i++) {
    console.log("----- Question " + (i + 1) + " -----");
    questions[i]();
  }
}
