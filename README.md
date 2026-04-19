# CodeLedger

CodeLedger is a Git-inspired version control system built from scratch using Node.js and AWS S3. It demonstrates how core version control concepts such as staging, committing, pushing, pulling, and restoring state can be implemented without relying on Git internally.

## Overview

This project replicates the fundamental workflow of a version control system:

- Files are added to a staging area
- Commits create snapshots of the current state
- Commits are stored locally and can be pushed to AWS S3
- Data can be pulled back from S3
- The working directory can be restored to a previous commit

The goal of this project is to understand how systems like Git manage file history and synchronization.

## Features

- Add files to a staging area
- Create commits with unique identifiers
- Store commit metadata (message and timestamp)
- Push commits to AWS S3
- Pull commits from S3 to local storage
- Restore (revert) project state to a specific commit
- Avoid duplicate uploads using commit tracking

## Tech Stack

- Node.js
- AWS S3
- JavaScript (CommonJS)
- File System (fs module)

## Project Structure

```text
.Git/
 ├── staging/
 ├── commits/
 └── pushed.json

backend/
frontend/
README.md
```

- `.Git/staging` stores files before committing
- `.Git/commits` stores snapshots of each commit
- `.Git/pushed.json` tracks already pushed commits

## How It Works

1. Files are copied into the staging directory.
2. A commit generates a unique ID and stores all staged files.
3. Each commit contains:
   - Files snapshot
   - `commit.json` (metadata)

4. Push uploads commits to S3 under:

   ```
   commits/<commit-id>/
   ```

5. Pull downloads commit data from S3 into local storage.
6. Revert restores files from a selected commit to the working directory.

## Commands

### Add file to staging

```bash
node index.js add <file>
```

### Commit changes

```bash
node index.js commit "commit message"
```

### Push commits to S3

```bash
node index.js push
```

### Pull commits from S3

```bash
node index.js pull
```

### Revert to a specific commit

```bash
node index.js revert <commit-id>
```

## Environment Setup

Create a `.env` file in the backend directory:

```env
AWS_ACCESS_KEY_ID=your_access_key
AWS_SECRET_ACCESS_KEY=your_secret_key
```

Ensure that:

- The AWS region is configured correctly
- The S3 bucket name is set in the configuration

## Limitations

- No branching support
- No commit hashing (UUID-based instead of SHA)
- No conflict resolution
- No diff-based storage (full file copies per commit)
- Limited handling of nested directories in earlier versions

## Future Improvements

- Implement SHA-based content hashing
- Add branch and merge support
- Optimize storage using delta encoding
- Implement a full checkout system
- Improve performance with parallel uploads
- Add CLI enhancements

## Learning Outcomes

This project demonstrates:

- Internal working principles of version control systems
- File system manipulation in Node.js
- Integration with cloud storage (AWS S3)
- Designing scalable backend workflows

## License

This project is intended for educational purposes.
