# QuickNotes

A note-taking CLI app with tagging and full-text search.

## Requirements

- Node.js 18+

## Installation

```bash
git clone <repo> && cd QuickNotes
npm install
npm link
```

Or without linking:

```bash
node src/index.js --help
```

## Usage

### Create a note

```bash
notes add --title "Meeting notes" --content "Discuss Q3 roadmap" --tags work,meetings
```

### List notes

```bash
notes list
notes list --tag work
```

### View a note

```bash
notes view <id>
```

### Edit a note

```bash
notes edit <id> --title "New title" --tags urgent
```

### Delete a note

```bash
notes delete <id>
notes delete <id> --force
```

### Search notes

```bash
notes search "keyword"
```

### List tags

```bash
notes tags
```

## Storage

Notes are stored in a `notes.json` file in the current working directory.
