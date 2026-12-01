import { useCountUp } from "../../hooks/useCountUp.js";

/** Animated stat block: <StatCounter target={40} suffix="k+" label="Happy Customers" />. */
export default function StatCounter({ target, decimals = 0, suffix = "", label }) {
  const [ref, value] = useCountUp(target);
  const final = `${target.toFixed(decimals)}${suffix}`;

  return (
    <div className="stat-block">
      {/* Screen readers get the final figure, not every animation frame. */}
      <strong ref={ref} aria-hidden="true">
        {value.toFixed(decimals)}
        {suffix}
      </strong>
      <span className="visually-hidden">{final}</span>
      <span>{label}</span>
    </div>
  );
}
