/* Macro bars shared by the nutrition cards and the meal details page. Bar
   widths use the same scale factors as the old site. */
const MACROS = {
  protein: { label: "Protein", cls: "macro__bar--protein", value: (p) => `${p.protein}g`, pct: (p) => p.protein * 2.8 },
  carbs: { label: "Carbs", cls: "macro__bar--carbs", value: (p) => `${p.carbs}g`, pct: (p) => p.carbs * 1.8 },
  fat: { label: "Fat", cls: "macro__bar--fat", value: (p) => `${p.fat}g`, pct: (p) => p.fat * 3.2 },
  fiber: { label: "Fiber", cls: "macro__bar--fiber", value: (p) => `${p.fiber}g`, pct: (p) => p.fiber * 9 },
  calories: { label: "Calories", cls: "", value: (p) => `${p.calories} kcal`, pct: (p) => p.calories / 6 },
};

export function MacroBar({ label, value, pct, cls = "" }) {
  return (
    <div className="macro">
      <span className="macro__label">
        <span>{label}</span>
        <span>{value}</span>
      </span>
      <div className={`macro__bar ${cls}`.trim()}>
        <span style={{ width: `${Math.min(pct, 100)}%` }}></span>
      </div>
    </div>
  );
}

export default function MacroBars({ product, fields = ["protein", "carbs", "fat", "fiber"] }) {
  return (
    <div className="nutrition-card__macros">
      {fields.map((field) => {
        const macro = MACROS[field];
        return (
          <MacroBar
            key={field}
            label={macro.label}
            value={macro.value(product)}
            pct={macro.pct(product)}
            cls={macro.cls}
          />
        );
      })}
    </div>
  );
}
