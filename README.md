# 📌 Project Timeline Component – React JS

A simple and clean **Project Timeline UI component** built using **React JS + CSS**. Each event includes a title, date, and expandable description. This component is ideal for project progress tracking and workflow timelines.

---

## ⭐ Features

* 📅 Displays list of project timeline events
* 🔽 Expand/Collapse descriptions
* 🎨 Clean UI using custom CSS
* 🧩 Component-based structure
* 📱 Responsive layout

---

## 📁 Folder Structure

```
project/
│── src/
│    ├── Timeline.jsx
│    ├── Timeline.css
│    └── App.js
│
└── README.md
```

---

## 🚀 Installation & Usage

### 1️⃣ Create React App

```
npx create-react-app timeline-project
cd timeline-project
```

### 2️⃣ Add Component Files

Place **Timeline.jsx** and **Timeline.css** inside the `src/` folder.

### 3️⃣ Import Component in App.js

```javascript
import Timeline from "./Timeline";

function App() {
  return <Timeline />;
}

export default App;
```

### 4️⃣ Run Project

```
npm start
```

---

## 🧠 How the Component Works

* An array of event objects contains id, title, date, and description.
* `openId` state tracks which description is currently open.
* Clicking **Details/Hide** toggles the event using `toggleEvent()`.

---

## 📝 Code Files

### ✔ Timeline.jsx

* Contains event list
* Manages toggle logic
* Renders UI structure

### ✔ Timeline.css

* Handles layout, spacing, colors, and responsive design

---

## 📸 Screenshots

### 🔹 Default Timeline View

![Default Timeline View](./Screenshot%20(1016).png)

### 🔹 Expanded View – Project Kickoff

![Expanded View – Project Kickoff](./Screenshot%20(1017).png)

### 🔹 Expanded View – Design Review

![Expanded View – Design Review](./Screenshot%20(1018).png)

### 🔹 Expanded View – Development Started

![Expanded View – Development Started](./Screenshot%20(1019).png)

---

## ✅ Final Output Summary

This timeline component delivers a clean, interactive way to showcase project progress. It is simple to integrate and can be extended with animations, icons, or Tailwind CSS.

If you want enhancements like:

* ✨ Animation effects
* 🌙 Dark mode
* 🎯 Vertical/dotted timeline
* 🧩 Tailwind version