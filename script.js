<!DOCTYPE html>
<html>
<head>
    <title>Jollibee - Main Course</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>

<header>
    <img src="picture/jollibee.png" alt="Jollibee Logo" class="logo">
    <h1>Main Course</h1>
    <nav>
        <a href="maincourse.html">Main Course</a> |
        <a href="drinks.html">Drinks</a> |
        <a href="dessert.html">Dessert</a>
    </nav>
</header>

<div class="menu">
    <img src="picture/chic.jpg" alt="Chickenjoy">
    <h3>Chickenjoy - ₱95</h3>
    <input type="number" class="qty" data-price="95" min="0">
</div>

<div class="menu">
    <img src="picture/spag.jpg" alt="Jolly Spaghetti">
    <h3>Jolly Spaghetti - ₱60</h3>
    <input type="number" class="qty" data-price="60" min="0">
</div>

<div class="menu">
    <img src="picture/steak.jpg" alt="Burger Steak">
    <h3>Burger Steak - ₱60</h3>
    <input type="number" class="qty" data-price="60" min="0">
</div>

<br>

<label>Enter Age:</label>
<input type="number" id="age" min="0">

<br><br>

<button onclick="computeTotal()">Place Order</button>

<h3>Original Total: ₱<span id="originalTotal">0.00</span></h3>
<h3>Discount (12%): ₱<span id="discount">0.00</span></h3>
<h3>Final Total: ₱<span id="finalTotal">0.00</span></h3>

<script src="script.js"></script>
</body>
</html>