// Stationery elements
const productSelect = document.getElementById('product');
const quantityStationeryInput = document.getElementById('quantityStationery');
const unitPriceInput = document.getElementById('unitPrice');

// Printing elements
const printingSelect = document.getElementById('printing');
const quantityPrintingInput = document.getElementById('quantityPrinting');
const urgentCheckbox = document.getElementById('urgent');

// Calculate button
const calculateButton = document.getElementById('calculateButton');

// Display elements
const displayStationerySubtotal = document.getElementById('displayStationerySubtotal');
const displayPrintingSubtotal = document.getElementById('displayPrintingSubtotal');
const displayTotal = document.getElementById('displayTotal');
const displayTax = document.getElementById('displayTax');
const displayDelivery = document.getElementById('displayDelivery');
const displayGrandTotal = document.getElementById('displayGrandTotal');

// Update unit price when product changes
productSelect.addEventListener('change', () => {
    const selectedOption = productSelect.options[productSelect.selectedIndex];
    unitPriceInput.value = selectedOption.value ? '₹' + selectedOption.value : '';
});

// Calculate on button click
calculateButton.addEventListener('click', () => {
    // Stationery calculation
    const product = productSelect.value;
    const quantityStationery = parseFloat(quantityStationeryInput.value) || 0;
    const unitPrice = parseFloat(productSelect.value) || 0;
    const stationerySubtotal = quantityStationery * unitPrice;
    const stationeryDiscount = quantityStationery > 20 ? stationerySubtotal * 0.1 : 0;
    const stationeryTotal = stationerySubtotal - stationeryDiscount;

    // Printing calculation
    const printTypeCost = parseFloat(printingSelect.value) || 0;
    const quantityPrinting = parseFloat(quantityPrintingInput.value) || 0;
    const urgencyFee = urgentCheckbox.checked ? 50 : 0;
    const printingSubtotal = quantityPrinting * printTypeCost + urgencyFee;
    const printingDiscount = quantityPrinting > 100 ? printingSubtotal * 0.1 : 0;
    const printingTotal = printingSubtotal - printingDiscount;

    // Combined
    const combinedTotal = stationeryTotal + printingTotal;
    const tax = combinedTotal * 0.1;
    const delivery = 50;
    const grandTotal = combinedTotal + tax + delivery;

    // Display
    displayStationerySubtotal.textContent = '₹' + stationeryTotal;
    displayPrintingSubtotal.textContent = '₹' + printingTotal;
    displayTotal.textContent = '₹' + combinedTotal;
    displayTax.textContent = '₹' + tax;
    displayDelivery.textContent = '₹' + delivery;
    displayGrandTotal.textContent = '₹' + grandTotal;
});


