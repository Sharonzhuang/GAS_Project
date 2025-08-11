# 學員活動登記表單

讓學員能進到連結登記查詢取消異動活動

## Quick Start

1. **Read CLAUDE.md first** - Contains essential rules for Claude Code
2. Follow the pre-task compliance checklist before starting any work
3. Use proper module structure under `src/`
4. Commit after every completed task

## Simple Project Structure

```
src/           # Google Apps Script source code
tests/         # Test files
docs/          # Documentation
output/        # Generated output files
```

## Development Guidelines

- **Always search first** before creating new files
- **Extend existing** functionality rather than duplicating  
- **Use Task agents** for operations >30 seconds
- **Single source of truth** for all functionality
- **Language-agnostic structure** - works with Google Apps Script
- **Scalable** - start simple, grow as needed

## Google Apps Script Setup

1. Create your Google Apps Script project at https://script.google.com
2. Enable Google Apps Script API in Google Cloud Console
3. Install clasp: `npm install -g @google/clasp`
4. Login: `clasp login`
5. Clone or push your project