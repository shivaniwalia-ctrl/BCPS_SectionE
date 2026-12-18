const menuItems = [
    { id: 1, name: "Margherita Pizza", price: 280, available: true },
    { id: 2, name: "Veg Burger", price: 120, available: true },
    { id: 3, name: "Paneer Tikka Roll", price: 180, available: true },
    { id: 4, name: "Cold Coffee", price: 140, available: false },
    { id: 5, name: "Pasta Alfredo", price: 320, available: true }
];

let specialInstruction = null;
let orderStatus;
let orderIds = [101, 102, 103];
let isOrderValid = true;

let customerName = prompt("Enter your name:");
let quantity = Number(prompt("Enter the quantity of food items ordered (e.g., 2):"));
let isRegisteredMember = confirm("Are you a registered member of the restaurant?\nClick OK for Yes, Cancel for No.");

const foundItem = menuItems.find(item => item.id === 1);
console.log("1. Item found with ID 1 (find()):", foundItem);

const availableItemNames = menuItems
    .filter(item => item.available)
    .map(item => item.name);
console.log("2. Names of all available food items (map()):", availableItemNames);

const itemsBelow200 = menuItems.filter(item => item.price < 200);
console.log("3. Food items priced below ₹200 (filter()):", itemsBelow200);

console.log("4. Name and price of each available food item (forEach()):");
menuItems.forEach(item => {
    if (item.available) {
        console.log(`   - ${item.name}: ₹${item.price}`);
    }
});

const totalMenuValue = menuItems.reduce((sum, item) => sum + item.price, 0);
console.log("5. Total value of all food items in the menu (reduce()): ₹" + totalMenuValue);

const selectedItem = foundItem;
let totalOrderAmount = selectedItem.price * quantity;
let billAmount = 0;
billAmount += totalOrderAmount;

let isEligibleForDiscount = billAmount >= 500;
let qualifiesMemberDiscount = isRegisteredMember && isEligibleForDiscount;

let discountRate = qualifiesMemberDiscount
    ? 0.15
    : (isEligibleForDiscount ? 0.05 : 0);

let discountAmount = billAmount * discountRate;
let finalPayableAmount = billAmount;
finalPayableAmount -= discountAmount;
orderStatus = "Confirmed";

let orderSummaryObj = {
    customer: customerName,
    item: selectedItem.name,
    qty: quantity,
    member: isRegisteredMember,
    instruction: specialInstruction,
    status: orderStatus,
    recentOrderIds: orderIds,
    valid: isOrderValid
};
console.log("6. Order Summary Object:", orderSummaryObj);

alert(
    "----- FINAL ORDER BILLING SUMMARY -----\n" +
    "Customer Name: " + customerName + "\n" +
    "Selected Food Item: " + selectedItem.name + " (₹" + selectedItem.price + " each)\n" +
    "Quantity: " + quantity + "\n" +
    "Total Amount: ₹" + billAmount.toFixed(2) + "\n" +
    "Discount Received: ₹" + discountAmount.toFixed(2) + " (" + (discountRate * 100) + "%)\n" +
    "Final Payable Amount: ₹" + finalPayableAmount.toFixed(2)
);