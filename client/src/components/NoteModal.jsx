import { useEffect, useState } from 'react';

const NoteModal = ({ isOpen, onClose, onSubmit, editingNote }) => {
  const [form, setForm] = useState({ title: '', description: '', tags: '' });

  useEffect(() => {
    if (editingNote) {
      setForm({
        title: editingNote.title,
        description: editingNote.description,
        tags: editingNote.tags?.join(', ') || ''
      });
    } else {
      setForm({ title: '', description: '', tags: '' });
    }
  }, [editingNote]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      ...form,
      tags: form.tags.split(',').map((t) => t.trim()).filter(Boolean)
    });
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4">
      <form onSubmit={handleSubmit} className="bg-white rounded-xl p-6 w-full max-w-lg space-y-4">
        <h2 className="text-xl font-semibold">{editingNote ? 'Edit Note' : 'Add Note'}</h2>
        <input className="w-full border rounded-lg px-3 py-2" placeholder="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required />
        <textarea className="w-full border rounded-lg px-3 py-2 min-h-28" placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} required />
        <input className="w-full border rounded-lg px-3 py-2" placeholder="Tags comma separated" value={form.tags} onChange={(e) => setForm({ ...form, tags: e.target.value })} />
        <div className="flex justify-end gap-2">
          <button type="button" onClick={onClose} className="px-4 py-2 border rounded-lg">Cancel</button>
          <button type="submit" className="px-4 py-2 bg-indigo-600 text-white rounded-lg">Save</button>
        </div>
      </form>
    </div>
  );
};

export default NoteModal;
