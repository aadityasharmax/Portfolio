// A welcome for anyone who opens DevTools — usually exactly the people
// a developer portfolio wants to impress.
export function printConsoleEgg(personal) {
  if (window.__consoleEggPrinted) return
  window.__consoleEggPrinted = true

  console.log(
    `%c
   ▄▄▄· ▄▄▄· ·▄▄▄▄  ▪  ▄▄▄▄▄ ▄· ▄▌ ▄▄▄·
  ▐█ ▀█▐█ ▀█ ██▪ ██ ██ •██  ▐█▪██▌▐█ ▀█
  ▄█▀▀█▄█▀▀█ ▐█· ▐█▌▐█· ▐█.▪▐█▌▐█▪▄█▀▀█
  ▐█ ▪▐▌█ ▪▐▌██. ██ ▐█▌ ▐█▌· ▐█▀·.▐█ ▪▐▌
   ▀  ▀ ▀  ▀ ▀▀▀▀▀• ▀▀▀ ▀▀▀   ▀ •  ▀  ▀
`,
    'color: #22d3ee; font-family: monospace;',
  )
  console.log(
    '%cWell hello there, fellow developer 🕵️',
    'font-size: 15px; font-weight: bold; color: #a855f7;',
  )
  console.log(
    '%cSince you went looking under the hood, here are the secrets:\n' +
      '  → Press Ctrl+K for the command palette\n' +
      '  → Press ? for the quest log (yes, there are achievements)\n' +
      "  → Type 'snake' or 'gravity' in the terminal section\n" +
      '  → Konami code works: ↑ ↑ ↓ ↓ ← → ← → B A',
    'color: #94a3b8; line-height: 1.7;',
  )
  console.log(
    `%cLike what you see? Let's talk → ${personal.email}`,
    'color: #22d3ee; font-weight: bold;',
  )
}
