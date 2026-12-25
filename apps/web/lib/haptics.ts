function vibrate(pattern: number | number[]) {
  if (typeof window === 'undefined' || !('vibrate' in navigator)) return
  try {
    navigator.vibrate(pattern)
  } catch {
    // Ignore vibration errors on unsupported or restricted browsers
  }
}

/**
 * Native Mobile POS Haptic Feedback Engine
 * Gracefully vibrates supported mobile devices & tablets for physical confirmation.
 */
export const posHaptics = {
  /** Short crisp tick when a QR code or barcode is recognized */
  scan: () => vibrate(25),

  /** Double confirmation pulse when points are successfully awarded */
  pointsIssued: () => vibrate([35, 40, 55]),

  /** Celebratory rhythm pulse when a customer redeems a reward or perk */
  rewardClaimed: () => vibrate([45, 60, 75, 60, 110]),

  /** Heavy warning buzz on error or store mismatch */
  error: () => vibrate([100, 50, 100]),

  /** Gentle tactile click for keypads and toggles */
  tap: () => vibrate(12),
}
