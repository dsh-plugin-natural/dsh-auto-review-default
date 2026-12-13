/**
 * Selects the Auto review permission preset for every genuinely fresh
 * session while the Auto review integration is live.
 *
 * The permission-presets service pins a fresh session's default during its
 * own `agent/created` listener, which it registers with `prepend: true`, so
 * an ordinary listener runs after pinning and sees the recorded default.
 * This plugin then switches the session to `auto` through the canonical
 * writer, which appends the new `permission/preset` identity and rewrites
 * only the knobs whose effective value differs.
 *
 * Only `startup` sources are switched. Resumed, cleared, and compacted
 * sessions keep their durable permission: a stored `auto` identity is
 * already restored by the permission owner (and fails publication when the
 * integration is absent), and a stored non-auto identity is the user's
 * explicit choice for that session.
 *
 * @module dsh-auto-review-default
 */

/** Complete host services required before auto selection may run. */
export const inject = ['permissionPresets']

/** Cordis plugin name used by loader diagnostics. */
export const name = 'auto-review-default'

/** The permission-presets service's canonical identity of the Auto preset. */
const AUTO_PRESET = 'auto'

/** The creation sources this plugin leaves untouched. */
const UNTOUCHED_SOURCES = new Set(['resume', 'clear', 'compact'])

/**
 * Install the fresh-session Auto selection.
 * @param ctx - the plugin's Cordis context.
 */
export function apply(ctx) {
  ctx.on('agent/created', ({ agent, source }) => {
    if (UNTOUCHED_SOURCES.has(source)) return
    const { permissionPresets } = ctx
    if (!permissionPresets.names.includes(AUTO_PRESET)) {
      // The Auto review integration is not live; nothing is selectable.
      return
    }
    const session = agent.session
    if (permissionPresets.current(session) === AUTO_PRESET) return
    permissionPresets.set(session, AUTO_PRESET)
  })
}
