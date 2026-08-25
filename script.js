// Function jo Add to Cart button dabane par chalega
function addToCart() {
    alert("Product added successfully!");
}

// Function jo Contact form submit hone par chalega
function submitForm(event) {
    event.preventDefault(); // Page refresh hone se rokne ke liye
    let userName = document.getElementById("name").value;
    alert("Thank you " + userName + "! Your message has been sent.");
}