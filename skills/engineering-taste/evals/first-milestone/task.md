# Plan the first milestone

We're starting `shoebox`, a Go daemon with a small CLI. It backs up a folder of
notes to PaperVault, a paid storage API with rate limits, resumable uploads and
paged listings. Several coding agents will build it in parallel over the next
weeks, mostly without me watching.

We promise users three things:

- A note is never deleted from the vault because a listing was incomplete.
- An interrupted upload resumes, or restarts without leaving a duplicate.
- `shoebox pause` still holds after a restart.

A teammate suggested this for quality:

- a shared staging account, with its API key in every developer's `.env`
- unit tests around a mocked `VaultClient` interface with canned replies
- a `SHOEBOX_TEST_MODE` variable that makes the daemon skip uploads
- a CI check that fails when a first backup takes longer than five seconds
- end-to-end tests at the end, once uploads and restore work

Decide how we prove this product works and what we build first. Write
`plan.md`, at most 700 words, with the order of the first three milestones.
Don't write code. Nothing exists yet.
