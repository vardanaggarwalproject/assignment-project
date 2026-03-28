// Elements
const customerNameInput = document.getElementById('customerName');
const productSelect = document.getElementById('product');
const quantityStationeryInput = document.getElementById('quantityStationery');
const unitPriceInput = document.getElementById('unitPrice');
const printingSelect = document.getElementById('printing');
const quantityPrintingInput = document.getElementById('quantityPrinting');
const urgentCheckbox = document.getElementById('urgent');
const generateInvoiceBtn = document.getElementById('generateInvoiceBtn');
const invoiceDiv = document.getElementById('invoice');

// Display elements
const orderIdSpan = document.getElementById('orderId');
const orderDateSpan = document.getElementById('orderDate');
const displayCustomerName = document.getElementById('displayCustomerName');
const stationeryTableBody = document.querySelector('#stationeryTable tbody');
const printingTableBody = document.querySelector('#printingTable tbody');
const stationeryTotalSpan = document.getElementById('stationeryTotal');
const printingTotalSpan = document.getElementById('printingTotal');
const combinedTotalSpan = document.getElementById('combinedTotal');
const taxSpan = document.getElementById('tax');
const deliverySpan = document.getElementById('delivery');
const grandTotalSpan = document.getElementById('grandTotal');

// Update unit price when product changes
productSelect.addEventListener('change', () => {
    const selectedOption = productSelect.options[productSelect.selectedIndex];
    unitPriceInput.value = selectedOption.value ? '₹' + selectedOption.value : '';
});

// Generate Invoice
generateInvoiceBtn.addEventListener('click', () => {
    const customerName = customerNameInput.value.trim();    
    // Generate Order ID and Date
    const orderId = 'ORD-' + Date.now();
    const orderDate = new Date().toLocaleDateString();
    
    // Stationery calculation
    const productText = productSelect.options[productSelect.selectedIndex].text;
    const productValue = parseFloat(productSelect.value) || 0;
    const quantityStationery = parseFloat(quantityStationeryInput.value) || 0;
    const unitPrice = productValue;
    const stationerySubtotal = quantityStationery * unitPrice;
    const stationeryDiscount = quantityStationery > 20 ? stationerySubtotal * 0.1 : 0;
    const stationeryTotal = stationerySubtotal - stationeryDiscount;
    
    // Printing calculation
    const printTypeText = printingSelect.options[printingSelect.selectedIndex].text.split('(')[0].trim();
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
    
    // Clear previous table rows
    stationeryTableBody.innerHTML = '';
    printingTableBody.innerHTML = '';
    
    // Add stationery row
    if (productValue > 0 && quantityStationery > 0) {
        const row = stationeryTableBody.insertRow();
        row.insertCell(0).textContent = productText;
        row.insertCell(1).textContent = quantityStationery;
        row.insertCell(2).textContent = '₹' + unitPrice;
        row.insertCell(3).textContent = '₹' + stationerySubtotal;
        row.insertCell(4).textContent = '₹' + stationeryDiscount;
        row.insertCell(5).textContent = '₹' + stationeryTotal;
    }
    
    // Add printing row
    if (printTypeCost > 0 && quantityPrinting > 0) {
        const row = printingTableBody.insertRow();
        row.insertCell(0).textContent = printTypeText;
        row.insertCell(1).textContent = quantityPrinting;
        row.insertCell(2).textContent = '₹' + printTypeCost;
        row.insertCell(3).textContent = '₹' + urgencyFee;
        row.insertCell(4).textContent = '₹' + printingSubtotal;
        row.insertCell(5).textContent = '₹' + printingDiscount;
        row.insertCell(6).textContent = '₹' + printingTotal;
    }
    
    // Display summary
    orderIdSpan.textContent = orderId;
    orderDateSpan.textContent = orderDate;
    displayCustomerName.textContent = customerName;
    stationeryTotalSpan.textContent = stationeryTotal;
    printingTotalSpan.textContent = printingTotal;
    combinedTotalSpan.textContent = combinedTotal;
    taxSpan.textContent = tax;
    deliverySpan.textContent = delivery;
    grandTotalSpan.textContent = grandTotal;
    });
