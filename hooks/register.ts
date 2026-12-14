import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Dark mode only: a soft, low-glare chalkboard green.
// Lower contrast than v1 (dimmer, warmer chalk text on a slightly lifted board),
// and muted accents. Light mode is left as the app's own.
const { theme, problems } = makeColors({
  label: 'Chalkboard (soft)',
  dark: {
    roles: { accent: '#86a9c7', danger: '#cf8a80', success: '#9cc08a', warning: '#d6bf7e', pro: '#b49fc6' },
    gray: {
      anchors: {
        'surface-0': '#24332b',
        'surface-1': '#283830',
        'surface-2': '#2d3e35',
        'surface-3': '#30423a',
        'text-primary': '#d3dbcf',
        'text-secondary': '#b8c3b8',
        'text-muted': '#9aaa9d',
      },
    },
  },
})

const LOOK: ThemeSetArgs = { colors: theme }

// Roomier lines are easier to read for long stretches.
const STYLE: ThemeSetArgs['style'] = {
  Text: { fontSize: 15, lineHeight: 25 },
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    const unpainted = problems.find(line => line.startsWith("Desktop won't paint"))

    if (unpainted !== undefined) {
      $.ui.toast(unpainted)
    }

    let set
    try {
      set = await $.theme.set({ ...LOOK, style: STYLE })
    } catch (error) {
      $.ui.log(String(error))
      set = await $.theme.set(LOOK)
    }

    if (!set.isDrawn) {
      $.ui.status(set.reason)
    }

    return next(e)
  })
}
