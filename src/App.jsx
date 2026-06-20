import { useSelector, useDispatch } from "react-redux";
import {
  addDigit,
  addDecimal,
  chooseOperation,
  evaluate,
  clear,
} from "./store/calculatorSlice";
import "./App.css";

// les boutons dans l'ordre de la grille
const buttons = [
  { label: "C",   type: "clear" },
  { label: "÷",   type: "operation" },
  { label: "×",   type: "operation" },
  { label: "-",   type: "operation" },
  { label: "7",   type: "digit" },
  { label: "8",   type: "digit" },
  { label: "9",   type: "digit" },
  { label: "+",   type: "operation" },
  { label: "4",   type: "digit" },
  { label: "5",   type: "digit" },
  { label: "6",   type: "digit" },
  { label: "=",   type: "evaluate" },
  { label: "1",   type: "digit" },
  { label: "2",   type: "digit" },
  { label: "3",   type: "digit" },
  { label: "0",   type: "digit" },
  { label: ".",   type: "decimal" },
];

function App() {
  // on lit l'état depuis le store Redux
  const { currentValue, previousValue, operation } = useSelector(
    (state) => state.calculator
  );

  // on récupère dispatch pour envoyer des actions
  const dispatch = useDispatch();

  // selon le type du bouton, on dispatche la bonne action
  const handleClick = (button) => {
    switch (button.type) {
      case "digit":
        dispatch(addDigit(button.label));
        break;
      case "decimal":
        dispatch(addDecimal());
        break;
      case "operation":
        dispatch(chooseOperation(button.label));
        break;
      case "evaluate":
        dispatch(evaluate());
        break;
      case "clear":
        dispatch(clear());
        break;
    }
  };

  return (
    <div className="calculator">

      {/* écran */}
      <div className="display">
        <span className="display__previous">
          {previousValue} {operation}
        </span>
        <span className="display__current">{currentValue}</span>
      </div>

      {/* grille de boutons */}
      <div className="buttons">
        {buttons.map((button) => (
          <button
            key={button.label}
            className={`btn btn--${button.type}`}
            onClick={() => handleClick(button)}
          >
            {button.label}
          </button>
        ))}
      </div>

    </div>
  );
}

export default App;