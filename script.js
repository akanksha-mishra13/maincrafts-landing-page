const form = document.getElementById("contactForm");

if (form) {

    form.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();

        if (name === "") {
            alert("Please enter your name.");
            return;
        }

        if (email === "") {
            alert("Please enter your email.");
            return;
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {
            alert("Please enter a valid email address.");
            return;
        }

        if (message === "") {
            alert("Please enter your message.");
            return;
        }

        const submission = {
            name: name,
            email: email,
            message: message
        };

        let submissions =
            JSON.parse(localStorage.getItem("submissions")) || [];

        submissions.push(submission);

        localStorage.setItem(
            "submissions",
            JSON.stringify(submissions)
        );

        alert("Form submitted successfully!");

        form.reset();

        window.location.href = "submissions.html";

    });

}