//კაფეს შეკვეთა

//ცვლადები
const cafeName = "Corner Cafe";
const address = "Tbilisi, Georgia";
const customerName = "Nnino";
const drink = "latte";
let cupCount = 1;
let totalPrice = 6;
let isPaid = false;

//კაფე იხსნება
console.log(cafeName + " is open");

console.log("Customer: " + customerName);
console.log("Order: " + cupCount + " " + drink);
console.log("Total: " + totalPrice + " GEL \n");
console.log("Paid: " + isPaid + "\n");

//ტიპი
console.log(typeof customerName, typeof cupCount, typeof isPaid, "\n");

//template literal გადაწერა
console.log(`Customer: ${customerName}`);
console.log(`Order: ${cupCount} ${drink}`);
console.log(`Total: ${totalPrice} GEL`);
console.log(`Paid: ${isPaid}`);

//ახალი ცვლადი
const phoneNumber = "555-1234";
const tableNumber = 5;

//  შეკვეთა იცვლება
cupCount = cupCount + 1;
totalPrice = totalPrice + 6;
isPaid = true;

console.log("\n--- after changes ---\n");
console.log(`Customer: ${customerName}`);
console.log(`Order: ${cupCount} x ${drink}`);
console.log(`Total: ${totalPrice} GEL`);
console.log(`Paid: ${isPaid}`);
console.log(`Phone: ${phoneNumber}`);
console.log(`Table: ${tableNumber}`);

//სრული ჩეკი
console.log(`
---------------------------

${cafeName}
${address}

---------------------------
date: ${new Date().toLocaleString()}    
Table: ${tableNumber}
---------------------------
Customer: ${customerName}
Order: ${cupCount} x ${drink}
Total: ${totalPrice} GEL
Status: ${isPaid ? "Paid" : "Not Paid"}
Phone: ${phoneNumber}

`);