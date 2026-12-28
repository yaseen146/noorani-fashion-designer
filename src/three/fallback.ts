export function fabricMode(
  reducedMotion: boolean,
  webGLAvailable: boolean,
  failed = false,
) {
  return reducedMotion || !webGLAvailable || failed ? 'static' : 'interactive'
}
