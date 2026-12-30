
import { useState } from "react";

function AdminLogin({ onLogin }) {

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = async (e) => {
        e.preventDefault();

        try {

            const response = await fetch(
               `${import.meta.env.VITE_API_URL}/api/admin/login`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        username,
                        password
                    })
                }
            );

            const data = await response.json();

            if (response.ok) {
    localStorage.setItem("adminToken", data.token);
    alert("Admin Login Successful!");
    onLogin();
} else {

                alert(data.message);

            }

        } catch (error) {

            console.log(error);
            alert("Unable to connect to server!");

        }
    };

    return (

        <section id="admin-login">

            <div className="login-box">

                <h2>Admin Login</h2>

                <form onSubmit={handleLogin}>

                    <input
                        type="text"
                        placeholder="Admin Username"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        required
                    />

                    <input
                        type="password"
                        placeholder="Admin Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />

                    <button type="submit">
                        Login
                    </button>

                </form>

            </div>

        </section>

    );
}

export default AdminLogin;
