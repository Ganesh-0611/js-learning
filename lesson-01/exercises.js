const requestId = 101;
const requester = "Charan";
const amount = 75000;
const isUrgent = true;
const items = ["item1","item2","item3"];
console.log(`Request ${requestId} by ${requester} for ₹${amount} has ${items.length} items`);

const gstRate = 0.18
const GSTamt = amount * gstRate / 100;
console.log(`GST amount is ₹${GSTamt}`);
const TotalIncGST  = amount + GSTamt;
console.log(`Total amount inclusive of GST is ₹${TotalIncGST}`);

console.log(`Needs director approval: ${75135 > 100000}`);

console.log("5" + 3); // 53 as it will append 
console.log("5" - 3); // Invalid because cannot substract two different 
console.log(0 === false); //False because both 0 and false 
console.log(null == undefined); //True
console.log(typeof null); //object