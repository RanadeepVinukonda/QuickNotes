import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { randomUUID } from 'node:crypto';
import { join, dirname } from 'node:path';

const NOTES_FILE = 'notes.json';

function getNotesPath() {
  return join(process.cwd(), NOTES_FILE);
}

export function loadNotes() {
  const path = getNotesPath();
  if (!existsSync(path)) return [];
  try {
    const raw = readFileSync(path, 'utf-8');
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

export function saveNotes(notes) {
  const path = getNotesPath();
  writeFileSync(path, JSON.stringify(notes, null, 2), 'utf-8');
}

export function addNote({ title, content, tags }) {
  const notes = loadNotes();
  const note = {
    id: randomUUID(),
    title,
    content: content || '',
    tags: tags ? tags.split(',').map(t => t.trim()).filter(Boolean) : [],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  notes.push(note);
  saveNotes(notes);
  return note;
}

export function updateNote(id, partial) {
  const notes = loadNotes();
  const idx = findNoteIndex(notes, id);
  if (idx === -1) return null;
  const note = notes[idx];
  if (partial.title !== undefined) note.title = partial.title;
  if (partial.content !== undefined) note.content = partial.content;
  if (partial.tags !== undefined) note.tags = partial.tags;
  note.updatedAt = new Date().toISOString();
  saveNotes(notes);
  return note;
}

export function deleteNote(id) {
  const notes = loadNotes();
  const idx = findNoteIndex(notes, id);
  if (idx === -1) return null;
  const removed = notes.splice(idx, 1)[0];
  saveNotes(notes);
  return removed;
}

export function getNote(id) {
  const notes = loadNotes();
  const idx = findNoteIndex(notes, id);
  return idx === -1 ? null : notes[idx];
}

function findNoteIndex(notes, id) {
  return notes.findIndex(n => n.id === id || n.id.startsWith(id));
}
