import { queryOptions, useQuery } from '@tanstack/react-query'

/** Public GitHub repo, from VITE_GITHUB_REPO_URL. Drives the header Star button, footer/about links and the sponsors star stat. */
export const REPO_URL = (import.meta.env.VITE_GITHUB_REPO_URL || 'https://github.com/lokidotdev/oxyn').replace(/\/+$/, '')

const REPO_API_URL = REPO_URL.replace('https://github.com/', 'https://api.github.com/repos/')

/** Live star count straight from the GitHub API. One request shared by every caller. */
export const starCountQuery = queryOptions({
  queryKey: ['github-stars'],
  queryFn: async ({ signal }) => {
    const r = await fetch(REPO_API_URL, { signal, headers: { Accept: 'application/vnd.github+json' } })
    if (!r.ok) return null
    const d = (await r.json()) as { stargazers_count?: number }
    return typeof d.stargazers_count === 'number' ? d.stargazers_count : null
  },
  staleTime: 5 * 60_000,
  retry: false,
})

export function useStarCount() {
  return useQuery(starCountQuery).data ?? null
}
