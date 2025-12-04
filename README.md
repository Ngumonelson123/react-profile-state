# React Class-Based Component Checkpoint

This project demonstrates the use of a **class-based component** in React, implementing state management, conditional rendering, and lifecycle methods.

The application displays a personal profile with a button that toggles the display and includes a live timer that tracks how long the component has been mounted.

---

## 🚀 Features Implemented

✅ Class-based React component  
✅ State management  
✅ Boolean toggle for showing profile  
✅ React lifecycle method (`componentDidMount`)  
✅ Time counter using `setInterval`  
✅ Conditional rendering  
✅ Inline styling for UI  
✅ Cleanup using `componentWillUnmount`  

---

## 📁 Project Structure

src/
├── App.js
├── index.js
├── index.css
└── App.css

---

## 📦 Technologies Used

- React (Class Components)
- JavaScript (ES6)
- CSS (Inline and External)

---

## ⚙️ How to Run the Project

### 1️⃣ Install dependencies
```bash
npm install
🧠 Concepts Practiced
✅ State

The app uses state to store:

Personal information

Toggle status

Live timer value

✅ Lifecycle Method

componentDidMount() starts a timer when the component loads.

✅ setInterval

The app updates a timer every second showing how long the component has been mounted.

✅ Conditional Rendering

The profile appears only when the shows state is true.
📝 Example State Structure
state = {
  Person: {
    fullName: "Example Name",
    bio: "Example bio",
    imgSrc: "Image URL",
    profession: "Example profession"
  },
  shows: false,
  timeInterval: 0
};

📌 User Interaction

Click Show Profile → Displays the profile

Click Hide Profile → Hides the profile

Timer keeps running from initial mount

👨‍💻 Author

Nelson Ngumo

📄 License

This project is open-source and free for educational use.