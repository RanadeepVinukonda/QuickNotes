import { getNote, updateNote } from '../store/noteStore.js';
import chalk from 'chalk';

export function editNoteAction(id, options) {
  const existing = getNote(id);
  if (!existing) {
    console.log(chalk.red(`\u2717 Note not found: ${id}`));
    process.exit(1);
  }

  const partial = {};
  if (options.title !== undefined) partial.title = options.title;
  if (options.content !== undefined) partial.content = options.content;
  if (options.tags !== undefined) partial.tags = options.tags.split(',').map(t => t.trim()).filter(Boolean);

  if (Object.keys(partial).length === 0) {
    console.log(chalk.yellow('No fields to update.'));
    return;
  }

  updateNote(id, partial);
  console.log(chalk.green(`\u2713 Note updated: ${id}`));
}
