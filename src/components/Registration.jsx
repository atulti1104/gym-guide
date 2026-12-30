
import { useState } from "react";

function Registration({ onRegistrationSuccess }) {

    const [formData, setFormData] = useState({
        full_name: "",
        email: "",
        phone: "",
        age: "",
        gender: "",
        height: "",
        weight: "",
        fitness_goal: "",
        experience: "",
        duration: ""
    });

    const API_URL = import.meta.env.VITE_API_URL;
    console.log("API_URL:", API_URL);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            // Step 1: Register User
            const response = await fetch(
                `${API_URL}/api/register`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(formData)
                }
            );

            const data = await response.json();

            if (!response.ok) {
                alert(data.message);
                return;
            }

            // Step 2: Create Fitness Plan
            const planResponse = await fetch(
                `${API_URL}/api/fitness-plan`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        user_id: data.userId,
                        duration: formData.duration
                    })
                }
            );

            const planData = await planResponse.json();

            if (!planResponse.ok) {
                alert(
                    "Registration successful, but plan saving failed: " +
                    planData.message
                );
                return;
            }

            // Step 3: Success
            alert("Registration and Fitness Plan Successful!");

            onRegistrationSuccess(
                formData.fitness_goal,
                formData.experience
            );

            setFormData({
                full_name: "",
                email: "",
                phone: "",
                age: "",
                gender: "",
                height: "",
                weight: "",
                fitness_goal: "",
                experience: "",
                duration: ""
            });

        } catch (error) {
            console.log("Error:", error);
            alert("Something went wrong!");
        }
    };

    return (
        <section id="registration">
            <h2>Join Gym Guide</h2>

            <form onSubmit={handleSubmit}>

                <input
                    type="text"
                    name="full_name"
                    placeholder="Full Name"
                    value={formData.full_name}
                    onChange={handleChange}
                    required
                />

                <input
                    type="email"
                    name="email"
                    placeholder="Email Address"
                    value={formData.email}
                    onChange={handleChange}
                    required
                />

                <input
                    type="tel"
                    name="phone"
                    placeholder="Phone Number"
                    value={formData.phone}
                    onChange={handleChange}
                    pattern="[0-9]{10}"
                    maxLength="10"
                    required
                />

                <input
                    type="number"
                    name="age"
                    placeholder="Age"
                    value={formData.age}
                    onChange={handleChange}
                    min="18"
                    max="100"
                    required
                />

                <select
                    name="gender"
                    value={formData.gender}
                    onChange={handleChange}
                    required
                >
                    <option value="">Select Gender</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                </select>

                <input
                    type="number"
                    name="height"
                    placeholder="Height (cm)"
                    value={formData.height}
                    onChange={handleChange}
                    min="1"
                    required
                />

                <input
                    type="number"
                    name="weight"
                    placeholder="Weight (kg)"
                    value={formData.weight}
                    onChange={handleChange}
                    min="1"
                    required
                />

                <select
                    name="fitness_goal"
                    value={formData.fitness_goal}
                    onChange={handleChange}
                    required
                >
                    <option value="">Select Fitness Goal</option>
                    <option value="Weight Loss">Weight Loss</option>
                    <option value="Weight Gain">Weight Gain</option>
                    <option value="Muscle Building">Muscle Building</option>
                </select>

                <select
                    name="experience"
                    value={formData.experience}
                    onChange={handleChange}
                    required
                >
                    <option value="">Select Experience</option>
                    <option value="Beginner">Beginner</option>
                    <option value="Intermediate">Intermediate</option>
                    <option value="Advanced">Advanced</option>
                </select>

                <div className="form-group">
                    <label>Choose Fitness Plan</label>

                    <select
                        name="duration"
                        value={formData.duration}
                        onChange={handleChange}
                        required
                    >
                        <option value="">Select Plan Duration</option>
                        <option value="1 Month">1 Month</option>
                        <option value="3 Months">3 Months</option>
                    </select>
                </div>

                <button type="submit">
                    Register Now
                </button>

            </form>
        </section>
    );
}

export default Registration;
