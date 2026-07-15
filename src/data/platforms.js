// Platform constraint definitions.
// Every rule the composer enforces is derived from this table —
// add a platform here and the whole UI (chips, gauges, previews) picks it up.

export const PLATFORMS = [
  {
    id: 'x',
    name: 'X',
    handle: '@you',
    color: '#0F0F10',
    tint: '#F1F1F2',
    limit: 280,
    hashtagWarn: 2,
    requiresMedia: false,
    maxMedia: 4,
    engagementNote: null,
    initials: 'X',
  },
  {
    id: 'instagram',
    name: 'Instagram',
    handle: 'you',
    color: '#C1315C',
    gradient: 'linear-gradient(135deg,#4F5BD5,#962FBF,#D62976,#FA7E1E,#FEDA75)',
    tint: '#FBEEF2',
    limit: 2200,
    hashtagWarn: 30,
    requiresMedia: true,
    maxMedia: 10,
    engagementNote: null,
    initials: 'IG',
  },
  {
    id: 'linkedin',
    name: 'LinkedIn',
    handle: 'You · Your headline',
    color: '#0A66C2',
    tint: '#EAF3FC',
    limit: 3000,
    hashtagWarn: 5,
    requiresMedia: false,
    maxMedia: 9,
    engagementNote: null,
    initials: 'in',
  },
  {
    id: 'facebook',
    name: 'Facebook',
    handle: 'You',
    color: '#1877F2',
    tint: '#EAF1FE',
    limit: 63206,
    hashtagWarn: 2,
    requiresMedia: false,
    maxMedia: 10,
    // Facebook has no hard limit worth gauging, but shorter posts measurably
    // perform better — this is a soft, non-blocking warning threshold.
    softLimit: 477,
    engagementNote: 'Posts under 477 characters tend to see more engagement.',
    initials: 'f',
  },
]

export const getPlatform = (id) => PLATFORMS.find((p) => p.id === id)

export function countHashtags(text) {
  return (text.match(/#[\w]+/g) || []).length
}

export function countMentions(text) {
  return (text.match(/@[\w]+/g) || []).length
}

// Returns { errors: [], warnings: [] } for one platform given the draft state.
export function validateForPlatform(platform, { text, mediaCount }) {
  const errors = []
  const warnings = []
  const len = text.length
  const hashtags = countHashtags(text)

  if (len === 0) {
    errors.push('Add some text before publishing.')
  }
  if (len > platform.limit) {
    errors.push(`${len - platform.limit} characters over the ${platform.limit.toLocaleString()} limit.`)
  }
  if (platform.softLimit && len > platform.softLimit && len <= platform.limit) {
    warnings.push(platform.engagementNote)
  }
  if (platform.requiresMedia && mediaCount === 0) {
    errors.push(`${platform.name} posts need at least one image or video.`)
  }
  if (hashtags > platform.hashtagWarn) {
    warnings.push(`${hashtags} hashtags is more than the ${platform.hashtagWarn} recommended for ${platform.name}.`)
  }
  if (mediaCount > platform.maxMedia) {
    errors.push(`${platform.name} allows up to ${platform.maxMedia} attachments.`)
  }

  return { errors, warnings }
}