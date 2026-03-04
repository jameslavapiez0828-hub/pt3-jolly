function computeTotal() {

    let total = 0;

    // Select all inputs with class "qty"
    let quantities = document.querySelectorAll(".qty");

    quantities.forEach(function(input) {
        let price = parseFloat(input.getAttribute("data-price"));
        let qty = parseInt(input.value) || 0;

        total += price * qty;
    });

    let age = parseInt(document.getElementById("age").value) || 0;
    let discount = 0;

    // Apply 12% Senior Citizen Discount
    if (age >= 60) {
        discount = total * 0.12;
    }

    let finalTotal = total - discount;

    // Display results
    document.getElementById("originalTotal").innerHTML = total.toFixed(2);
    document.getElementById("discount").innerHTML = discount.toFixed(2);
    document.getElementById("finalTotal").innerHTML = finalTotal.toFixed(2);
}