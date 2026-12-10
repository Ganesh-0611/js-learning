//Function declaration

function getApprovalLevel(amount){
    if(amount<=0) return "Invalid";
    if(amount<=50000) return "Auto-Approved";
    if(amount<=100000) return "Manager";
    if(amount<=500000) return "Director";
    return "CFO";
}

console.log(getApprovalLevel(30000));
console.log(getApprovalLevel(750000));

//Default parameters

function calculateGst(amount, rate=0.18){
    return amount*rate;
}

console.log(calculateGst(10000));        // 1800 (uses default 0.18)
console.log(calculateGst(10000,0.05));   // 500

//Arrow functions (the modern short form)

const calculateTotal=(amount,gst) => {
    return amount + gst;
}

// one expression → no braces, no return keyword needed (implicit return)
const double = (n) => n * 2;

// exactly one parameter → brackets optional
const isValid = n => n > 0;

console.log(calculateTotal(10000,1800));
console.log(double(21));
console.log(isValid(-5));

//Functions are values, and callbacks

function processRows(rows, handler) {
    for (let i = 0; i < rows.length; i++){
        handler(rows[i], i + 1); // call the function we were given
    }
}

const rows = ["12000", "abc", "45000"];

processRows(rows, (value, rowNo) => {
    console.log(`Row ${rowNo}: ${value}`);
})

// Scope: where variables are visible

const company = "Continental";  // global scope: visible everywhere

function showScope() {
    const project = "TrailR";   // function scope: only inside this function
    if (true) {
        const team = "Fiori";   // block scope: only inside these { }
        console.log(company, project, team);  // all visible here
    }
    // console.log(team);   // ❌ ReferenceError: team is not defined
}

showScope();
// console.log(project);  // ❌ ReferenceError

//Closures

function createIdGenerator(prefix){
    let counter = 0;         // private to this generator
    return () => {
        counter++;
        return `${prefix}-${String(counter).padStart(4,0)}`;
    }
}

const nextRequestId = createIdGenerator("PR");
console.log(nextRequestId());   // PR-0001
console.log(nextRequestId());   // PR-0002

const nextInvoiceId = createIdGenerator("INV");
console.log(nextInvoiceId());   // INV-0001 (its own separate counter)