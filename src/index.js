#!/usr/bin/env node

import { Command } from 'commander';

const program = new Command();

program
  .name('notes')
  .description('A note-taking CLI app with tagging and full-text search')
  .version('1.0.0');

program
  .command('add')
  .description('Create a new note')
  .requiredOption('--title <title>', 'Note title')
  .option('--content <content>', 'Note content', '')
  .option('--tags <tags>', 'Comma-separated tags', '')
  .action(async (options) => {
    const { addNoteAction } = await import('./commands/add.js');
    addNoteAction(options);
  });

program
  .command('list')
  .description('List all notes')
  .option('--tag <tag>', 'Filter by tag')
  .action(async (options) => {
    const { listNotesAction } = await import('./commands/list.js');
    listNotesAction(options);
  });

program
  .command('view <id>')
  .description('View a single note')
  .action(async (id) => {
    const { viewNoteAction } = await import('./commands/view.js');
    viewNoteAction(id);
  });

program
  .command('edit <id>')
  .description('Edit an existing note')
  .option('--title <title>', 'New title')
  .option('--content <content>', 'New content')
  .option('--tags <tags>', 'New comma-separated tags')
  .action(async (id, options) => {
    const { editNoteAction } = await import('./commands/edit.js');
    editNoteAction(id, options);
  });

program
  .command('delete <id>')
  .description('Delete a note')
  .option('--force', 'Skip confirmation')
  .action(async (id, options) => {
    const { deleteNoteAction } = await import('./commands/delete.js');
    deleteNoteAction(id, options);
  });

program
  .command('tags')
  .description('List all unique tags with note counts')
  .action(async () => {
    const { tagsAction } = await import('./commands/tags.js');
    tagsAction();
  });

program
  .command('search <query>')
  .description('Search notes by keyword')
  .action(async (query) => {
    const { searchAction } = await import('./commands/search.js');
    searchAction(query);
  });

program.parse(process.argv);
