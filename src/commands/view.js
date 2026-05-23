import { getNote } from '../store/noteStore.js';
import chalk from 'chalk';

export function viewNoteAction(id) {
  const note = getNote(id);
  if (!note) {
    console.log(chalk.red(`\u2717 Note not found: ${id}`));
    process.exit(1);
  }

  console.log(chalk.bold.white(note.title));
  console.log('');
  console.log(note.content);
  console.log('');
  if (note.tags.length > 0) {
    console.log(chalk.blue(note.tags.map(t => `#${t}`).join(' ')));
    console.log('');
  }
  console.log(chalk.gray(`Created: ${new Date(note.createdAt).toLocaleString()}`));
  console.log(chalk.gray(`Updated: ${new Date(note.updatedAt).toLocaleString()}`));
  console.log(chalk.dim(`ID: ${note.id}`));
}
