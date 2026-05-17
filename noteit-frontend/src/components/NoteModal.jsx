import { useState, useEffect, useRef } from 'react';
import { X, Loader2 } from 'lucide-react';

const NOTE_COLORS = [
  { label: 'Indigo', value: '#6366f1' },
  { label: 'Violet', value: '#8b5cf6' },
  { label: 'Rose', value: '#f43f5e' },
  { label: 'Amber', value: '#f59e0b' },
  { label: 'Emerald', value: '#10b981' },
  { label: 'Sky', value: '#0ea5e9' },
  { label: 'Pink', value: '#ec4899' },
  { label: 'Orange', value: '#f97316' },
];

const NoteModal = ({ isOpen, onClose, onSave, note, loading }) => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [color, setColor] = useState(NOTE_COLORS[0].value);
  const titleRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setTitle(note?.title || '');
      setContent(note?.content || '');
      setColor(note?.color || NOTE_COLORS[0].value);
      setTimeout(() => titleRef.current?.focus(), 100);
    }
  }, [isOpen, note]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    onSave({ title: title.trim(), content: content.trim(), color });
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') onClose();
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onKeyDown={handleKeyDown}
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative w-full max-w-lg glass rounded-2xl shadow-2xl animate-scale-in">
        {/* Colored top accent */}
        <div
          className="absolute top-0 left-0 right-0 h-1 rounded-t-2xl"
          style={{ background: color }}
        />

        <div className="p-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-lg font-semibold text-white">
              {note ? 'Edit Note' : 'New Note'}
            </h2>
            <button
              id="note-modal-close"
              onClick={onClose}
              className="p-1.5 text-gray-500 hover:text-gray-300 hover:bg-gray-800 rounded-lg transition-all"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Title */}
            <div>
              <input
                id="note-title-input"
                ref={titleRef}
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Note title..."
                maxLength={100}
                className="input-field text-lg font-medium"
                required
              />
              <p className="text-xs text-gray-600 mt-1 text-right">{title.length}/100</p>
            </div>

            {/* Content */}
            <div>
              <textarea
                id="note-content-input"
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Write something..."
                rows={5}
                className="input-field resize-none leading-relaxed"
              />
            </div>

            {/* Color picker */}
            <div>
              <p className="text-xs text-gray-400 font-medium mb-2">Note color</p>
              <div className="flex flex-wrap gap-2">
                {NOTE_COLORS.map((c) => (
                  <button
                    key={c.value}
                    type="button"
                    id={`color-${c.label.toLowerCase()}`}
                    onClick={() => setColor(c.value)}
                    title={c.label}
                    className="w-7 h-7 rounded-full transition-all duration-200 hover:scale-110"
                    style={{
                      backgroundColor: c.value,
                      outline: color === c.value ? `3px solid ${c.value}` : 'none',
                      outlineOffset: '2px',
                      boxShadow: color === c.value ? `0 0 12px ${c.value}60` : 'none',
                    }}
                  />
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="btn-secondary flex-1 justify-center"
              >
                Cancel
              </button>
              <button
                id="note-save-btn"
                type="submit"
                disabled={loading || !title.trim()}
                className="btn-primary flex-1 justify-center"
                style={{ backgroundColor: color, '--tw-shadow-color': color + '40' }}
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Saving...
                  </>
                ) : (
                  note ? 'Update Note' : 'Create Note'
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default NoteModal;
