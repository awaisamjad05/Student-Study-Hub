# 🧠✨ AG-Tech Study Hub — Premium Learning Dashboard

AG-Tech Study Hub is a premium, modern, and highly responsive web application designed for students to accelerate their learning. It allows users to enter any topic and instantly generates comprehensive study notes, interactive MCQ quizzes, and short answer evaluation sheets.

---

## 🔗 Live Demo

Experience the premium learning dashboard live in your browser:
🚀 **[Launch AG-Tech Study Hub](https://awaisamjad05.github.io/Student-Study-Hub/)**

---

## 🌟 Key Features

* **Intelligent Subject Generation:**
  * **Pre-compiled Masterclass Library:** High-fidelity, detailed study notes, quizzes, and questions for popular subjects like *Photosynthesis, Python Programming, French Revolution, Quantum Mechanics, Microeconomics, and Plate Tectonics*.
  * **Dynamic AI Simulation Engine:** Enter any custom academic topic, and the engine dynamically drafts a readable study syllabus, formulates related multiple-choice questions, and generates short answer evaluation pairs on the fly.
* **AI Simulation Loader:** Visual step-by-step progress tracking (*Syllabus Indexing ➔ Study Notes Drafting ➔ MCQ Formulation ➔ Short Q&A Structuring*) with glowing status animation states.
* **Interactive MCQ Practice Quizzes:**
  * Card-based slide interface with active states, real-time question indicators, and progress bars.
  * Instant visual grading (**emerald green** for correct answers, **rose red** for incorrect selections) with detailed explanations.
  * Radial progress score card with customizable motivational messages based on performance.
* **Constructed Response Practice (Short Q&As):**
  * Interactive text boxes for students to draft their responses.
  * *'Compare Answer'* slide-open reveal displaying official reference answers and keyword parameters.
  * Self-grading interactive 5-star evaluation system.
* **Persistent Library (LocalStorage):** Saved topics are stored securely in the browser, allowing users to retrieve study notes and quizzes across tabs and page refreshes, paired with dynamic sidebar statistics.
* **Premium Custom Theme Toggle:** Instantly switch between an elegant Indigo-Purple Dark mode (default) and a clean, high-contrast Slate Light mode.
* **Export Capabilities:**
  * **Copy All:** Copies beautifully formatted text of all study notes, MCQs, and short questions directly to the clipboard.
  * **Export PDF:** Opens a print-friendly preview window with optimized styles, ideal for printing physical copies or saving clean PDFs.

---

## 🛠️ Tech Stack & Architecture

* **Frontend:** Vanilla HTML5 (Semantic Structure)
* **Styling:** CSS3 (Custom Glassmorphism, CSS Variables, Dual-Theme Architecture, Animated Glow States)
* **Logic:** Pure JavaScript (ES6+, DOM Manipulation, LocalStorage API, Dynamic Simulation Engine)

---

## 🚀 How to Run Locally

Since this is a fully client-side static web application, you do not need Node.js, npm, or any installations!

### Option 1: Direct File Open (Easiest)
1. Navigate to the project directory: `C:/Users/Admin/source/repos/student-study-hub/`
2. Double-click the `index.html` file, or drag-and-drop it into any modern web browser (Google Chrome, Microsoft Edge, Mozilla Firefox, or Apple Safari).

### Option 2: Python Local Server
If you prefer running it via a local address:
1. Open your terminal or PowerShell in the project folder.
2. Run the following command:
```bash
   python -m http.server 8000
