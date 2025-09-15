import React, { useState } from 'react';
import './App.css';

function App() {
  const [userData, setUserData] = useState({
    gender: '',
    height: '',
    weight: '',
    age: '',
    activityLevel: '',
    goal: ''
  });

  const [macros, setMacros] = useState(null);

  const activityLevels = [
    { value: 'sedentary', label: 'Sedentary (little to no exercise)' },
    { value: 'light', label: 'Light exercise (1-3 days/week)' },
    { value: 'moderate', label: 'Moderate exercise (3-5 days/week)' },
    { value: 'active', label: 'Active (6-7 days/week)' },
    { value: 'very_active', label: 'Very active (twice per day)' }
  ];

  const goals = [
    { value: 'lose', label: 'Lose Weight' },
    { value: 'maintain', label: 'Maintain Weight' },
    { value: 'gain', label: 'Gain Weight' }
  ];

  const calculateMacros = () => {
    const { gender, height, weight, age, activityLevel, goal } = userData;
    
    if (!gender || !height || !weight || !age || !activityLevel || !goal) {
      alert('Please fill in all fields');
      return;
    }

    // Calculate BMR using Mifflin-St Jeor Equation
    let bmr;
    if (gender === 'male') {
      bmr = 10 * weight + 6.25 * height - 5 * age + 5;
    } else {
      bmr = 10 * weight + 6.25 * height - 5 * age - 161;
    }

    // Activity multipliers
    const activityMultipliers = {
      sedentary: 1.2,
      light: 1.375,
      moderate: 1.55,
      active: 1.725,
      very_active: 1.9
    };

    // Calculate TDEE (Total Daily Energy Expenditure)
    const tdee = bmr * activityMultipliers[activityLevel];

    // Adjust calories based on goal
    let targetCalories;
    switch (goal) {
      case 'lose':
        targetCalories = tdee - 500; // 500 calorie deficit for 1lb/week loss
        break;
      case 'maintain':
        targetCalories = tdee;
        break;
      case 'gain':
        targetCalories = tdee + 500; // 500 calorie surplus for 1lb/week gain
        break;
      default:
        targetCalories = tdee;
    }

    // Calculate macros
    const protein = Math.round(weight * 1.6); // 1.6g per kg body weight
    const proteinCalories = protein * 4;
    const fatCalories = targetCalories * 0.25; // 25% of calories from fat
    const fat = Math.round(fatCalories / 9);
    const carbCalories = targetCalories - proteinCalories - fatCalories;
    const carbs = Math.round(carbCalories / 4);

    // Calculate recommended meals based on calories
    let recommendedMeals;
    if (targetCalories <= 1800) {
      recommendedMeals = 3;
    } else if (targetCalories <= 2500) {
      recommendedMeals = 4;
    } else {
      recommendedMeals = 5;
    }

    setMacros({
      calories: Math.round(targetCalories),
      protein,
      fat,
      carbs,
      meals: recommendedMeals,
      bmr: Math.round(bmr),
      tdee: Math.round(tdee)
    });
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setUserData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>Macro Tracker</h1>
        <p>Calculate your daily nutrition needs</p>
      </header>

      <main className="App-main">
        <div className="input-section">
          <h2>Your Information</h2>
          <div className="form-grid">
            <div className="form-group">
              <label>Gender</label>
              <select name="gender" value={userData.gender} onChange={handleInputChange}>
                <option value="">Select Gender</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
              </select>
            </div>

            <div className="form-group">
              <label>Height (cm)</label>
              <input
                type="number"
                name="height"
                value={userData.height}
                onChange={handleInputChange}
                placeholder="e.g., 175"
              />
            </div>

            <div className="form-group">
              <label>Weight (kg)</label>
              <input
                type="number"
                name="weight"
                value={userData.weight}
                onChange={handleInputChange}
                placeholder="e.g., 70"
              />
            </div>

            <div className="form-group">
              <label>Age (years)</label>
              <input
                type="number"
                name="age"
                value={userData.age}
                onChange={handleInputChange}
                placeholder="e.g., 25"
              />
            </div>

            <div className="form-group full-width">
              <label>Activity Level</label>
              <select name="activityLevel" value={userData.activityLevel} onChange={handleInputChange}>
                <option value="">Select Activity Level</option>
                {activityLevels.map(level => (
                  <option key={level.value} value={level.value}>
                    {level.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group full-width">
              <label>Goal</label>
              <select name="goal" value={userData.goal} onChange={handleInputChange}>
                <option value="">Select Goal</option>
                {goals.map(goal => (
                  <option key={goal.value} value={goal.value}>
                    {goal.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <button className="calculate-btn" onClick={calculateMacros}>
            Calculate My Macros
          </button>
        </div>

        {macros && (
          <div className="results-section">
            <h2>Your Daily Nutrition Plan</h2>
            <div className="macros-grid">
              <div className="macro-card calories">
                <h3>Calories</h3>
                <div className="macro-value">{macros.calories}</div>
                <div className="macro-unit">kcal/day</div>
              </div>
              <div className="macro-card protein">
                <h3>Protein</h3>
                <div className="macro-value">{macros.protein}</div>
                <div className="macro-unit">g/day</div>
              </div>
              <div className="macro-card fat">
                <h3>Fat</h3>
                <div className="macro-value">{macros.fat}</div>
                <div className="macro-unit">g/day</div>
              </div>
              <div className="macro-card carbs">
                <h3>Carbs</h3>
                <div className="macro-value">{macros.carbs}</div>
                <div className="macro-unit">g/day</div>
              </div>
            </div>

            <div className="additional-info">
              <div className="info-card">
                <h3>Recommended Meals</h3>
                <p>{macros.meals} meals per day</p>
              </div>
              <div className="info-card">
                <h3>BMR</h3>
                <p>{macros.bmr} kcal/day</p>
                <small>Basal Metabolic Rate</small>
              </div>
              <div className="info-card">
                <h3>TDEE</h3>
                <p>{macros.tdee} kcal/day</p>
                <small>Total Daily Energy Expenditure</small>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;