// ===== Exercise 0: Excel validation with "too high" =====
const uploadedAmounts = ["12000", "abc", "45000", "", "-500", "300000", "750000"];

let total = 0;
let invalidCount = 0;
let tooHighCount = 0;

for (let i = 0; i < uploadedAmounts.length; i++) {
  const value = uploadedAmounts[i];
  const rowNo = i + 1;
  const num = Number(value);

  if (value === "" || Number.isNaN(num) || num <= 0) {
    console.log(`Row ${rowNo}: invalid value "${value}"`);
    invalidCount++;
  } else if (num > 500000) {
    console.log(`Row ${rowNo}: amount too high ₹${num}`);
    tooHighCount++;
  } else {
    console.log(`Row ${rowNo}: valid ₹${num}`);
    total += num;
  }
}

console.log(`Total of valid amounts: ₹${total}`);
console.log(`Invalid rows: ${invalidCount}`);
console.log(`Too-high rows: ${tooHighCount}`);


// ===== Exercise 1 + 3: validateAmount (arrow function) =====
const validateAmount = (value) => {
  if (value === "") return "empty";
  const num = Number(value);
  if (Number.isNaN(num)) return "not a number";
  if (num <= 0) return "must be positive";
  if (num > 500000) return "too high";
  return "ok";
};

console.log(validateAmount("600000")); // too high
console.log(validateAmount("1000"));   // ok
console.log(validateAmount(""));       // empty
console.log(validateAmount("abc"));    // not a number
console.log(validateAmount("0"));      // must be positive

// The Excel loop rewritten with the function: much shorter
for (let i = 0; i < uploadedAmounts.length; i++) {
  const result = validateAmount(uploadedAmounts[i]);
  console.log(`Row ${i + 1}: ${result}`);
}


// ===== Exercise 2: calculateTotal =====
function calculateTotal(amount, gstRate = 0.18, discount = 0) {
  const discounted = amount - discount;
  const gst = discounted * gstRate;
  return discounted + gst;
}

console.log(calculateTotal(100000));               // 118000
console.log(calculateTotal(100000, 0.18, 10000));  // 106200


// ===== Exercise 3: getApprovalLevel as an arrow function =====
const getApprovalLevel = (amount) => {
  if (amount <= 0) return "Invalid";
  if (amount <= 50000) return "Auto-approved";
  if (amount <= 100000) return "Manager";
  if (amount <= 500000) return "Director";
  return "CFO";
};

console.log(getApprovalLevel(50000));   // Auto-approved


// ===== Exercise 4: callback =====
function applyToEach(amounts, fn) {
  for (let i = 0; i < amounts.length; i++) {
    console.log(fn(amounts[i]));
  }
}

const amounts = [30000, 80000, 250000, 900000];

applyToEach(amounts, getApprovalLevel);            // pass the function itself, no ()
// Auto-approved, Manager, Director, CFO

applyToEach(amounts, (amount) => amount * 1.18);   // amount including GST
// 35400, 94400, 295000, 1062000


// ===== Exercise 5: closure – budget tracker =====
function createBudgetTracker(budget) {
  let remaining = budget;              // private: only spend() can change it

  return (amount) => {                 // this inner function "remembers" remaining
    if (amount > remaining) {
      return `Rejected, only ₹${remaining} left`;
    }
    remaining -= amount;
    return `Approved, remaining ₹${remaining}`;
  };
}

const spend = createBudgetTracker(100000);
console.log(spend(30000));   // Approved, remaining ₹70000
console.log(spend(50000));   // Approved, remaining ₹20000
console.log(spend(40000));   // Rejected, only ₹20000 left
console.log(spend(20000));   // Approved, remaining ₹0


// ===== Exercise 6: scope prediction =====
let x = 10;
function test() {
  let x = 20;
  if (true) {
    let x = 30;
    console.log("A", x);   // A 30
  }
  console.log("B", x);     // B 20
}
test();
console.log("C", x);       // C 10