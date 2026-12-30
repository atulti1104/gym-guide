
import { useState } from "react";

function Contact() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");
    const [success, setSuccess] = useState("");
    const [loading, setLoading] = useState(false);

    async function handleSubmit(e) {
        e.preventDefault();

        if (!name.trim() || !email.trim() || !message.trim()) {
            alert("Please fill all fields");
            return;
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {
            alert("Please enter a valid email address");
            return;
        }

        try {
            setLoading(true);
            setSuccess("");

            const response = await fetch(
                `${import.meta.env.VITE_API_URL}/api/contact`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        name,
                        email,
                        message
                    })
                }
            );

            const data = await response.json();

            if (!response.ok) {
                alert(data.message);
                return;
            }

            setSuccess("Thank you " + name + "! Your message has been received.");

            setName("");
            setEmail("");
            setMessage("");

        } catch (error) {
            console.log("Contact Error:", error);
            alert("Unable to connect to server!");
        } finally {
            setLoading(false);
        }
    }

    return (
        <section className="contact-section" id="contact">
            <h2>CONTACT US</h2>
            <p>Have questions? Get in touch with us.</p>

            <form className="contact-form" onSubmit={handleSubmit}>
                <input
                    type="text"
                    placeholder="Your Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                />

                <input
                    type="email"
                    placeholder="Your Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />

                <textarea
                    placeholder="Your Message"
                    rows="5"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    required
                />

                <button type="submit" disabled={loading}>
                    {loading ? "Sending..." : "Send Message"}
                </button>
            </form>

            {success && (
                <p className="success-message">{success}</p>
            )}
        </section>
    );
}

export default Contact;
