import * as Babel from "@babel/standalone";

export const validateCode = (code) => {
  if (!code) return { valid: false, error: null };

  try {
    Babel.transform(code, {
      presets: ["react"],
    });

    return { valid: true, error: null };
  } catch (err) {
    return {
      valid: false,
      error: err.message,
    };
  }
};