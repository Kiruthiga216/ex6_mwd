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