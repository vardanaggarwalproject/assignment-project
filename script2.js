const printingSelect = document.getElementById('printing');
const quantityInput = document.getElementById('quantity');
const urgentCheckbox = document.getElementById('urgent');
const calculateButton = document.getElementById('calculateButton');

calculateButton.addEventListener('click', (e) => {
    const pages = quantityInput.value;
    const printTypeCost = printingSelect.value;
    const printTypeText = printingSelect.options[printingSelect.selectedIndex].text.split(' (')[0];
    const urgencyFee = urgentCheckbox.checked ? 50 : 0;
    const subtotal = pages * printTypeCost + urgencyFee;
    const discount = pages > 100 ? subtotal * 0.1 : 0;
    const total = subtotal - discount;

    document.getElementById('displayPages').innerHTML = pages;
    document.getElementById('displayPrintType').innerHTML = printTypeText;
    document.getElementById('displayUrgencyFee').innerHTML = '₹' + urgencyFee;
    document.getElementById('displaySubtotal').innerHTML = '₹' + subtotal;
    document.getElementById('displayDiscount').innerHTML = '₹' + discount;
    document.getElementById('displayTotal').innerHTML = '₹' + total;
}); 