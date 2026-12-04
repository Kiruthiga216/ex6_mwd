# Ex06 BMI Calculator
## Date:04.12.2026

## AIM
To create a BMI calculator using React Router 

## ALGORITHM
### STEP 1 State Initialization
Manage the current page (Home or Calculator) using React Router.

### STEP 2 User Input
Accept weight and height inputs from the user.

### STEP 3 BMI Calculation
Calculate the BMI based on user input.

### STEP 4 Categorization
Classify the BMI result into categories (Underweight, Normal weight, Overweight, Obesity).

### STEP 5 Navigation
Navigate between pages using React Router.

## PROGRAM

main.jsx

```
import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import './App.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
);
```
App.jsx

```
import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import Home from './Home';
import BMICalculator from './BMICalculator';

function App() {
  return (
    <div>
      <nav>
        <h2>BMI Calculator</h2>
        <Link to="/">Home</Link>
        <Link to="/calculator">Calculator</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/calculator" element={<BMICalculator />} />
      </Routes>
    </div>
  );
}

export default App;
```

App.css

```
body {
  margin: 0;
  font-family: Arial, sans-serif;
  background-color: #eaf2f8;
}

nav {
  background-color: #1a5276;
  color: white;
  padding: 15px;
  display: flex;
  align-items: center;
  justify-content: space-around;
}

nav a {
  color: white;
  text-decoration: none;
  font-size: 18px;
}

.container {
  width: 350px;
  margin: 60px auto;
  padding: 30px;
  background-color: white;
  text-align: center;
  border-radius: 10px;
  box-shadow: 0 4px 10px gray;
}

input {
  width: 90%;
  padding: 10px;
  margin: 10px 0 20px;
  border: 1px solid gray;
  border-radius: 5px;
}

label {
  display: block;
  text-align: left;
}

button {
  background-color: #1a5276;
  color: white;
  padding: 12px 20px;
  border: none;
  border-radius: 5px;
  cursor: pointer;
}

button:hover {
  background-color: #2874a6;
}

.result {
  margin-top: 20px;
  color: #1a5276;
}
```
Home.jsx

```
import React from 'react';
import { Link } from 'react-router-dom';

function Home() {
  return (
    <div className="container">
      <h1>Welcome to BMI Calculator</h1>

      <p>
        Calculate your Body Mass Index (BMI)
        using your height and weight.
      </p>

      <Link to="/calculator">
        <button>Start Calculator</button>
      </Link>
    </div>
  );
}

export default Home;

```
BMICalculator.jsx

```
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
```


## OUTPUT

![alt text](photo2.png)


## RESULT
The program for creating BMI Calculator using React Router is executed successfully.
