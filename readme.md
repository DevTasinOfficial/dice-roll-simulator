# 🎲 Dice Roll Simulator

This project is a beginner-friendly JavaScript application that simulates rolling a dice.  
Click the button and get a random number between **1 and 6** displayed instantly.

---

## 🚀 Features
- Generates random numbers between 1 and 6
- Simple and interactive UI
- Beginner-friendly JavaScript code

---

## 📂 Project Structure
- **index.html** → Basic structure with button and result display
- **script.js** → JavaScript logic for dice roll
- **style.css** → (Optional) Add styling for better visuals

---

## 🛠️ How It Works
1. The button triggers a function on click.
2. A random number is generated using:
   ```js
   Math.floor(Math.random() * (max - min + 1)) + min;
