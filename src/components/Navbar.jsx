import { Bell, Moon, Plus, Search, Sun, X } from 'lucide-react';

/**
 * Top frosted-glass navigation bar with:
 * - Minimal MoodNotes logo mark + brand text
 * - Live search input for filtering notes
 * - Notification bell, backdrop theme toggle, and "+ New Note" button
 */
function Navbar({
  searchQuery,
  onSearchChange,
  onOpenModal,
  onNotifyClick,
  isSoftBackdrop,
  onToggleBackdrop,
  pinnedCount,
}) {
  return (
    <header className="navbar">
      <div className="navbar__inner">
        {/* Brand logo */}
        <a
          href="#top"
          className="brand"
          onClick={(e) => {
            e.preventDefault();
            onSearchChange('');
          }}
        >
          <span className="brand__mark" aria-hidden="true">
            <svg width="26" height="22" viewBox="0 0 26 22" fill="none">
              <circle cx="17" cy="9" r="6" fill="rgba(255,255,255,0.22)" />
              <rect x="11" y="7" width="11" height="11" rx="2.5" fill="rgba(255,255,255,0.34)" />
              <path
                d="M8.5 5.2L15.2 17.4C15.5 17.9 15.1 18.5 14.5 18.5H1.9C1.3 18.5 0.9 17.9 1.2 17.4L7.9 5.2C8.1 4.8 8.3 4.8 8.5 5.2Z"
                fill="#FFFFFF"
              />
            </svg>
          </span>
          <span className="brand__name">MoodNotes</span>
        </a>

        {/* Center live search input */}
        <div className="search-box">
          <Search className="search-box__icon" size={16} strokeWidth={2} />
          <input
            type="text"
            className="search-box__input"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search notes, boards, tags..."
            aria-label="Search notes, boards, and tags"
          />
          {searchQuery && (
            <button
              type="button"
              className="search-box__clear"
              onClick={() => onSearchChange('')}
              aria-label="Clear search"
            >
              <X size={14} />
            </button>
          )}
        </div>

        {/* Right utility actions */}
        <div className="navbar__actions">
          <button
            type="button"
            className="icon-btn"
            onClick={onNotifyClick}
            aria-label="Show board summary"
            title="Board notifications"
          >
            <Bell size={18} strokeWidth={1.8} />
            {pinnedCount > 0 && <span className="icon-btn__dot" aria-hidden="true" />}
          </button>

          <button
            type="button"
            className="icon-btn"
            onClick={onToggleBackdrop}
            aria-label={isSoftBackdrop ? 'Switch to deeper backdrop' : 'Switch to brighter backdrop'}
            title={isSoftBackdrop ? 'Deeper forest overlay' : 'Lighter forest overlay'}
          >
            {isSoftBackdrop ? <Moon size={18} strokeWidth={1.8} /> : <Sun size={18} strokeWidth={1.8} />}
          </button>

          <button type="button" className="new-note-btn" onClick={onOpenModal}>
            <Plus size={16} strokeWidth={2.2} />
            <span>New Note</span>
          </button>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
