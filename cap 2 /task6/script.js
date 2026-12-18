let customerName = prompt("Enter the customer's name:");
let purchaseAmount = Number(prompt("Enter the total purchase amount (in ₹):"));
let isPremium = confirm("Is the customer a Premium Member?\nClick OK for Yes, Cancel for No.");

let couponCode = null;
let remarks;
let purchasedItems = ["Shoes", "Jacket", "Watch"];
let discountAmount = 0;
let finalAmount = purchaseAmount;

let isEligible = purchaseAmount >= 2000;
let getsPremiumDiscount = isPremium && isEligible;

let discountRate = getsPremiumDiscount
    ? 0.20
    : (isEligible ? 0.10 : 0);

discountAmount = purchaseAmount * discountRate;
finalAmount -= discountAmount;

remarks = isEligible ? "Discount Applied" : "No discount (Purchase below ₹2000)";

let billDetails = {
    name: customerName,
    amount: purchaseAmount,
    membership: isPremium ? "Premium Member" : "Regular Member",
    discount: discountAmount,
    total: finalAmount,
    items: purchasedItems,
    coupon: couponCode,
    note: remarks
};

console.log("--- Data Types Demonstration ---");
console.log("String (customerName):", typeof customerName, customerName);
console.log("Number (purchaseAmount):", typeof purchaseAmount, purchaseAmount);
console.log("Boolean (isPremium):", typeof isPremium, isPremium);
console.log("Null (couponCode):", couponCode, "(typeof returns:", typeof couponCode + ")");
console.log("Undefined (remarks):", remarks);
console.log("Array (purchasedItems):", Array.isArray(purchasedItems), purchasedItems);
console.log("Object (billDetails):", typeof billDetails, billDetails);

alert(
    "----- FINAL BILLING SUMMARY -----\n" +
    "Customer Name: " + billDetails.name + "\n" +
    "Purchase Amount: ₹" + billDetails.amount.toFixed(2) + "\n" +
    "Membership Status: " + billDetails.membership + "\n" +
    "Discount Received: ₹" + billDetails.discount.toFixed(2) + " (" + (discountRate * 100) + "%)\n" +
    "Final Payable Amount: ₹" + billDetails.total.toFixed(2) + "\n" +
    "Note: " + billDetails.note
);