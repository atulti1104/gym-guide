
import { useState, useRef, useEffect } from "react";
function Workout() {
  const [selectedWorkout, setSelectedWorkout] = useState(null);

  const detailsRef = useRef(null);

useEffect(() => {
  if (selectedWorkout && detailsRef.current) {
    detailsRef.current.scrollIntoView({
      behavior: "smooth",
      block: "center"
    });
  }
}, [selectedWorkout]);

  const workouts = [
    {
      id: 1,
      name: "Chest Workout",
      description: "Build a strong and powerful chest.",
      image: "https://images.unsplash.com/photo-1534368270820-9de3d8053204",
      exercises: ["Push Ups", "Bench Press", "Chest Fly", "Incline Press"]
    },
    {
      id: 2,
      name: "Back Workout",
      description: "Develop a strong and wide back.",
      image: "https://images.unsplash.com/photo-1598971639058-fab3c3109a00",
      exercises: ["Pull Ups", "Lat Pulldown", "Deadlift", "Seated Row"]
    },
    {
      id: 3,
      name: "Leg Workout",
      description: "Build stronger and bigger legs.",
      image: "https://images.unsplash.com/photo-1534258936925-c58bed479fcb",
      exercises: ["Squats", "Lunges", "Leg Press", "Calf Raises"]
    },
    {
      id: 4,
      name: "Arm Workout",
      description: "Improve your biceps and triceps.",
      image: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61",
      exercises: ["Bicep Curls", "Hammer Curls", "Tricep Dips", "Push Downs"]
    }
  ];

  return (
    <section className="workout-section" id="workouts">
      <h2>OUR WORKOUTS</h2>
      <p className="workout-subtitle">
        Choose your workout and start your fitness journey.
      </p>

      <div className="workout-container">
        {workouts.map((item) => (
          <div className="workout-card" key={item.id}>
            <img src={item.image} alt={item.name} />
            <h3>{item.name}</h3>
            <p>{item.description}</p>

            <button onClick={() => setSelectedWorkout(item)}>
              Explore More
            </button>
          </div>
        ))}
      </div>

      {selectedWorkout && (
        <div className="workout-details"ref={detailsRef}>
          <h2>{selectedWorkout.name} Exercises</h2>

          <ul>
            {selectedWorkout.exercises.map((exercise, index) => (
              <li key={index}>{exercise}</li>
            ))}
          </ul>

          <button onClick={() => setSelectedWorkout(null)}>
            Close
          </button>
        </div>
      )}
    </section>
  );
}

export default Workout;
