
import "./App.css";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Workout from "./components/Workout";
import Diet from "./components/Diet";
import BMI from "./components/BMI";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import BackToTop from "./components/BackToTop";
import Registration from "./components/Registration";
import AdminLogin from "./components/AdminLogin";
import AdminDashboard from "./components/AdminDashboard";
import PersonalizedWorkout from "./components/PersonalizedWorkout";

import { useState } from "react";

function App() {

    const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(
        !!localStorage.getItem("adminToken")
    );

    // Personalized Workout State
    const [workoutDetails, setWorkoutDetails] = useState({
        fitnessGoal: "",
        experience: ""
    });

    // Admin Logout Function
    const handleLogout = () => {
        localStorage.removeItem("adminToken");
        setIsAdminLoggedIn(false);
    };

    return (
        <>
            <Navbar />

            <Hero />
            <Workout />
            <Diet />
            <BMI />
            <Contact />

            {/* Registration Form */}
            <Registration
                onRegistrationSuccess={(goal, experience) => {
                    setWorkoutDetails({
                        fitnessGoal: goal,
                        experience: experience
                    });
                }}
            />

            {/* Personalized Workout */}
            {workoutDetails.fitnessGoal && (
                <PersonalizedWorkout
                    fitnessGoal={workoutDetails.fitnessGoal}
                    experience={workoutDetails.experience}
                />
            )}

            {/* Admin Login */}
            <AdminLogin
                onLogin={() => setIsAdminLoggedIn(true)}
            />

            {/* Admin Dashboard */}
            {isAdminLoggedIn && (
                <AdminDashboard onLogout={handleLogout} />
            )}

            <Footer />
            <BackToTop />
        </>
    );
}

export default App;
