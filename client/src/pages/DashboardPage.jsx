import { useEffect, useMemo, useState } from 'react';
import api from '../services/api';
import NoteCard from '../components/NoteCard';
import NoteModal from '../components/NoteModal';

const DashboardPage = () => {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [tagFilter, setTagFilter] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingNote, setEditingNote] = useState(null);

  const fetchNotes = async () => {
    setLoading(true);
    try {
      const { data } = await api.get('/notes', { params: { search, tag: tagFilter } });
      setNotes(data);
      setError('');
    } catch {
      setError('Could not load notes');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchNotes(); }, [search, tagFilter]);

  const tags = useMemo(() => [...new Set(notes.flatMap((n) => n.tags || []))], [notes]);

  const handleSaveNote = async (payload) => {
    try {
      if (editingNote) await api.put(`/notes/${editingNote._id}`, payload);
      else await api.post('/notes', payload);
      setIsModalOpen(false);
      setEditingNote(null);
      fetchNotes();
    } catch {
      setError('Failed to save note');
    }
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/notes/${id}`);
      fetchNotes();
    } catch {
      setError('Failed to delete note');
    }
  };

  return (
    <div className="max-w-6xl mx-auto p-4 space-y-4">
      <div className="flex flex-col md:flex-row gap-3">
        <input className="border rounded-lg px-3 py-2 flex-1" placeholder="Search notes..." value={search} onChange={(e) => setSearch(e.target.value)} />
        <select className="border rounded-lg px-3 py-2" value={tagFilter} onChange={(e) => setTagFilter(e.target.value)}>
          <option value="">All Tags</option>{tags.map((tag) => <option key={tag} value={tag}>{tag}</option>)}
        </select>
        <button onClick={() => { setEditingNote(null); setIsModalOpen(true); }} className="bg-indigo-600 text-white px-4 py-2 rounded-lg">+ Add Note</button>
      </div>
      {error && <p className="text-red-500">{error}</p>}
      {loading ? <p>Loading notes...</p> : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {notes.map((note) => <NoteCard key={note._id} note={note} onEdit={(n) => { setEditingNote(n); setIsModalOpen(true); }} onDelete={handleDelete} />)}
        </div>
      )}
      {!loading && notes.length === 0 && <p className="text-slate-500">No notes found.</p>}
      <NoteModal isOpen={isModalOpen} editingNote={editingNote} onSubmit={handleSaveNote} onClose={() => { setEditingNote(null); setIsModalOpen(false); }} />
    </div>
  );
};

export default DashboardPage;
