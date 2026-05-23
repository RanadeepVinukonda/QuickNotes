import { addNote } from '../store/noteStore.js';
import chalk from 'chalk';

export function addNoteAction(options) {
  const note = addNote(options);
  console.log(chalk.green(`\u2713 Note created: ${note.id}`));
}
