import React, { useState } from 'react';

function Calculator() {
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');
  const [bmi, setBmi] = useState(null);
  const [category, setCategory] = useState('');

  const calculateBMI = () => {
    const w = parseFloat(weight);
    const h = parseFloat(height);

    if (w <= 0 || h <= 0 || !Number.isFinite(w) ||
        !Number.isFinite(h)) {
      alert('Please enter valid height and weight');
      return;
    }

    const heightInMeter = h / 100;
    const result = w / (heightInMeter * heightInMeter);

    setBmi(result.toFixed(2));

    if (result < 18.5) {
      setCategory('Underweight');
    } 
    else if (result < 25) {
      setCategory('Normal Weight');
    } 
    else if (result < 30) {
      setCategory('Overweight');
    } 
    else {
      setCategory('Obesity');
    }
  };

  return (
    <div className="container">
      <h1>BMI Calculator</h1>

      <label>Weight (kg):</label>
      <input
        type="number"
        placeholder="Enter weight"
        value={weight}
        onChange={(e) => setWeight(e.target.value)}
      />

      <label>Height (cm):</label>
      <input
        type="number"
        placeholder="Enter height"
        value={height}
        onChange={(e) => setHeight(e.target.value)}
      />

      <button onClick={calculateBMI}>
        Calculate BMI
      </button>

      {bmi !== null && (
        <div className="result">
          <h2>Your BMI: {bmi}</h2>
          <h3>Category: {category}</h3>
        </div>
      )}
    </div>
  );
}

export default Calculator;