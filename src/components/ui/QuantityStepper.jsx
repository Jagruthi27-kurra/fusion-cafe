import Icon from "./Icon.jsx";

/** − qty + stepper. `itemName` makes the button labels specific ("Increase quantity of X"). */
export default function QuantityStepper({ value, onIncrement, onDecrement, itemName, className = "" }) {
  const suffix = itemName ? ` of ${itemName}` : "";
  return (
    <div className={`stepper ${className}`.trim()}>
      <button type="button" aria-label={`Decrease quantity${suffix}`} onClick={onDecrement}>
        <Icon name="minus" className="icon--sm" />
      </button>
      <output aria-live="polite" aria-label={`Quantity${suffix}`}>
        {value}
      </output>
      <button type="button" aria-label={`Increase quantity${suffix}`} onClick={onIncrement}>
        <Icon name="plus" className="icon--sm" />
      </button>
    </div>
  );
}
