import { model } from "../config/gemini.js";
import {
  generateUIPrompt,
  plannerPrompt,
  reviewCodePrompt,
} from "../config/prompts.js";

export const planner = async (req, res) => {
  try {
    const { prompt } = req.body;

    if (!prompt) {
      return res.status(400).json({ error: "Missing user input" });
    }

    const {response} = await model.generateContent([plannerPrompt, prompt]);
    const text = response.text();

    let parsedPlan;

    try {
      parsedPlan = JSON.parse(text);
    } catch (err) {
      return res.status(500).json({ error: "Invalid JSON from AI" });
    }

    res.json({ plan: parsedPlan });
  } catch (error) {
    console.error("Planner Error:", error);
    res.status(500).json({ error: "Planner failed" });
  }
};

export const generateUI = async (req, res) => {
  try {
    const { plan } = req.body;

    if (!plan) {
      return res.status(400).json({ error: "Missing plan" });
    }

    const {response} = await model.generateContent([
      generateUIPrompt,
      JSON.stringify(plan),
    ]);
    const code = response.text();

    res.json({ code });
  } catch (error) {
    console.error("Generator Error:", error);
    res.status(500).json({ error: "Generator failed" });
  }
};

export const reviewCode = async (req, res) => {
  try {
    const { code } = req.body;

    if (!code) {
      return res.status(400).json({ error: "Code is required" });
    }

    const {response} = await model.generateContent([reviewCodePrompt, code]);
    const review = response.text();

    res.json({ review });
  } catch (error) {
    console.error("Review Error:", error);
    res.status(500).json({ error: "Review failed" });
  }
};
