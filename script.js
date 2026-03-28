const productSelect = document.getElementById('product');
        const quantityInput = document.getElementById('quantity');
        const unitPriceInput = document.getElementById('unitPrice');
        const calculateBtn = document.getElementById('calculateBtn');
        const displayProduct = document.getElementById('displayProduct');
        const displayQuantity = document.getElementById('displayQuantity');
        const displayUnitPrice = document.getElementById('displayUnitPrice');
        const displaySubtotal = document.getElementById('displaySubtotal');
        const displayDiscount = document.getElementById('displayDiscount');
        const displayTotal = document.getElementById('displayTotal');
        productSelect.addEventListener('change', () => {
            const selectedOption = productSelect.options[productSelect.selectedIndex];
            unitPriceInput.value = selectedOption.value ? '₹' + selectedOption.value : '';
        });
        calculateButton.addEventListener('click', () => {
            const product = productSelect.options[productSelect.selectedIndex].text;
            const quantity = quantityInput.value;
            const unitPrice = productSelect.value;
            const subtotal = quantity * unitPrice;
            const discount = quantity > 20 ? subtotal * 0.1 : 0;
            const total = subtotal - discount;
            displayProduct.textContent = product;
            displayQuantity.textContent = quantity;
            displayUnitPrice.textContent = '₹' + unitPrice;
            displaySubtotal.textContent = '₹' + subtotal;
            displayDiscount.textContent = '₹' + discount;
            displayTotal.textContent = '₹' + total;
        });