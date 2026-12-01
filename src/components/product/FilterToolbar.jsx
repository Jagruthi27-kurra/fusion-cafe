import Icon from "../ui/Icon.jsx";

/** Search box + category chips + sort select (the old .toolbar form). Fully controlled. */
export default function FilterToolbar({
  idPrefix,
  searchLabel,
  placeholder,
  query,
  onQueryChange,
  chips,
  category,
  onCategoryChange,
  sortLabel,
  sortOptions,
  sort,
  onSortChange,
}) {
  return (
    <form className="toolbar" role="search" onSubmit={(e) => e.preventDefault()}>
      <div className="search-box">
        <Icon name="search" className="icon--sm" />
        <label htmlFor={`${idPrefix}-search`} className="visually-hidden">
          {searchLabel}
        </label>
        <input
          type="search"
          id={`${idPrefix}-search`}
          name="q"
          placeholder={placeholder}
          autoComplete="off"
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
        />
      </div>
      <div className="filter-group" role="group" aria-label="Filter by category">
        {chips.map((chip) => (
          <button
            key={chip.value}
            type="button"
            className="filter-chip"
            aria-pressed={category === chip.value}
            onClick={() => onCategoryChange(chip.value)}
          >
            {chip.label}
          </button>
        ))}
      </div>
      <label htmlFor={`${idPrefix}-sort`} className="visually-hidden">
        {sortLabel}
      </label>
      <select
        id={`${idPrefix}-sort`}
        name="sort"
        className="select-box"
        value={sort}
        onChange={(e) => onSortChange(e.target.value)}
      >
        {sortOptions.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </form>
  );
}
