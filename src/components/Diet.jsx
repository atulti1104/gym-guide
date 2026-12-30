
import { useState, useRef, useEffect } from "react";

function Diet() {
  const [selectedDiet, setSelectedDiet] = useState(null);
const detailsRef = useRef(null);

useEffect(() => {
  if (selectedDiet && detailsRef.current) {
    detailsRef.current.scrollIntoView({
      behavior: "smooth",
      block: "center"
    });
  }
}, [selectedDiet]);
  const diets = [
    {
      id: 1,
      name: "Weight Gain Diet",
      description: "High calorie foods to help you gain healthy weight.",
      foods: ["Milk", "Banana", "Peanut Butter", "Eggs", "Rice"]
    },
    {
      id: 2,
      name: "Weight Loss Diet",
      description: "Balanced meals to support healthy weight loss.",
      foods: ["Oats", "Fruits", "Vegetables", "Dal", "Salad"]
    },
    {
      id: 3,
      name: "Muscle Building Diet",
      description: "Protein-rich foods to support muscle growth.",
      foods: ["Paneer", "Eggs", "Chicken", "Milk", "Nuts"]
    }
  ];

  return (
    <section className="diet-section" id="diet">
      <h2>HEALTHY DIET PLANS</h2>

      <p className="diet-subtitle">
        Eat healthy, stay strong and achieve your fitness goals.
      </p>

      <div className="diet-container">
        {diets.map((item) => (
          <div className="diet-card" key={item.id}>
            <h3>{item.name}</h3>
            <p>{item.description}</p>

            <button onClick={() => setSelectedDiet(item)}>
              View Diet Plan
            </button>
          </div>
        ))}
      </div>

      {selectedDiet && (
        <div className="diet-details" ref={detailsRef}>
          <h2>{selectedDiet.name}</h2>

          <h3>Recommended Foods</h3>

          <ul>
            {selectedDiet.foods.map((food, index) => (
              <li key={index}>{food}</li>
            ))}
          </ul>

          <button onClick={() => setSelectedDiet(null)}>
            Close
          </button>
        </div>
      )}
    </section>
  );
}

export default Diet;
