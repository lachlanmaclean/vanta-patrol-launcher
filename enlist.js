// Points every Enlist button at the launcher in the newest release that has one.
// Without this (or if GitHub can't be reached) the buttons use GitHub's latest-download link.
(async () => {
  try {
    const res = await fetch('https://api.github.com/repos/lachlanmaclean/vanta-patrol-launcher/releases?per_page=30');
    if (!res.ok) return;
    // GitHub doesn't always list releases newest first, so sort by publish date.
    const releases = (await res.json()).sort((a, b) => String(b.published_at).localeCompare(String(a.published_at)));
    for (const release of releases) {
      if (release.draft || release.prerelease) continue;
      const file = ['VantaPatrolSetup.exe', 'VantaPatrolLauncher.exe']
        .map(name => release.assets.find(a => a.name === name))
        .find(Boolean);
      if (file && file.browser_download_url.startsWith('https://github.com/')) {
        document.querySelectorAll('[data-enlist]').forEach(a => { a.href = file.browser_download_url; });
        return;
      }
    }
  } catch { /* keep the releases page link */ }
})();
