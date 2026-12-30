
import { useState } from "react";

function BMI() {
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [bmi, setBmi] = useState(null);
  const [category, setCategory] = useState("");

  function calculateBMI() {
    const w = Number(weight);
    const h = Number(height);

    if (!weight || !height || w <= 0 || h <= 0) {
      alert("Please enter valid weight and height");
      return;
    }

    const heightInMeter = h / 100;
    const result = w / (heightInMeter * heightInMeter);

    setBmi(result.toFixed(2));

    if (result < 18.5) {
      setCategory("Underweight");
    } else if (result < 25) {
      setCategory("Normal Weight");
    } else if (result < 30) {
      setCategory("Overweight");
    } else {
      setCategory("Obese");
    }
  }

  function resetBMI() {
    setWeight("");
    setHeight("");
    setBmi(null);
    setCategory("");
  }

  return (
    <section className="bmi-section" id="bmi">
      <h2>BMI CALCULATOR</h2>
      <p>Calculate your Body Mass Index</p>

      <div className="bmi-box">
        <input
          type="number"
          placeholder="Enter Weight (kg)"
          value={weight}
          onChange={(e) => setWeight(e.target.value)}
        />

        <input
          type="number"
          placeholder="Enter Height (cm)"
          value={height}
          onChange={(e) => setHeight(e.target.value)}
        />

        <button onClick={calculateBMI}>
          Calculate BMI
        </button>

        <button onClick={resetBMI} className="reset-btn">
          Reset
        </button>

        {bmi !== null && (
          <div className="bmi-result">
            <h3>Your BMI: {bmi}</h3>
            <p>Category: {category}</p>
          </div>
        )}
      </div>
    </section>
  );
}

export default BMI;
