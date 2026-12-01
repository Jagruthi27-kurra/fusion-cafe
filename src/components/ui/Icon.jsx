/** Icon from the shared SVG sprite: <Icon name="cart" className="icon--sm" />.
 *  Decorative by default (aria-hidden); give the parent control an aria-label. */
export default function Icon({ name, className = "", ...rest }) {
  return (
    <svg className={`icon ${className}`.trim()} aria-hidden="true" focusable="false" {...rest}>
      <use href={`/images/icons/sprite.svg#icon-${name}`} />
    </svg>
  );
}
