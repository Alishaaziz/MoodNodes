import { useEffect, useMemo, useRef, useState } from 'react';
import { Leaf, Plus } from 'lucide-react';
import Navbar from './components/Navbar';
import FilterBar from './components/FilterBar';
import NoteCard from './components/NoteCard';
import NoteModal from './components/NoteModal';
import { INITIAL_NOTES } from './data/initialNotes';
import bgGreenery from './assets/bg-greenery.jpg';

const STORAGE_KEY = 'moodnotes_notes_v1';

// Safely load saved notes from localStorage, falling back to starter notes on first visit
function loadInitialNotes() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return INITIAL_NOTES;

    const parsed = JSON.parse(saved);
    return Array.isArray(parsed) ? parsed : INITIAL_NOTES;
  } catch {
    return INITIAL_NOTES;
  }
}

/**
 * Root MoodNotes application component.
 * Manages notes state, search/category filtering, sorting, view mode,
 * localStorage persistence, and lightweight toast feedback.
 */
function App() {
  const [notes, setNotes] = useState(loadInitialNotes);
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState('grid');
  const [sortBy, setSortBy] = useState('recent');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSoftBackdrop, setIsSoftBackdrop] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const toastTimerRef = useRef(null);

  // Auto-save notes to localStorage whenever the notes array changes
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [notes]);

  // Clean up toast timer on unmount
  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  const showToast = (message) => {
    setToastMessage(message);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => {
      setToastMessage('');
    }, 2600);
  };

  // Add a brand new note with today's date timestamp
  const handleAddNote = ({ title, content, category, color }) => {
    const newNote = {
      id: `note-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      title,
      content,
      category,
      color,
      pinned: false,
      createdAt: new Date().toISOString(),
    };

    setNotes((prev) => [newNote, ...prev]);

    // If the user is viewing a different category, switch to All so they see their new note
    if (activeCategory !== 'All' && activeCategory !== category) {
      setActiveCategory('All');
    }

    showToast(`Added "${title}"`);
  };

  // Toggle pinned state (pinned notes float to the top of the board)
  const handleTogglePin = (noteId) => {
    setNotes((prev) =>
      prev.map((note) => {
        if (note.id !== noteId) return note;
        const nextPinned = !note.pinned;
        showToast(nextPinned ? `Pinned "${note.title}"` : `Unpinned "${note.title}"`);
        return { ...note, pinned: nextPinned };
      })
    );
  };

  // Permanently delete a note from state (and localStorage via useEffect)
  const handleDeleteNote = (noteId) => {
    const target = notes.find((note) => note.id === noteId);
    setNotes((prev) => prev.filter((note) => note.id !== noteId));
    if (target) {
      showToast(`Deleted "${target.title}"`);
    }
  };

  // Toggle an interactive "[x]" / "[ ]" checklist line inside a note
  const handleToggleChecklist = (noteId, lineIndex) => {
    setNotes((prev) =>
      prev.map((note) => {
        if (note.id !== noteId) return note;
        const lines = note.content.split('\n');
        const current = lines[lineIndex];
        if (!current) return note;

        if (/^\s*\[x\]\s+/i.test(current)) {
          lines[lineIndex] = current.replace(/\[(x)\]/i, '[ ]');
        } else if (/^\s*\[ \]\s+/.test(current)) {
          lines[lineIndex] = current.replace('[ ]', '[x]');
        }

        return { ...note, content: lines.join('\n') };
      })
    );
  };

  // Quick summary toast when clicking the notification bell icon
  const handleNotifyClick = () => {
    const pinnedCount = notes.filter((n) => n.pinned).length;
    showToast(
      pinnedCount > 0
        ? `${notes.length} notes saved · ${pinnedCount} pinned to top`
        : `${notes.length} notes saved locally in your browser`
    );
  };

  const pinnedCount = useMemo(() => notes.filter((note) => note.pinned).length, [notes]);

  // Filter and sort notes whenever inputs change
  const visibleNotes = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const filtered = notes.filter((note) => {
      const matchesCategory = activeCategory === 'All' || note.category === activeCategory;
      const matchesSearch =
        !query ||
        note.title.toLowerCase().includes(query) ||
        note.content.toLowerCase().includes(query) ||
        note.category.toLowerCase().includes(query);

      return matchesCategory && matchesSearch;
    });

    // Pinned notes always come first, then apply the selected sort order
    return [...filtered].sort((a, b) => {
      if (a.pinned !== b.pinned) {
        return a.pinned ? -1 : 1;
      }

      if (sortBy === 'title') {
        return a.title.localeCompare(b.title);
      }

      const timeA = new Date(a.createdAt).getTime();
      const timeB = new Date(b.createdAt).getTime();

      return sortBy === 'oldest' ? timeA - timeB : timeB - timeA;
    });
  }, [notes, activeCategory, searchQuery, sortBy]);

  const handleResetFilters = () => {
    setSearchQuery('');
    setActiveCategory('All');
  };

  return (
    <div
      id="top"
      className={`app-shell ${isSoftBackdrop ? 'app-shell--soft' : ''}`}
      style={{ '--bg-image': `url(${bgGreenery})` }}
    >
      {/* Background image layer + dark botanical scrim */}
      <div className="app-bg" aria-hidden="true" />
      <div className="app-overlay" aria-hidden="true" />

      {/* Top translucent navigation bar */}
      <Navbar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onOpenModal={() => setIsModalOpen(true)}
        onNotifyClick={handleNotifyClick}
        isSoftBackdrop={isSoftBackdrop}
        onToggleBackdrop={() => setIsSoftBackdrop((prev) => !prev)}
        pinnedCount={pinnedCount}
      />

      {/* Main board content */}
      <main className="board">
        <FilterBar
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          viewMode={viewMode}
          onViewModeChange={setViewMode}
          sortBy={sortBy}
          onSortChange={setSortBy}
        />

        {visibleNotes.length > 0 ? (
          <section
            className={`notes-layout ${
              viewMode === 'list' ? 'notes-layout--list' : 'notes-layout--grid'
            }`}
            aria-label="Notes board"
          >
            {visibleNotes.map((note) => (
              <NoteCard
                key={note.id}
                note={note}
                viewMode={viewMode}
                onTogglePin={handleTogglePin}
                onDelete={handleDeleteNote}
                onToggleChecklist={handleToggleChecklist}
              />
            ))}
          </section>
        ) : (
          <section className="empty-state" aria-live="polite">
            <div className="empty-state__icon" aria-hidden="true">
              <Leaf size={26} strokeWidth={1.7} />
            </div>
            <h2 className="empty-state__title">No matching notes found</h2>
            <p className="empty-state__text">
              {searchQuery
                ? `No notes match "${searchQuery}" in ${activeCategory}.`
                : `You haven't added any notes to ${activeCategory} yet.`}
            </p>
            <div className="empty-state__actions">
              {(searchQuery || activeCategory !== 'All') && (
                <button type="button" className="empty-btn" onClick={handleResetFilters}>
                  Clear filters
                </button>
              )}
              <button
                type="button"
                className="empty-btn empty-btn--primary"
                onClick={() => setIsModalOpen(true)}
              >
                <Plus size={15} strokeWidth={2.2} />
                <span>Create note</span>
              </button>
            </div>
          </section>
        )}
      </main>

      {/* New note creation modal */}
      <NoteModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAddNote={handleAddNote}
      />

      {/* Lightweight toast notification */}
      {toastMessage && (
        <div className="toast" role="status" aria-live="polite">
          {toastMessage}
        </div>
      )}
    </div>
  );
}

export default App;
