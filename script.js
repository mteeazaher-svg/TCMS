
// Course prices
const prices = {
    "Artificial Intelligence": 299,
    "Computer Science": 299,

    "Design": 299
    
};

// Get page elements
const course = document.getElementById("course");
const totalPrice = document.getElementById("totalPrice");

// Update price when selecting a course
course.addEventListener("change", function () {

    let selectedCourse = course.value;


    let price = prices[selectedCourse] || 0;



    totalPrice.value = price + " $";

    document.getElementById("summaryCourse").textContent =
        selectedCourse || "Not Selected";

    document.getElementById("summaryPrice").textContent =
        price + " $";

    document.getElementById("finalPrice").textContent =
        price + " $";

});

// Confirm order
document.getElementById("checkoutForm")
.addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("studentName").value;
    let email = document.getElementById("email").value;
    let phone = document.getElementById("phone").value;

    let selectedCourse = course.value;
    let price = prices[selectedCourse];

    if (!price) {
        document.getElementById("message").textContent =
            "Please select a course.";
        return;
    } 


    let order = {
        name: name,
        email: email,
        phone: phone,
        course: selectedCourse,
        price: price
    };

    // Save order in browser
    localStorage.setItem(
        "studentOrder",
        JSON.stringify(order)
    );

    // Show success message
    document.getElementById("message").textContent =
        "Your order has been confirmed successfully. Thank you!";

});
