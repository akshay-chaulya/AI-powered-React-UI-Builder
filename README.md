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

