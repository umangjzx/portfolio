/** True when a URL points at a specific repository rather than a GitHub profile. */
export const isRepoLink = (url: string) => /^https:\/\/github\.com\/[^/]+\/[^/]+/.test(url);
