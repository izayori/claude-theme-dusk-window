import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'
import { SCENE } from './scene'

const { theme, problems } = makeColors({
  label: '黄昏窗边',
  only: 'dark',
  roles: { accent: '#e07645', danger: '#d9534a', success: '#8aa85a', warning: '#e0a24a', pro: '#c98aa0' },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#17100d',
        'surface-1': '#1e1511',
        'surface-2': '#241812',
        'surface-3': '#291b15',
        'text-primary': '#f7ebe0',
        'text-secondary': '#e0cebf',
        'text-muted': '#c6b1a0',
      },
    },
  },
})

export const PROBLEMS = problems

const BASE: ThemeSetArgs = {
  colors: theme,
  backdrop: { scene: 'dusk', glass: { blur: 0, tint: '#17100d', opacity: 0.4 } },
}

const LOOK: ThemeSetArgs = {
  ...BASE,
  style: {
    Heading: { fontFamily: ['serif'], fontWeight: 'semibold' },
    UserMessage: {
      color: '#f9ece1',
      backgroundColor: '#5a2e1f',
      borderColor: '#a3583a',
      borderWidth: 1,
      radius: [18, 18, 4, 18],
      paddingX: 16,
      paddingY: 9,
    },
  },
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    const unpainted = problems.find(line => line.startsWith("Desktop won't paint"))

    if (unpainted !== undefined) {
      $.ui.toast(unpainted)
    }

    try {
      await $.theme.set(LOOK)
    } catch (error) {
      // 旧版本不认识 style，去掉它再设一次
      $.ui.log(String(error))
      await $.theme.set(BASE)
    }

    return next(e)
  })

  on('ui.render', { component: 'Backdrop' }, ($, e, next) => {
    if (e.surface !== 'desktop' && e.surface !== 'mobile') {
      return next(e)
    }

    if (e.props.plugin !== 'dusk-window') {
      return next(e)
    }

    const { Svg } = $.ui.resolve(e)

    return <Svg source={SCENE} alt="橙色长发的角色坐在黄昏的窗台上，膝上摊着笔记，抬眼望向左侧" isInteractive />
  })
}
