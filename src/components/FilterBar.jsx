import { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown, LayoutGrid, List } from 'lucide-react';
import { FILTER_CATEGORIES } from '../data/initialNotes';

const SORT_OPTIONS = [
  { value: 'recent', label: 'Recent' },
  { value: 'oldest', label: 'Oldest' },
  { value: 'title', label: 'Title A–Z' },
];

/**
 * Filter & Controls bar below the navbar:
 * - Left: Category pill tabs (All, Study, Goals, Fun, Ideas, Reading)
 * - Right: Grid / List view toggle and custom frosted-glass Sort dropdown
 */
function FilterBar({
  activeCategory,
  onCategoryChange,
  viewMode,
  onViewModeChange,
  sortBy,
  onSortChange,
}) {
  const [isSortOpen, setIsSortOpen] = useState(false);
  const sortRef = useRef(null);

  const activeSort = SORT_OPTIONS.find((option) => option.value === sortBy) || SORT_OPTIONS[0];

  // Close the sort menu when clicking outside or pressing Escape
  useEffect(() => {
    if (!isSortOpen) return;

    const handleClickOutside = (event) => {
      if (sortRef.current && !sortRef.current.contains(event.target)) {
        setIsSortOpen(false);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsSortOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isSortOpen]);

  return (
    <section className="filter-bar" aria-label="Filter and sort notes">
      {/* Category pill tabs */}
      <div className="filter-tabs" role="tablist" aria-label="Filter notes by category">
        {FILTER_CATEGORIES.map((category) => {
          const isActive = activeCategory === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={`filter-pill ${isActive ? 'filter-pill--active' : ''}`}
              onClick={() => onCategoryChange(category)}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* View mode switch & custom sort dropdown */}
      <div className="filter-controls">
        <div className="view-toggle" role="group" aria-label="Layout view mode">
          <button
            type="button"
            className={`view-toggle__btn ${viewMode === 'grid' ? 'view-toggle__btn--active' : ''}`}
            onClick={() => onViewModeChange('grid')}
            aria-label="Grid view"
            aria-pressed={viewMode === 'grid'}
            title="Grid view"
          >
            <LayoutGrid size={16} strokeWidth={1.9} />
          </button>
          <button
            type="button"
            className={`view-toggle__btn ${viewMode === 'list' ? 'view-toggle__btn--active' : ''}`}
            onClick={() => onViewModeChange('list')}
            aria-label="List view"
            aria-pressed={viewMode === 'list'}
            title="List view"
          >
            <List size={16} strokeWidth={1.9} />
          </button>
        </div>

        <div className="sort-dropdown" ref={sortRef}>
          <button
            type="button"
            className={`sort-select ${isSortOpen ? 'sort-select--open' : ''}`}
            onClick={() => setIsSortOpen((open) => !open)}
            aria-haspopup="listbox"
            aria-expanded={isSortOpen}
            aria-label={`Sort notes, currently ${activeSort.label}`}
          >
            <span className="sort-select__label">Sort by:</span>
            <span className="sort-select__value">{activeSort.label}</span>
            <ChevronDown
              className={`sort-select__chevron ${isSortOpen ? 'sort-select__chevron--open' : ''}`}
              size={14}
              strokeWidth={2.2}
            />
          </button>

          {isSortOpen && (
            <ul className="sort-menu" role="listbox" aria-label="Sort options">
              {SORT_OPTIONS.map((option) => {
                const isSelected = option.value === sortBy;
                return (
                  <li key={option.value} role="option" aria-selected={isSelected}>
                    <button
                      type="button"
                      className={`sort-menu__item ${isSelected ? 'sort-menu__item--active' : ''}`}
                      onClick={() => {
                        onSortChange(option.value);
                        setIsSortOpen(false);
                      }}
                    >
                      <span>{option.label}</span>
                      {isSelected && <Check size={14} strokeWidth={2.5} />}
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}

export default FilterBar;
