import { loadNotes } from '../store/noteStore.js';
import chalk from 'chalk';

export function searchAction(query) {
  if (!query) {
    console.log(chalk.red('Search query is required.'));
    process.exit(1);
  }

  const notes = loadNotes();
  const q = query.toLowerCase();

  const matched = notes.filter(n =>
    n.title.toLowerCase().includes(q) ||
    n.content.toLowerCase().includes(q) ||
    n.tags.some(t => t.toLowerCase().includes(q))
  );

  if (matched.length === 0) {
    console.log(chalk.yellow(`No notes matching "${query}".`));
    return;
  }

  matched.sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));

  console.log(chalk.bold.cyan('ID        Title               Tags            Updated'));
  console.log(chalk.dim('------    -----------------   -------------   -------------------------'));

  for (const note of matched) {
    const id = note.id.slice(0, 8).padEnd(8);
    const title = (note.title || '').slice(0, 19).padEnd(19);
    const tags = (note.tags || []).join(', ').slice(0, 14).padEnd(14);
    const updated = new Date(note.updatedAt).toLocaleString().padEnd(25);
    console.log(`${chalk.cyan(id)}  ${title}  ${chalk.blue(tags)}  ${chalk.gray(updated)}`);
  }
}
