import { loadNotes } from '../store/noteStore.js';
import chalk from 'chalk';

export function listNotesAction(options) {
  const notes = loadNotes();
  if (notes.length === 0) {
    console.log(chalk.yellow('No notes found.'));
    return;
  }

  const filtered = options.tag
    ? notes.filter(n => n.tags.some(t => t.toLowerCase() === options.tag.toLowerCase()))
    : notes;

  if (filtered.length === 0) {
    console.log(chalk.yellow('No notes found.'));
    return;
  }

  filtered.sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));

  console.log(chalk.bold.cyan('ID        Title               Tags            Updated'));
  console.log(chalk.dim('------    -----------------   -------------   -------------------------'));

  for (const note of filtered) {
    const id = note.id.slice(0, 8).padEnd(8);
    const title = (note.title || '').slice(0, 19).padEnd(19);
    const tags = (note.tags || []).join(', ').slice(0, 14).padEnd(14);
    const updated = new Date(note.updatedAt).toLocaleString().padEnd(25);
    console.log(`${chalk.cyan(id)}  ${title}  ${chalk.blue(tags)}  ${chalk.gray(updated)}`);
  }
}
