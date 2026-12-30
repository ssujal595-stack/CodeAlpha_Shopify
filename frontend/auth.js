
const registerForm = document.getElementById("registerForm");

registerForm.addEventListener("submit", async function(event) {

    // Prevent page refresh
    event.preventDefault();

    // Get form values
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    const message = document.getElementById("message");
    const registerButton = document.getElementById("registerButton");

    // Check whether passwords match
    if (password !== confirmPassword) {
        message.textContent = "Passwords do not match!";
        message.style.color = "red";
        return;
    }

    // Check password length
    if (password.length < 6) {
        message.textContent = "Password must contain at least 6 characters.";
        message.style.color = "red";
        return;
    }

    try {

        registerButton.disabled = true;
        registerButton.textContent = "Creating Account...";

        // Send data to backend
        const response = await fetch("/api/auth/register", {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                name: name,
                email: email,
                password: password
            })
        });

        const data = await response.json();

        if (response.ok) {
            message.textContent = "Registration successful! Your account has been created.";
            message.style.color = "green";

            registerForm.reset();

        } else {
            message.textContent = data.message || "Registration failed.";
            message.style.color = "red";
        }

    } catch (error) {

        console.log(error);

        message.textContent = "Unable to connect to the server.";
        message.style.color = "red";

    } finally {

        registerButton.disabled = false;
        registerButton.textContent = "Create Account";

    }

});

// USER LOGIN

const loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", async function(event) {

        // Prevent page refresh
        event.preventDefault();

        // Get login details
        const email = document.getElementById("loginEmail").value.trim();
        const password = document.getElementById("loginPassword").value;

        const message = document.getElementById("loginMessage");
        const loginButton = document.getElementById("loginButton");

        try {

            loginButton.disabled = true;
            loginButton.textContent = "Logging in...";

            // Send login request to backend
            const response = await fetch("/api/auth/login", {

                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    email: email,
                    password: password
                })

            });

            const data = await response.json();

            if (response.ok) {

                // Save login token
                localStorage.setItem("token", data.token);

                // Save user details
                localStorage.setItem("user", JSON.stringify(data.user));

                message.textContent = "Login successful!";
                message.style.color = "green";

                // Redirect to homepage
                setTimeout(function() {
                    window.location.href = "index.html";
                }, 1000);

            } else {

                message.textContent = data.message || "Invalid login details.";
                message.style.color = "red";

            }

        } catch (error) {

            console.log(error);

            message.textContent = "Unable to connect to the server.";
            message.style.color = "red";

        } finally {

            loginButton.disabled = false;
            loginButton.textContent = "Login";

        }

    });

}
