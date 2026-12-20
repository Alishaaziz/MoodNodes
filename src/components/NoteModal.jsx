import { useEffect, useRef, useState } from 'react';
import { Check, X } from 'lucide-react';
import {
  DEFAULT_COLOR_BY_CATEGORY,
  NOTE_CATEGORIES,
  PASTEL_COLORS,
} from '../data/initialNotes';

/**
 * Popup modal for creating a new note with:
 * - Title input
 * - Content textarea (supports bullets "•" and checklists "[ ]")
 * - Category selector pills
 * - Pastel sticky-note color swatch picker
 */
function NoteModal({ isOpen, onClose, onAddNote }) {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState('Ideas');
  const [color, setColor] = useState(DEFAULT_COLOR_BY_CATEGORY.Ideas);
  const titleInputRef = useRef(null);

  // Focus title field and listen for Escape key when the modal opens
  useEffect(() => {
    if (!isOpen) return;

    const timer = setTimeout(() => {
      titleInputRef.current?.focus();
    }, 30);

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleCategoryPick = (nextCategory) => {
    setCategory(nextCategory);
    setColor(DEFAULT_COLOR_BY_CATEGORY[nextCategory] || 'butter');
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const trimmedTitle = title.trim();
    const trimmedContent = content.trim();

    if (!trimmedTitle) {
      titleInputRef.current?.focus();
      return;
    }

    onAddNote({
      title: trimmedTitle,
      content: trimmedContent || '• Add your thoughts here',
      category,
      color,
    });

    // Reset form for the next time the modal opens
    setTitle('');
    setContent('');
    setCategory('Ideas');
    setColor(DEFAULT_COLOR_BY_CATEGORY.Ideas);
    onClose();
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="note-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal">
        <div className="modal__header">
          <div>
            <h2 id="note-modal-title" className="modal__title">
              Create New Note
            </h2>
            <p className="modal__subtitle">Capture an idea, goal, reminder, or favorite quote.</p>
          </div>

          <button
            type="button"
            className="modal__close"
            onClick={onClose}
            aria-label="Close modal"
          >
            <X size={18} />
          </button>
        </div>

        <form className="modal__form" onSubmit={handleSubmit}>
          {/* Title field */}
          <label className="field">
            <span className="field__label">Title</span>
            <input
              ref={titleInputRef}
              type="text"
              className="field__input"
              placeholder="e.g., Weekend Creative Sprint"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              maxLength={80}
              required
            />
          </label>

          {/* Content field */}
          <label className="field">
            <div className="field__label-row">
              <span className="field__label">Content</span>
              <span className="field__hint">Supports • bullets &amp; [ ] checklists</span>
            </div>
            <textarea
              className="field__textarea"
              placeholder={'• First thought or takeaway\n[ ] Optional task to check off'}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              rows={5}
            />
          </label>

          {/* Category selector */}
          <div className="field">
            <span className="field__label">Category</span>
            <div className="category-picker">
              {NOTE_CATEGORIES.map((item) => (
                <button
                  key={item}
                  type="button"
                  className={`category-chip ${category === item ? 'category-chip--active' : ''}`}
                  onClick={() => handleCategoryPick(item)}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          {/* Pastel color picker */}
          <div className="field">
            <span className="field__label">Note Color</span>
            <div className="color-picker" role="radiogroup" aria-label="Choose note pastel color">
              {PASTEL_COLORS.map((swatch) => {
                const isSelected = color === swatch.id;
                return (
                  <button
                    key={swatch.id}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    aria-label={swatch.label}
                    title={swatch.label}
                    className={`color-swatch ${isSelected ? 'color-swatch--active' : ''}`}
                    style={{ backgroundColor: swatch.hex }}
                    onClick={() => setColor(swatch.id)}
                  >
                    {isSelected && <Check size={14} strokeWidth={3} />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Modal footer buttons */}
          <div className="modal__actions">
            <button type="button" className="btn btn--ghost" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn--primary">
              Add Note
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default NoteModal;
