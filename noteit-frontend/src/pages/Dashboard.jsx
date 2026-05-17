import { useState, useEffect, useCallback, useRef } from 'react';
import {
  Plus, Search, LogOut, StickyNote, X, SortAsc, SortDesc, Loader2,
} from 'lucide-react';
import { toast } from 'react-hot-toast';
import { getNotes, createNote, updateNote, deleteNote } from '../api/api';
import { useAuth } from '../context/AuthContext';
import NoteCard from '../components/NoteCard';
import NoteModal from '../components/NoteModal';

const Dashboard = () => {
  const { user, logout } = useAuth();
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalLoading, setModalLoading] = useState(false);
  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [sortAsc, setSortAsc] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingNote, setEditingNote] = useState(null);
  const debounceRef = useRef(null);

  // Debounce search
  useEffect(() => {
    clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => setDebouncedSearch(search), 400);
    return () => clearTimeout(debounceRef.current);
  }, [search]);

  const fetchNotes = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await getNotes(debouncedSearch);
      setNotes(data);
    } catch {
      toast.error('Failed to load notes');
    } finally {
      setLoading(false);
    }
  }, [debouncedSearch]);

  useEffect(() => {
    fetchNotes();
  }, [fetchNotes]);

  const openCreate = () => {
    setEditingNote(null);
    setIsModalOpen(true);
  };

  const openEdit = (note) => {
    setEditingNote(note);
    setIsModalOpen(true);
  };

  const handleSave = async (formData) => {
    setModalLoading(true);
    try {
      if (editingNote) {
        const { data } = await updateNote(editingNote._id, formData);
        setNotes((prev) => prev.map((n) => (n._id === data._id ? data : n)));
        toast.success('Note updated!');
      } else {
        const { data } = await createNote(formData);
        setNotes((prev) => [data, ...prev]);
        toast.success('Note created!');
      }
      setIsModalOpen(false);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to save note');
    } finally {
      setModalLoading(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteNote(id);
      setNotes((prev) => prev.filter((n) => n._id !== id));
      toast.success('Note deleted');
    } catch {
      toast.error('Failed to delete note');
    }
  };

  const handleTogglePin = async (note) => {
    try {
      const { data } = await updateNote(note._id, { pinned: !note.pinned });
      setNotes((prev) => prev.map((n) => (n._id === data._id ? data : n)));
      toast.success(data.pinned ? 'Note pinned' : 'Note unpinned');
    } catch {
      toast.error('Failed to update note');
    }
  };

  const handleLogout = () => {
    logout();
    toast.success('Signed out successfully');
  };

  // Sort notes
  const displayedNotes = [...notes].sort((a, b) => {
    const dateA = new Date(a.updatedAt);
    const dateB = new Date(b.updatedAt);
    return sortAsc ? dateA - dateB : dateB - dateA;
  });

  const pinnedNotes = displayedNotes.filter((n) => n.pinned);
  const unpinnedNotes = displayedNotes.filter((n) => !n.pinned);

  return (
    <div className="min-h-screen bg-gray-950">
      {/* Ambient background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-64 bg-brand-600/5 rounded-full blur-3xl" />
      </div>

      {/* Navbar */}
      <nav className="sticky top-0 z-30 glass border-b border-gray-800/50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          {/* Logo */}
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-brand-500/20 rounded-lg flex items-center justify-center ring-1 ring-brand-500/30">
              <StickyNote className="w-4 h-4 text-brand-400" />
            </div>
            <span className="font-bold text-white text-lg tracking-tight">NoteIt</span>
          </div>

          {/* Search */}
          <div className="flex-1 max-w-md relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
            <input
              id="search-input"
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search notes..."
              className="input-field pl-9 pr-9 py-2 text-sm"
            />
            {search && (
              <button
                onClick={() => setSearch('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Right actions */}
          <div className="flex items-center gap-2">
            <div className="hidden sm:flex items-center gap-2 text-sm text-gray-400">
              <div className="w-7 h-7 bg-brand-500/20 rounded-full flex items-center justify-center text-brand-400 font-semibold text-xs ring-1 ring-brand-500/30">
                {user?.name?.charAt(0).toUpperCase()}
              </div>
              <span className="font-medium text-gray-300">{user?.name}</span>
            </div>
            <button
              id="logout-btn"
              onClick={handleLogout}
              title="Sign out"
              className="p-2 text-gray-500 hover:text-gray-300 hover:bg-gray-800 rounded-lg transition-all"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </nav>

      {/* Main content */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        {/* Toolbar */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-white">My Notes</h1>
            <p className="text-gray-500 text-sm mt-0.5">
              {notes.length === 0 ? 'No notes yet' : `${notes.length} note${notes.length !== 1 ? 's' : ''}`}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              id="sort-btn"
              onClick={() => setSortAsc(!sortAsc)}
              title={sortAsc ? 'Newest first' : 'Oldest first'}
              className="p-2 text-gray-500 hover:text-gray-300 hover:bg-gray-800 rounded-lg transition-all"
            >
              {sortAsc ? <SortAsc className="w-4 h-4" /> : <SortDesc className="w-4 h-4" />}
            </button>
            <button
              id="create-note-btn"
              onClick={openCreate}
              className="btn-primary"
            >
              <Plus className="w-4 h-4" />
              New Note
            </button>
          </div>
        </div>

        {/* Loading state */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-24 gap-3">
            <Loader2 className="w-8 h-8 text-brand-500 animate-spin" />
            <p className="text-gray-500 text-sm">Loading notes...</p>
          </div>
        ) : notes.length === 0 ? (
          /* Empty state */
          <div className="flex flex-col items-center justify-center py-24 gap-4 animate-fade-in">
            <div className="w-20 h-20 bg-gray-900 rounded-2xl flex items-center justify-center ring-1 ring-gray-800">
              <StickyNote className="w-10 h-10 text-gray-600" />
            </div>
            <div className="text-center">
              <h2 className="text-lg font-semibold text-gray-300">
                {search ? 'No notes found' : 'No notes yet'}
              </h2>
              <p className="text-gray-500 text-sm mt-1">
                {search
                  ? `No results for "${search}"`
                  : 'Create your first note to get started'}
              </p>
            </div>
            {!search && (
              <button onClick={openCreate} className="btn-primary">
                <Plus className="w-4 h-4" />
                Create your first note
              </button>
            )}
          </div>
        ) : (
          <div className="space-y-6">
            {/* Pinned notes */}
            {pinnedNotes.length > 0 && (
              <div>
                <h2 className="text-xs font-semibold text-gray-500 uppercase tracking-widest mb-3">
                  📌 Pinned
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                  {pinnedNotes.map((note) => (
                    <NoteCard
                      key={note._id}
                      note={note}
                      onEdit={openEdit}
                      onDelete={handleDelete}
                      onTogglePin={handleTogglePin}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Other notes */}
            {unpinnedNotes.length > 0 && (
              <div>
                {pinnedNotes.length > 0 && (
                  <h2 className="text-xs font-semibold text-gray-500 uppercase tracking-widest mb-3">
                    All Notes
                  </h2>
                )}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                  {unpinnedNotes.map((note) => (
                    <NoteCard
                      key={note._id}
                      note={note}
                      onEdit={openEdit}
                      onDelete={handleDelete}
                      onTogglePin={handleTogglePin}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </main>

      {/* Note Modal */}
      <NoteModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSave}
        note={editingNote}
        loading={modalLoading}
      />
    </div>
  );
};

export default Dashboard;
