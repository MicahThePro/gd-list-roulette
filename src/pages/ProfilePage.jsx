import { useEffect, useMemo, useState } from 'react'
import { fetchUserProfile, followUser, searchUsers, unfollowUser } from '../services/apiService'
import { censorText } from '../utils/censor'
import { getBadgeTextColor } from '../utils/profileBadges'
import { useTranslate } from '../i18n/useTranslate.js'
import { classes } from '../ui.js'

const PAGE_SIZE = 12

/* Rendered in the reader's own locale rather than a translated string: a date is
 * a number and a month name, not copy, and forcing it through the catalogue would
 * mean five hand-maintained date formats to keep in step with the browser. */
const formatWhen = (value, recentLabel) => {
  if (!value) return recentLabel
  const date = new Date(value)
  return Number.isNaN(date.getTime())
    ? recentLabel
    : date.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })
}

const sortRuns = (runs = []) => [...runs].sort((a, b) => new Date(b.createdAt ?? 0) - new Date(a.createdAt ?? 0))

export default function ProfilePage({ username, viewer, relationshipVersion, onRelationshipChange, onOpenProfile, onBack }) {
  const { t } = useTranslate()
  const [profile, setProfile] = useState(null)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const [query, setQuery] = useState(username || 'geometricalmike')
  const [searchResults, setSearchResults] = useState([])
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [totalUsers, setTotalUsers] = useState(0)
  const [runPage, setRunPage] = useState(1)
  const RUNS_PER_PAGE = 5

  useEffect(() => {
    setQuery(username || 'geometricalmike')
  }, [username])

  const loadProfile = async (nextUsername = query) => {
    try {
      setError('')
      const result = await fetchUserProfile(nextUsername || 'geometricalmike')
      setProfile(result)
    } catch (caught) {
      setError(caught?.message ?? t('profile.loadFailed'))
      setProfile(null)
    }
  }

  const loadSearch = async (nextQuery = query, nextPage = page) => {
    const trimmed = String(nextQuery ?? '').trim()
    const searchText = trimmed || 'geometricalmike'
    try {
      const result = await searchUsers(searchText, nextPage, PAGE_SIZE)
      setSearchResults(result.users ?? [])
      setTotalPages(Math.max(1, Number(result.totalPages ?? 1)))
      setTotalUsers(Number(result.total ?? 0))
    } catch (caught) {
      setSearchResults([])
      setTotalPages(1)
      setTotalUsers(0)
      setError(caught?.message ?? t('profile.searchFailed'))
    }
  }

  useEffect(() => {
    if (!query || query.trim() === '') {
      setPage(1)
      loadSearch('geometricalmike', 1)
      return
    }

    loadSearch(query, page)
  }, [query, page])

  useEffect(() => {
    loadProfile(username || 'geometricalmike')
  }, [username, relationshipVersion])

  const sortedRuns = useMemo(() => sortRuns(profile?.runs ?? []), [profile])
  const totalRunPages = Math.max(1, Math.ceil(sortedRuns.length / RUNS_PER_PAGE))
  const visibleRuns = sortedRuns.slice((runPage - 1) * RUNS_PER_PAGE, runPage * RUNS_PER_PAGE)

  useEffect(() => {
    setRunPage(1)
  }, [username])

  const onFollowToggle = async () => {
    if (!profile?.user?.username || busy) return
    setBusy(true)
    try {
      const result = await (profile.user.isFollowing ? unfollowUser(profile.user.username) : followUser(profile.user.username))
      const nextUser = {
        ...(profile.user ?? {}),
        ...(result.user?.user ?? {}),
        isFollowing: Boolean(result.following),
      }

      setProfile((current) => ({
        ...current,
        user: nextUser,
      }))

      setSearchResults((current) =>
        current.map((user) =>
          user.username === nextUser.username
            ? {
                ...user,
                followerCount: Number(nextUser.followerCount ?? user.followerCount ?? 0),
                followingCount: Number(nextUser.followingCount ?? user.followingCount ?? 0),
              }
            : user,
        ),
      )

      onRelationshipChange?.()
    } catch (caught) {
      setError(caught?.message ?? t('profile.relationshipFailed'))
    } finally {
      setBusy(false)
    }
  }

  const handleSearch = async (event) => {
    event.preventDefault()
    const next = query.trim() || 'geometricalmike'
    setPage(1)
    await loadProfile(next)
    onOpenProfile?.(next)
  }

  const handleUserCardClick = async (name) => {
    const next = String(name ?? '').trim() || 'geometricalmike'
    setQuery(next)
    setPage(1)
    await loadProfile(next)
    onOpenProfile?.(next)
  }

  return (
    <main className={classes('page-shell')}>
      <section className={classes('panel hero-panel hero-panel-wide')}>
        <header className={classes('board-page-bar')}>
          <div>
            <p className={classes('eyebrow')}>{t('profile.eyebrow')}</p>
            <h2>{t('profile.title')}</h2>
          </div>
          <button type="button" className={classes('secondary-button')} onClick={onBack}>
            {t('profile.backHome')}
          </button>
        </header>

        <form className={classes('setup-form')} onSubmit={handleSearch}>
          <label>
            {t('profile.searchUsers')}
            <input
              value={query}
              onChange={(event) => {
                setQuery(event.target.value)
                setPage(1)
              }}
              onBlur={() => {
                const next = query.trim() || 'geometricalmike'
                if (next !== query) setQuery(next)
              }}
              placeholder={t('profile.searchPlaceholder')}
            />
          </label>
          <div className={classes('action-row')}>
            <button type="submit" className={classes('primary-button')}>{t('profile.openProfile')}</button>
          </div>
        </form>

        {error && <div className={classes('validation-message')}>{error}</div>}

        {searchResults.length > 0 && (
          <div className={classes('user-results-wrap')}>
            <div className={classes('user-grid')}>
              {searchResults.map((user) => (
                <button
                  key={user.id}
                  type="button"
                  className={classes('user-card')}
                  onClick={() => handleUserCardClick(user.username)}
                >
                  <span className={classes('user-card-avatar')}>@</span>
                  <strong>{user.displayName || user.username}</strong>
                  <small>@{user.username}</small>
                  <span>{t('profile.followersSuffix', { count: user.followerCount })}</span>
                </button>
              ))}
            </div>

            {totalPages > 1 && (
              <div className={classes('pagination')} aria-label={t('profile.userPagesAria')}>
                {Array.from({ length: totalPages }, (_, index) => index + 1).map((num) => (
                  <button
                    key={num}
                    type="button"
                    className={num === page ? classes('page-button page-button-active') : classes('page-button')}
                    onClick={() => setPage(num)}
                  >
                    {num}
                  </button>
                ))}
              </div>
            )}

            <p className={classes('settings-note')}>
              {t('profile.matchingUsers', { count: totalUsers, page, total: totalPages })}
            </p>
          </div>
        )}

        {profile?.user && (
          <div className={classes('profile-card')}>
            <div className={classes('profile-header')}>
              <div className={classes('profile-identity')}>
                <span className={classes('profile-avatar')} aria-hidden="true">
                  {(profile.user.displayName || profile.user.username || '?').trim().charAt(0).toUpperCase()}
                </span>
                <div className={classes('profile-identity-copy')}>
                <p className={classes('eyebrow')}>{t('profile.player')}</p>
                <h3>{profile.user.displayName || profile.user.username}</h3>
                <p className={classes('account-handle')}>@{profile.user.username}</p>
                {profile.user.badges?.length > 0 && (
                  <div className={classes('profile-badges')} aria-label={t('profile.badgesAria')}>
                    {profile.user.badges.map((badge) => (
                      <span
                        className={classes('profile-badge')}
                        key={badge.id ?? `${badge.text}-${badge.color}`}
                        style={{ backgroundColor: badge.color, color: getBadgeTextColor(badge.color) }}
                      >
                        {badge.text}
                      </span>
                    ))}
                  </div>
                )}
                </div>
              </div>
              {viewer && viewer.username !== profile.user.username && (
                <button type="button" className={classes('primary-button')} onClick={onFollowToggle} disabled={busy}>
                  {profile.user.isFollowing ? t('profile.following') : t('profile.follow')}
                </button>
              )}
            </div>

            <div className={classes('profile-summary')}>
              <div><strong>{profile.user.followerCount}</strong><span>{t('profile.followers')}</span></div>
              <div><strong>{profile.user.followingCount}</strong><span>{t('profile.followingCount')}</span></div>
              <div><strong>{sortedRuns.length}</strong><span>{t('profile.acceptedRuns')}</span></div>
              <div>
                <strong>{formatWhen(profile.user.createdAt, t('common.recently'))}</strong>
                <span>{t('profile.joined')}</span>
              </div>
            </div>

            <div className={classes('leaderboard')}>
              <div className={classes('lb-tabs')}>
                <span className={classes('lb-filter lb-filter-active')}>{t('profile.acceptedGlobalRuns')}</span>
              </div>
              {sortedRuns.length === 0 ? (
                <p className={classes('lb-empty')}>{t('profile.noAcceptedRuns')}</p>
              ) : (
                <div className={classes('profile-run-panel')}>
                  {totalRunPages > 1 && (
                    <div className={classes('profile-run-nav')} aria-label={t('profile.runPagesAria')}>
                      <button
                        type="button"
                        className={classes('page-button')}
                        onClick={() => setRunPage((current) => Math.max(1, current - 1))}
                        disabled={runPage === 1}
                      >
                        ←
                      </button>
                      <span>{runPage} / {totalRunPages}</span>
                      <button
                        type="button"
                        className={classes('page-button')}
                        onClick={() => setRunPage((current) => Math.min(totalRunPages, current + 1))}
                        disabled={runPage === totalRunPages}
                      >
                        →
                      </button>
                    </div>
                  )}

                  <div className={classes('profile-run-slider')}>
                    {visibleRuns.map((entry, index) => {
                      const runNumber = (runPage - 1) * RUNS_PER_PAGE + index + 1

                      return (
                        <div key={entry.id} className={classes('profile-run-card')}>
                          <div className={classes('profile-run-score')}>{entry.score}%</div>
                          <div className={classes('profile-run-source')}>{censorText(entry.source)}</div>
                          <div className={classes('profile-run-meta')}>
                            {t('profile.runMeta', { passed: entry.passed, played: entry.roundsPlayed })}
                          </div>
                          <div className={classes('profile-run-number')}>#{runNumber}</div>
                        </div>
                      )
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </section>
    </main>
  )
}
