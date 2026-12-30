
import { useEffect, useState } from "react";

function PersonalizedWorkout({ fitnessGoal, experience }) {

    const [workouts, setWorkouts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {

        if (!fitnessGoal || !experience) {
            setWorkouts([]);
            setLoading(false);
            return;
        }

        const fetchWorkouts = async () => {
            try {
                const response = await fetch(
                    `${import.meta.env.VITE_API_URL}/api/workout/${encodeURIComponent(fitnessGoal)}/${encodeURIComponent(experience)}`
                );

                const data = await response.json();

                if (response.ok) {
                    setWorkouts(data.workouts);
                } else {
                    setWorkouts([]);
                }

            } catch (error) {
                console.log("Workout Error:", error);
                setWorkouts([]);
            } finally {
                setLoading(false);
            }
        };

        fetchWorkouts();

    }, [fitnessGoal, experience]);

    return (
        <section id="personalized-workout">

            <h2>Your Personalized Workout Plan</h2>

            {loading ? (
                <p>Loading workout plan...</p>
            ) : workouts.length === 0 ? (
                <p>No workout plan available for this goal and experience.</p>
            ) : (
                <div className="workout-container">

                    {workouts.map((workout) => (
                        <div className="workout-card" key={workout.id}>

                            <h3>{workout.day_name}</h3>

                            <h4>{workout.workout_title}</h4>

                            <p>{workout.exercises}</p>

                        </div>
                    ))}

                </div>
            )}

        </section>
    );
}

export default PersonalizedWorkout;
