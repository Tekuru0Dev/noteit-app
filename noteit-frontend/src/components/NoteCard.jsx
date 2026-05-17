import { useState } from 'react';
import { Pencil, Trash2, Pin, PinOff } from 'lucide-react';

const NoteCard = ({ note, onEdit, onDelete, onTogglePin }) => {
  const [confirmDelete, setConfirmDelete] = useState(false);

  const handleDeleteClick = () => {
    if (confirmDelete) {
      onDelete(note._id);
    } else {
      setConfirmDelete(true);
      setTimeout(() => setConfirmDelete(false), 2500);
    }
  };

  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  return (
    <div className="group relative card flex flex-col gap-3 animate-fade-in overflow-hidden">
      {/* Color accent left border */}
      <div
        className="absolute left-0 top-0 bottom-0 w-1 rounded-l-2xl"
        style={{ backgroundColor: note.color || '#6366f1' }}
      />

      {/* Pin badge */}
      {note.pinned && (
        <div
          className="absolute top-3 right-3 w-2 h-2 rounded-full"
          style={{ backgroundColor: note.color || '#6366f1', boxShadow: `0 0 8px ${note.color || '#6366f1'}` }}
        />
      )}

      {/* Content */}
      <div className="pl-3 flex-1">
        <h3 className="font-semibold text-gray-100 text-base leading-snug line-clamp-2 group-hover:text-white transition-colors">
          {note.title}
        </h3>
        {note.content && (
          <p className="text-gray-400 text-sm mt-1.5 line-clamp-3 leading-relaxed">
            {note.content}
          </p>
        )}
      </div>

      {/* Footer */}
      <div className="pl-3 flex items-center justify-between">
        <span className="text-xs text-gray-600">{formatDate(note.updatedAt)}</span>

        {/* Actions — visible on hover */}
        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          <button
            id={`pin-note-${note._id}`}
            onClick={() => onTogglePin(note)}
            title={note.pinned ? 'Unpin' : 'Pin'}
            className="p-1.5 text-gray-500 hover:text-yellow-400 hover:bg-yellow-400/10 rounded-lg transition-all"
          >
            {note.pinned ? <PinOff className="w-3.5 h-3.5" /> : <Pin className="w-3.5 h-3.5" />}
          </button>
          <button
            id={`edit-note-${note._id}`}
            onClick={() => onEdit(note)}
            title="Edit"
            className="p-1.5 text-gray-500 hover:text-brand-400 hover:bg-brand-400/10 rounded-lg transition-all"
          >
            <Pencil className="w-3.5 h-3.5" />
          </button>
          <button
            id={`delete-note-${note._id}`}
            onClick={handleDeleteClick}
            title={confirmDelete ? 'Click again to confirm' : 'Delete'}
            className={`p-1.5 rounded-lg transition-all ${
              confirmDelete
                ? 'text-red-400 bg-red-400/20 animate-pulse'
                : 'text-gray-500 hover:text-red-400 hover:bg-red-400/10'
            }`}
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default NoteCard;
