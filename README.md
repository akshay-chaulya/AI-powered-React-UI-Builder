# 🚀 AI UI Builder

An AI-powered React UI Builder that generates JSX using predefined UI components.

This project uses a **Planner → Generator → Review** multi-agent architecture to safely create and validate UI layouts.

---

## 🧠 Architecture

The system is built using a structured AI workflow:

1. **Planner**  
   Converts user prompt into structured JSON UI plan.

2. **Generator**  
   Converts JSON plan into valid JSX using predefined components only.

3. **Review Agent**  
   Reviews generated JSX and suggests improvements.

---

## 🛠 Tech Stack

### Frontend
- React
- Context API (State Management)
- Monaco Editor
- React Live (Preview rendering)
- Tailwind CSS

### Backend
- Node.js
- Express
- OpenAI API or Google Gemini API

---

## 📁 Project Structure


---

## 🎯 Features

- AI-based UI generation
- Predefined secure component system
- Live JSX preview
- Code editor (Monaco)
- AI code review
- Multi-step loading states
- Error handling per AI stage

---

## 🔒 Predefined Components

The AI can only use the following components:

- Button
- Card
- Input
- Table
- Modal
- Sidebar
- Navbar
- Chart

No HTML elements or custom styling allowed.

This ensures:
- Safe preview rendering
- Controlled UI generation
- No hallucinated components

---

## ⚙️ Setup Instructions

### 1️⃣ Clone the repository

```bash
git clone https://github.com/yourusername/ai-ui-builder.git
cd ai-ui-builder
