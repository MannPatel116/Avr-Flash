// Settings of the website you may want to change.
window.AVRFLASH_CONFIG = {
  // GitHub repository ("owner/name") whose Releases hold the two Windows files (they are larger than
  // the 100 MB per file that GitHub and Vercel allow in a repository / deployment).
  // On Vercel this is filled in automatically from the connected Git repository
  // (scripts/write-repo.mjs) - set it here only if you host the website somewhere else.
  githubRepo: '',

  // Release with the Windows files: 'latest' = the newest published release, or a tag like 'v1.3.2'.
  releaseTag: 'latest'
};
