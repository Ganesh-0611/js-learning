const requestId = 101;
const requester = "Charan";
const amount = 75000;
const isUrgent = true;
const items = ["item1","item2","item3"];
console.log(`Request ${requestId} by ${requester} for ₹${amount} has ${items.length} items`);

const gstRate = 0.18
const GSTamt = amount * gstRate;
console.log(`GST amount is ₹${GSTamt}`);
const TotalIncGST  = amount + GSTamt;
console.log(`Total amount inclusive of GST is ₹${TotalIncGST}`);

const needDirector = TotalIncGST > 100000 || isUrgent;
console.log(`Needs director approval: ${needDirector}`);

console.log("5" + 3); // 53 as it will append 
console.log("5" - 3); // 2 as it converts to number and then substract
console.log(0 === false); //False because both 0 and false are two differet data types
console.log(null == undefined); //True as loose ==
console.log(typeof null); //object bug

console.log("10" * "2"); //20
console.log("10" + 5 - 2); //103
console.log(Number("75000") + 18); //75018
console.log(1 == "1", 1 === "1"); //True,False