const amount = 500000;

if (amount <= 0) {
  console.log("Invalid");
} else if (amount <= 50000) {
  console.log("Auto-approved");
} else if (amount <= 100000) {
  console.log("Manager");
} else if (amount <= 500000) {
  console.log("Director");
} else {
  console.log("CFO");
}

const statusCode = "R" 

switch(statusCode) {
    case "D":
        console.log("Draft");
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
    case "C":
        console.log("Cancelled");
        break;
    default:
        console.log("Unkown");
}

const uploadedAmounts = ["12000", "abc", "45000", "", "-500", "300000", "750000"];

let total = 0;
let invalidCount = 0;
let rejectedAmt = 0;

for (let i = 0; i < uploadedAmounts.length; i++) {
  const value = uploadedAmounts[i];
  const rowNo = i + 1;
  const num = Number(value);

  if (value === "" || Number.isNaN(num) || num <= 0) {
  console.log(`Row ${rowNo}: invalid value "${value}"`);  
    invalidCount++;
  } else if(value > 500000) {
    console.log(`Row ${rowNo}: amount too high "${value}"`)
    rejectedAmt++
  } else {
    console.log(`Row ${rowNo}: valid ₹${num}`);
    total += num;
  }
}

console.log(`Total of valid amounts: ₹${total}`);
console.log(`Invalid rows: ${invalidCount}`);
console.log(`Rejected amount: ${rejectedAmt}`)

const amt = 80000;
if  (amt > 50000) {
  console.log("Manager approval");
} else if (amt > 0){
  console.log("Auto-approved");
}

for (let i = 10; i > 0; i -= 3) { //4 TIMES
  console.log(i);
}

