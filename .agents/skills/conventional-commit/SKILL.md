---
name: conventional-commit
description: Inspects git status and diffs to stage changes logically and create clean, atomic Conventional Commits. Use when the user asks to commit changes, generate a commit message, or split work into commits.
---

# Conventional Commit Workflow

Create clear, atomic git commits strictly following the [Conventional Commits 1.0.0](https://conventionalcommits.org) specification.

## 1. Inspect the Repository

- Run `git status`, `git diff`, and `git diff --staged` to understand all modified, added, and deleted files.
- Check `git log -n 5 --oneline` to match the repository's existing scope naming conventions and style.
- Never stage or commit secrets, `.env` files, credentials, or unintended build artifacts.

## 2. Group Into Atomic Commits

- If changes span unrelated concerns (e.g., a bug fix plus a refactor or dependency update), split them into separate logical commits.
- Stage only the files (or hunks) belonging to the current commit before committing.

## 3. Format the Commit Message

Use the structure:

```text
<type>[optional (<scope>)][optional !]: <description>

[optional body]

[optional footer(s)]
```

### Allowed Types

- `feat`: A new feature for the user or API
- `fix`: A bug fix
- `refactor`: Code change that neither fixes a bug nor adds a feature
- `perf`: Performance improvement
- `docs`: Documentation changes only
- `style`: Formatting, missing semicolons, whitespace (no logic changes)
- `test`: Adding or updating tests
- `build`: Build system or external dependency changes
- `ci`: CI/CD configuration and script changes
- `chore`: Routine maintenance or tooling updates
- `revert`: Reverts a previous commit

### Subject Line Rules

- Use imperative, present-tense mood (`add`, `fix`, `remove`, not `added` or `fixes`).
- Start with a lowercase letter after the colon and space.
- Keep the entire header at **72 characters or fewer**.
- Do not end the description with a period.
- Add `(<scope>)` when a clear module, package, or component applies (e.g., `feat(auth): add token refresh`).

### Body & Footers

- Include a body only when the _why_ or context is not obvious from the subject line; wrap lines at 72 characters.
- For breaking changes, append `!` before the colon (e.g., `feat(api)!: drop v1 endpoints`) **and/or** add a `BREAKING CHANGE: <explanation>` footer.
- Reference issues in footers when relevant (e.g., `Refs: #123` or `Closes: #123`).

## 4. Commit Safely

- Pass multi-line commit messages via `git commit -F - <<'EOF'` so formatting is preserved cleanly.
- Do **not** run `git push`, `git rebase`, `git reset --hard`, or amend pushed commits unless explicitly requested by the user.
- After committing, run `git status` and `git log -n 1` to confirm the result.
