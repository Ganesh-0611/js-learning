console.log("Hello, Charan!");

//Variables: let and const
const company = "TCS";       // cannot be reassigned
let experience = 3.5;        // can change
experience = 4;
console.log(company, experience);
// var is the old style, avoid it

//Data types
const name = "Charan";          // string
const years = 3.5;              // number (no separate int/float)
const isCertified = true;       // boolean
let manager;                    // undefined (declared, no value yet)
const approver = null;          // null (intentionally empty)
const skills = ["UI5", "CAP"];  // array
const request = { id: 1, amount: 50000 };  // object

console.log(typeof name);           // "string"
console.log(typeof years);          // "number"
console.log(typeof manager);        // "undefined"
console.log(typeof skills);         // "object" (arrays are objects)
console.log(Array.isArray(skills)); // true

// Template strings
const amount = 75000;
console.log(`Request amount is ₹${amount}`);
console.log(`Needs approval: ${amount > 50000}`);

//Operators
// arithmetic
console.log(10 + 3, 10 - 3, 10 * 3, 10 / 3, 10 % 3); // % = remainder

// comparison: ALWAYS use === and !==
console.log(5 === "5");   // false (number vs string)
console.log(5 == "5");    // true  (converts types; avoid)

// logical
const isApproved = true;
const isPaid = false;
console.log(isApproved && isPaid);  // AND → false
console.log(isApproved || isPaid);  // OR  → true
console.log(!isPaid);               // NOT → true

// Truthy and falsy
//These values count as false in a condition: false, 0, "" (empty string), null, undefined, NaN. Everything else is truthy, including "0", [] and {}.
const comment = "";
if (!comment) {
  console.log("Comment is empty");
}