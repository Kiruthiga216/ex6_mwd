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