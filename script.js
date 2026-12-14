
// أسعار الكورسات
const prices = {
    HTML: 20,
    CSS: 25,
    JavaScript: 40,
    "C++": 35
};

// تحديد عناصر الصفحة
const course = document.getElementById("course");
const totalPrice = document.getElementById("totalPrice");

// تغيير السعر عند اختيار الكورس
course.addEventListener("change", function () {

    let selectedCourse = course.value;

    let price = prices[selectedCourse] || 0;

    totalPrice.value = price + " $";

    document.getElementById("summaryCourse").textContent =
        selectedCourse || "لم يتم الاختيار";

    document.getElementById("summaryPrice").textContent =
        price + " $";

    document.getElementById("finalPrice").textContent =
        price + " $";

});

// تأكيد الطلب
document.getElementById("checkoutForm")
.addEventListener("submit", function(event) {
    

    event.preventDefault();

    let name = document.getElementById("studentName").value;
    let email = document.getElementById("email").value;
    let phone = document.getElementById("phone").value;

    let selectedCourse = course.value;
    let price = prices[selectedCourse];

    let order = {
        name: name,
        email: email,
        phone: phone,
        course: selectedCourse,
        price: price
    };


    // حفظ الطلب في المتصفح
    localStorage.setItem(
        "studentOrder",
        JSON.stringify(order)
    );

    // إظهار رسالة النجاح
    document.getElementById("message").textContent =
        "تم تأكيد طلبك بنجاح، شكراً لك!";

});
