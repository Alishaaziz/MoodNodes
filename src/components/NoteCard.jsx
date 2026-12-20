import { Check, Pin, Trash2 } from 'lucide-react';
import { formatNoteDate, getColorTheme } from '../data/initialNotes';

/**
 * Helper to render a line of note body text cleanly:
 * - "[x] ..." or "[ ] ..." renders as an interactive checklist item
 * - "• ...", "- ...", or "* ..." renders as a styled bullet line
 * - Quotes beginning with `"` italicize the quoted phrase + author attribution
 */
function renderNoteContent(content, onToggleChecklistLine) {
  const lines = content.split('\n');

  return lines.map((rawLine, lineIndex) => {
    const line = rawLine.trim();

    if (!line) {
      return <div key={lineIndex} className="note-card__spacer" aria-hidden="true" />;
    }

    // Interactive checklist item: "[x] Done task" or "[ ] Open task"
    const checklistMatch = rawLine.match(/^\s*\[(x|X| )\]\s+(.*)$/);
    if (checklistMatch) {
      const isChecked = checklistMatch[1].toLowerCase() === 'x';
      const label = checklistMatch[2];

      return (
        <button
          key={lineIndex}
          type="button"
          className={`note-check ${isChecked ? 'note-check--done' : ''}`}
          onClick={() => onToggleChecklistLine(lineIndex)}
          aria-pressed={isChecked}
        >
          <span className="note-check__box" aria-hidden="true">
            {isChecked && <Check size={11} strokeWidth={3} />}
          </span>
          <span className="note-check__text">{label}</span>
        </button>
      );
    }

    // Bullet point item: "• item", "- item", or "* item"
    const bulletMatch = rawLine.match(/^\s*[•\-*]\s+(.*)$/);
    if (bulletMatch) {
      return (
        <p key={lineIndex} className="note-card__bullet">
          <span className="note-card__dot" aria-hidden="true">
            •
          </span>
          <span>{bulletMatch[1]}</span>
        </p>
      );
    }

    // Quote styling: italicize `"..." — Author.` when followed by normal prose
    const quoteMatch = line.match(/^(".*?"\s*(?:[—–-]\s*[^.]+\.?)?)\s*(.*)$/);
    if (quoteMatch && quoteMatch[1]) {
      return (
        <p key={lineIndex} className="note-card__paragraph">
          <em className="note-card__quote">{quoteMatch[1]}</em>
          {quoteMatch[2] ? ` ${quoteMatch[2]}` : ''}
        </p>
      );
    }

    return (
      <p key={lineIndex} className="note-card__paragraph">
        {line}
      </p>
    );
  });
}

/**
 * Pastel sticky-note card component.
 * Displays category badge, pin button, title, formatted content, date, and delete icon.
 */
function NoteCard({ note, viewMode, onTogglePin, onDelete, onToggleChecklist }) {
  const theme = getColorTheme(note.color);

  return (
    <article
      className={`note-card ${viewMode === 'list' ? 'note-card--list' : ''} ${
        note.pinned ? 'note-card--pinned' : ''
      }`}
      style={{
        '--card-bg': theme.cardBg,
        '--card-border': theme.border,
        '--badge-bg': theme.badgeBg,
        '--badge-text': theme.badgeText,
      }}
    >
      {/* Header row: category badge + pin toggle */}
      <div className="note-card__header">
        <div className="note-card__badges">
          <span className="note-card__badge">{note.category}</span>
          {note.pinned && <span className="note-card__pin-label">Pinned</span>}
        </div>

        <button
          type="button"
          className={`note-card__icon-btn ${note.pinned ? 'note-card__icon-btn--pinned' : ''}`}
          onClick={() => onTogglePin(note.id)}
          aria-label={note.pinned ? 'Unpin note' : 'Pin note'}
          aria-pressed={note.pinned}
          title={note.pinned ? 'Unpin note' : 'Pin to top'}
        >
          <Pin size={16} strokeWidth={1.85} fill={note.pinned ? 'currentColor' : 'none'} />
        </button>
      </div>

      {/* Main note title and body */}
      <div className="note-card__body">
        <h2 className="note-card__title">{note.title}</h2>
        <div className="note-card__content">
          {renderNoteContent(note.content, (lineIndex) => onToggleChecklist(note.id, lineIndex))}
        </div>
      </div>

      {/* Footer row: formatted date + delete button */}
      <footer className="note-card__footer">
        <time className="note-card__date" dateTime={note.createdAt}>
          {formatNoteDate(note.createdAt)}
        </time>

        <button
          type="button"
          className="note-card__icon-btn note-card__icon-btn--delete"
          onClick={() => onDelete(note.id)}
          aria-label={`Delete note ${note.title}`}
          title="Delete note"
        >
          <Trash2 size={16} strokeWidth={1.8} />
        </button>
      </footer>
    </article>
  );
}

export default NoteCard;
