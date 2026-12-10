// if / else if / else
const amount = 120000;

if (amount > 500000) {
  console.log("Needs CFO approval");
} else if (amount > 100000) {
  console.log("Needs director approval");
} else if (amount > 0) {
  console.log("Manager approval is enough");
} else {
  console.log("Invalid amount");
}

// Ternary operator (short if/else)
const status = amount > 100000 ? "High value" : "Normal";
console.log(status); //condition ? valueIfTrue : valueIfFalse. Use it for simple choices, 
                     //especially inside template strings and UI5 expression bindings. Don't nest ternaries; that becomes unreadable.

// switch
const statusCode = "A";

switch (statusCode) {
  case "N":
    console.log("New");
    break;
  case "S":
    console.log("Submitted");
    break;
  case "A":
    console.log("Approved");
    break;
  case "R":
    console.log("Rejected");
    break;
  default:
    console.log("Unknown status");
} //switch uses === comparison.

// for loop
for (let i = 1; i <= 5; i++) {
  console.log(`Processing request ${i}`);
}

const items = ["Laptop", "Mouse", "Monitor"];
for (let i = 0; i < items.length; i++) {
  console.log(`${i + 1}. ${items[i]}`);
} //Arrays start at index 0, so the last index is length - 1.

//for...of (the modern way for arrays)
for (const item of items) {
  console.log(item);
} //It's cleaner when you don't need the index. You'll use this a lot in CAP handlers, e.g. for (const row of req.data.items)

//while loop
let remainingBudget = 100000;
let month = 0;

while (remainingBudget > 0) {
  remainingBudget -= 30000;   // same as remainingBudget = remainingBudget - 30000
  month++;
}
console.log(`Budget runs out in month ${month}`); //Make sure the condition eventually becomes false, or you get an infinite loop. 
                                                  //If that happens, press Ctrl+C in the terminal to stop it.

// break and continue
const amounts = [5000, -200, 12000, 0, 800000, 3000];

for (const a of amounts) {
  if (a <= 0) {
    console.log(`Skipping invalid amount ${a}`);
    continue;          // skip to the next item
  }
  if (a > 500000) {
    console.log(`Stopping: ${a} needs manual review`);
    break;             // exit the loop completely
  }
  console.log(`Processing ${a}`);
}                                   
