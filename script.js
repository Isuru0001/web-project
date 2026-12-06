


const loginBtn = document.querySelector(".contain1 button");

loginBtn.addEventListener("click", function () {

    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value;

    if (email === "" || password === "") {

        alert("Please fill all login fields!");

    }

    else if (
        email === "isuru1234@gmail.com" &&
        password === "1234"
    ) {

        alert("Login Successful! Welcome to IMATHS.");

    }

    else {

        alert("Invalid Email or Password!");

    }

});




const registerBtn = document.querySelector(".contain2 button");

registerBtn.addEventListener("click", function () {

    let name = document.getElementById("name").value.trim();

    let grade = document.getElementById("grade").value;

    let email = document.getElementById("email-add").value.trim();

    let password = document.getElementById("password-add").value;

    if (
        name === "" ||
        email === "" ||
        password === ""
    ) {

        alert("Please fill all registration fields!");

    }

    else {

        alert(
            "Registration Successful!\n\n" +
            "Welcome to IMATHS, " + name + "!\n" +
            "Grade: " + grade
        );

        document.getElementById("name").value = "";
        document.getElementById("email-add").value = "";
        document.getElementById("password-add").value = "";

    }

});



const paymentBtn = document.getElementById("pay-btn");

paymentBtn.addEventListener("click", function () {

    let student = document.getElementById("pay-student").value.trim();

    let course = document.getElementById("pay-course").value;

    let month = document.getElementById("pay-month").value.trim();

    let amount = document.getElementById("pay-amount").value.trim();

    if (
        student === "" ||
        month === "" ||
        amount === ""
    ) {

        alert("Please fill all payment details!");

    }

    else {

        alert(
            "Payment Successful!\n\n" +
            "Student Name: " + student + "\n" +
            "Course: " + course + "\n" +
            "Month: " + month + "\n" +
            "Amount: " + amount + "\n\n" +
            "Thank you for your payment!"
        );

        document.getElementById("pay-student").value = "";
        document.getElementById("pay-month").value = "";
        document.getElementById("pay-amount").value = "";

    }

});
