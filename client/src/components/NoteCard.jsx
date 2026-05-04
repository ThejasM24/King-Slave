const NoteCard = ({ note, onEdit, onDelete }) => (
  <div className="bg-white rounded-xl shadow p-4 flex flex-col gap-2">
    <h3 className="font-semibold text-lg">{note.title}</h3>
    <p className="text-slate-600 whitespace-pre-wrap">{note.description}</p>
    {note.tags?.length > 0 && (
      <div className="flex flex-wrap gap-2">
        {note.tags.map((tag) => (
          <span key={tag} className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full">#{tag}</span>
        ))}
      </div>
    )}
    <p className="text-xs text-slate-400">Updated: {new Date(note.updatedAt).toLocaleString()}</p>
    <div className="flex gap-2">
      <button onClick={() => onEdit(note)} className="bg-indigo-500 text-white px-3 py-1 rounded-md">Edit</button>
      <button onClick={() => onDelete(note._id)} className="bg-red-500 text-white px-3 py-1 rounded-md">Delete</button>
    </div>
  </div>
);

export default NoteCard;
