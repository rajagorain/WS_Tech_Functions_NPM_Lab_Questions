const chalk = require("chalk");

// ─────────────────────────────────────────
//  Section 1: JavaScript Functions
// ─────────────────────────────────────────

// Q1: greet function
function greet(name) {
  console.log("Hello " + name);
}

// Q2: add two numbers
function add(a, b) {
  return a + b;
}

// Q3: check if number is even
function isEven(num) {
  return num % 2 === 0;
}

// Q4: square of a number
function square(n) {
  return n * n;
}

// Q5: average of three numbers
function calculateAverage(a, b, c) {
  return (a + b + c) / 3;
}

// Q6: print numbers 1 to 10
function printNumbers() {
  for (let i = 1; i <= 10; i++) {
    console.log(i);
  }
}

// Q7: find largest number
function findMax(a, b) {
  if (a > b) {
    return a;
  } else {
    return b;
  }
}

// Q8: arrow function for multiply
const multiply = (a, b) => a * b;


// ─────────────────────────────────────────
//  Testing All Functions
// ─────────────────────────────────────────

console.log("===== Section 1: JavaScript Functions =====\n");

// Q1
greet("Alice");
greet("Bob");

// Q2
console.log("add(5, 3) =", add(5, 3));

// Q3
console.log("isEven(4) =", isEven(4));
console.log("isEven(7) =", isEven(7));

// Q4
console.log("square(6) =", square(6));

// Q5
console.log("calculateAverage(10, 20, 30) =", calculateAverage(10, 20, 30));

// Q6
console.log("printNumbers():");
printNumbers();

// Q7
console.log("findMax(15, 9) =", findMax(15, 9));

// Q8
console.log("multiply(4, 5) =", multiply(4, 5));


// ─────────────────────────────────────────
//  Section 2: NPM Practice (chalk)
// ─────────────────────────────────────────

console.log("\n===== Section 2: NPM - chalk colored output =====\n");

console.log(chalk.green("This is green text"));
console.log(chalk.red("This is red text"));
console.log(chalk.yellow("This is yellow text"));
console.log(chalk.blue("This is blue text"));
console.log(chalk.magenta("This is magenta text"));
console.log(chalk.cyan.bold("This is bold cyan text"));
console.log(chalk.white.bgBlack("White text on black background"));

/*
  node_modules folder explanation (Q7):
  - node_modules is a folder created automatically when you run "npm install"
  - It contains all the packages you install (like chalk) and their own dependencies
  - You should NOT push this folder to GitHub
  - Add node_modules to .gitignore
  - Anyone can recreate it by running "npm install" using the package.json file
*/
