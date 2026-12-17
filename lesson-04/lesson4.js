// Arrays and array methods
const requests = [
  { id: 1, requester: "Charan", amount: 30000,  status: "A", category: "IT" },
  { id: 2, requester: "Priya",  amount: 120000, status: "S", category: "Travel" },
  { id: 3, requester: "Ravi",   amount: 8000,   status: "R", category: "IT" },
  { id: 4, requester: "Anita",  amount: 650000, status: "S", category: "Facilities" },
  { id: 5, requester: "Charan", amount: 45000,  status: "D", category: "Travel" },
];

// Basic array operations
const items = ["Laptop", "Mouse"];

items.push("Monitor"); // add to end -> ["Laptop". "Mouse", "Monitor"]
items.pop(); // remove from the end -> ["Laptop", "Mouse"]
items.unshift("Keyboard"); // add to start -> ["Keyboard", "Laptop", "Mouse"]
items.shift(); // remove from start

console.log(items.length);   // 2
console.log(items[0]); // "Laptop"
console.log(items.at(-1)); // "Mouse" (last item)
console.log(items.includes("Mouse")); // true
console.log(items.indexOf("Mouse")); // 1 (-1 if not found)

// forEach: do something for each item
requests.forEach((r) => {
    console.log(`${r.id}: ${r.requester} ₹${r.amount}`);
});

// map: transform each item into something new
const amounts = requests.map((r) => r.amount);
console.log(amounts);   // [30000, 120000, 8000, 650000, 45000]

const withGst = requests.map((r) => r.amount * 0.18);

const labels = requests.map((r) => `PR-${r.id} (${r.requester})`);

// filter: keep only the items that match
const submitted = requests.filter((r) => r.status === "S");
const highValue = requests.filter((r) => r.amount > 100000);
const myRequests = requests.filter((r) => r. requester === "Charan");

console.log(submitted.length);

// find and findIndex: get the first match
const req3 = requests.find((r) => r.id === 3);
console.log(req3);     // { id: 3, requester: "Ravi", ... }

const missing = requests.find((r) => r.id === 99);
console.log(missing);   // undefined (always check for this!)

const pos = requests.findIndex((r) => r.id === 4);
console.log(pos);       // 3

// some and every: yes/no questions about the array
const anyCfoLevel = requests.some((r) => r.amount > 50000);  // true (at least one)
const allPositive = requests.every((r) => r.amount > 0);  // true (all of them)

// reduce: combine everything into one value
const total = requests.reduce((sum, r) => sum + r.amount, 0);
console.log(total);

