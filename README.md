# Macro Tracker

A simple and intuitive macro tracking application built with React.js that helps users calculate their daily nutrition needs based on their personal information and fitness goals.

## Features

- **Personal Information Input**: Gender, height, weight, age
- **Activity Level Selection**: From sedentary to very active
- **Goal Setting**: Lose weight, maintain weight, or gain weight
- **Macro Calculations**: Automatic calculation of daily calories, protein, fat, and carbs
- **Meal Recommendations**: Suggests optimal number of meals per day
- **Clean UI**: Orange and black color theme with responsive design

## How It Works

1. Enter your personal information (gender, height, weight, age)
2. Select your activity level
3. Choose your fitness goal
4. Click "Calculate My Macros" to get your personalized nutrition plan

## Calculations

The app uses the Mifflin-St Jeor Equation to calculate your Basal Metabolic Rate (BMR) and adjusts it based on your activity level to determine your Total Daily Energy Expenditure (TDEE). It then adjusts your calorie target based on your goal:

- **Lose Weight**: TDEE - 500 calories (1lb/week loss)
- **Maintain Weight**: TDEE (no change)
- **Gain Weight**: TDEE + 500 calories (1lb/week gain)

### Macro Distribution
- **Protein**: 1.6g per kg of body weight
- **Fat**: 25% of total calories
- **Carbs**: Remaining calories after protein and fat

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm start
   ```

3. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## Future Enhancements

This is a foundation for a larger fitness app. Future features could include:
- Food logging and tracking
- Meal planning
- Progress tracking
- Social features
- Integration with fitness trackers
- Recipe suggestions based on macro goals