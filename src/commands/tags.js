import { loadNotes } from '../store/noteStore.js';
import chalk from 'chalk';

export function tagsAction() {
  const notes = loadNotes();
  const tagCount = new Map();

  for (const note of notes) {
    for (const tag of note.tags) {
      tagCount.set(tag, (tagCount.get(tag) || 0) + 1);
    }
  }

  if (tagCount.size === 0) {
    console.log(chalk.yellow('No tags found.'));
    return;
  }

  const sorted = [...tagCount.entries()].sort((a, b) => a[0].localeCompare(b[0]));
  console.log(chalk.bold.cyan('Tag                Notes'));
  console.log(chalk.dim('----------------   -----'));
  for (const [tag, count] of sorted) {
    console.log(`${chalk.blue(tag.padEnd(18))} ${count}`);
  }
}
