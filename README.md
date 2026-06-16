# AG-Tech Study 🧠✨

AG-Tech Study is a premium, modern, and highly responsive web application designed for students to accelerate their learning. It allows users to enter any topic and instantly generates comprehensive study notes, interactive MCQ quizzes, and short answer evaluation sheets.

## 🚀 How to Run the App

Since this is a fully client-side static web application built with **semantic HTML, vanilla CSS, and modern JavaScript**, you do not need Node.js, `npm`, or any installation! 

### Option 1: Direct File Open (Easiest)
1. Navigate to the project directory: `C:/Users/Admin/source/repos/student-study-hub/`
2. Double-click the **`index.html`** file, or drag-and-drop it into any modern web browser (Google Chrome, Microsoft Edge, Mozilla Firefox, or Apple Safari).

### Option 2: Python Local Server
If you have Python installed and want to run it via a local address:
1. Open terminal/PowerShell in this folder.
2. Run:
   ```bash
   python -m http.server 8000
   ```
3. Open your browser and navigate to `http://localhost:8000`.

---

## 🌟 Key Features

1. **Intelligent Subject Generation**:
   - **Pre-compiled Masterclass Library**: High-fidelity, detailed study notes, quizzes, and questions for popular school/college subjects like *Photosynthesis*, *Python Programming*, *French Revolution*, *Quantum Mechanics*, *Microeconomics*, and *Plate Tectonics*.
   - **Dynamic AI Simulation Engine**: Enter *any* other custom academic topic, and the engine dynamically drafts a readable study syllabus, formulates related multiple-choice questions, and generates short answer evaluation pairs on the fly.
2. **AI Simulation Loader**:
   - Visual step-by-step progress tracking (Syllabus Indexing -> Study Notes Drafting -> MCQ Formulation -> Short Q&A Structuring) with glowing status animation states.
3. **Interactive MCQ Practice Quizzes**:
   - Card-based slide interface with active states.
   - Shows real-time question indicators and progress bars.
   - Instant visual grading (emerald green for correct answers, rose red for incorrect selections) with detailed explanations explaining *why* the choice is correct or not.
   - Radial progress score card with customizable motivational messages based on performance.
4. **Constructed Response Practice (Short Q&As)**:
   - Text boxes for students to type and draft their responses.
   - "Compare Answer" slide-open reveal displaying official reference answers and keyword parameters.
   - Self-grading interactive 5-star evaluation systems.
5. **Persistent Library (LocalStorage)**:
   - Saved topics are stored in the user's browser, letting them retrieve study notes and quizzes across tabs and page refreshes.
   - Dynamic sidebar statistics showing total saved guides and quizzes taken.
6. **Premium Custom Theme Toggle**:
   - Instantly switch between an elegant Indigo-Purple Dark mode (default) and a clean, high-contrast Slate Light mode.
7. **Export Capabilities**:
   - **Copy All**: Copies formatted text of all study notes, MCQs (with options & answers), and short questions directly to the clipboard.
   - **Export PDF**: Opens a print-friendly preview window with clean styles, ideal for printing physical copies or saving as PDFs.

---

## 📁 File Structure

* [index.html](file:///C:/Users/Admin/source/repos/student-study-hub/index.html) - Structural setup, SEO tags, responsive layout, results tab container, and dialog layouts.
* [styles.css](file:///C:/Users/Admin/source/repos/student-study-hub/styles.css) - CSS properties, custom themes, fonts, slide transitions, progress animations, and mobile layouts.
* [app.js](file:///C:/Users/Admin/source/repos/student-study-hub/app.js) - App state, popular topic mock data, dynamic generator scripts, LocalStorage controllers, copy features, and print modules.
