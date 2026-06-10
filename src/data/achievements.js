// Shared achievement registry. EasterEggs shows the unlock toasts,
// QuestLog renders the badge grid, SoundManager plays the chime.
export const ACHIEVEMENTS = {
  explorer: { emoji: '🏆', title: 'Explorer', text: 'You made it to the very bottom!' },
  terminal: { emoji: '💻', title: 'Power User', text: 'You used the terminal like a pro.' },
  konami: { emoji: '🕹️', title: 'Hacker', text: 'Konami code unlocked. Respect.' },
  gamer: { emoji: '🐍', title: 'Snake Charmer', text: 'You found the game inside the terminal.' },
  physicist: { emoji: '🪐', title: 'Gravity Breaker', text: 'You switched off gravity in the Skills section.' },
  curious: { emoji: '🗺️', title: 'Completionist', text: 'You opened the quest log.' },
}

export function getUnlocked() {
  try {
    return new Set(JSON.parse(localStorage.getItem('achievements')) ?? [])
  } catch {
    return new Set()
  }
}

export function saveUnlocked(unlockedSet) {
  localStorage.setItem('achievements', JSON.stringify([...unlockedSet]))
}
