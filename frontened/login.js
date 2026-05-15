async function login() {

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    try {

        const response = await fetch(
            "http://localhost:5000/api/auth/login",
            {
                method: "POST",

                headers: {
                    "Content-Type": "application/json",
                },

                body: JSON.stringify({
                    email,
                    password,
                }),
            }
        );

        const data = await response.json();

        // Store token
        localStorage.setItem("token", data.token);

        alert(data.message);

        // Redirect to dashboard
        window.location.href = "dashboard.html";

    } catch (error) {

        console.log(error);
    }
}