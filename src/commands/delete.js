import { getNote, deleteNote } from '../store/noteStore.js';
import chalk from 'chalk';
import { createInterface } from 'node:readline';

export function deleteNoteAction(id, options) {
  const note = getNote(id);
  if (!note) {
    console.log(chalk.red(`\u2717 Note not found: ${id}`));
    process.exit(1);
  }

  if (options.force) {
    deleteNote(id);
    console.log(chalk.green(`\u2713 Note deleted: ${id}`));
    return;
  }

  const rl = createInterface({ input: process.stdin, output: process.stdout });
  rl.question(`Delete note "${note.title}"? (y/N) `, (answer) => {
    rl.close();
    if (answer.toLowerCase() === 'y' || answer.toLowerCase() === 'yes') {
      deleteNote(id);
      console.log(chalk.green(`\u2713 Note deleted: ${id}`));
    } else {
      console.log(chalk.yellow('Deletion cancelled.'));
    }
  });
}
