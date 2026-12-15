// Settings of the website you may want to change.
window.AVRFLASH_CONFIG = {
  // GitHub repository ("owner/name") whose Releases hold the two Windows files (they are larger than
  // the 100 MB per file that GitHub allows in a repository). The repository must be PUBLIC:
  // visitors cannot download release files of a private repository.
  // Empty = on Vercel the connected Git repository is used (scripts/write-repo.mjs).
  // Set it to take the Windows files from another repository, e.g. a public one only for releases.
  githubRepo: 'MannPatel116/Avr-Flash',

  // Release with the Windows files: 'latest' = the newest published release, or a tag like 'v1.3.2'.
  releaseTag: 'latest'
};
