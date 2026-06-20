import { createSlice } from "@reduxjs/toolkit";

// l'état initial de la calculatrice
const initialState = {
  currentValue: "0",
  previousValue: null,
  operation: null,
  waitingForOperand: false,
};

const calculatorSlice = createSlice({
  name: "calculator",
  initialState,
  reducers: {

    // l'utilisateur appuie sur un chiffre
    addDigit: (state, action) => {
      if (state.waitingForOperand) {
        state.currentValue = String(action.payload);
        state.waitingForOperand = false;
        return;
      }
      if (state.currentValue === "0") {
        state.currentValue = String(action.payload);
      } else {
        state.currentValue = state.currentValue + String(action.payload);
      }
    },

    // l'utilisateur appuie sur une virgule
    addDecimal: (state) => {
      if (state.waitingForOperand) {
        state.currentValue = "0.";
        state.waitingForOperand = false;
        return;
      }
      if (!state.currentValue.includes(".")) {
        state.currentValue = state.currentValue + ".";
      }
    },

    // l'utilisateur choisit +, -, ×, ÷
    chooseOperation: (state, action) => {
      state.previousValue = state.currentValue;
      state.operation = action.payload;
      state.waitingForOperand = true;
    },

    // l'utilisateur appuie sur =
    evaluate: (state) => {
      if (!state.operation || state.previousValue === null) return;

      const prev = parseFloat(state.previousValue);
      const current = parseFloat(state.currentValue);
      let result;

      switch (state.operation) {
        case "+": result = prev + current; break;
        case "-": result = prev - current; break;
        case "×": result = prev * current; break;
        case "÷": result = current !== 0 ? prev / current : "Erreur"; break;
        default: return;
      }

      state.currentValue = String(result);
      state.previousValue = null;
      state.operation = null;
      state.waitingForOperand = false;
    },

    // l'utilisateur appuie sur C
    clear: (state) => {
      state.currentValue = "0";
      state.previousValue = null;
      state.operation = null;
      state.waitingForOperand = false;
    },
  },
});

export const { addDigit, addDecimal, chooseOperation, evaluate, clear } =
  calculatorSlice.actions;
export default calculatorSlice.reducer;