# Making mods and themes for ModNightChat

A **theme** is a `.css` file. A **mod** is a `.js` file. Add either one in ModNightMods with **Add from file** or **Add from link**, then click **Apply changes** and reopen ModNightChat.

Both start with the same comment:

```js
/**
 * @name Loud mode
 * @author you
 * @version 1.0
 * @description SENDS EVERYTHING IN CAPITALS.
 */
mc.on('send', text => text.toUpperCase());
```

That is a whole working mod. Themes can also have `@colors #111111 #ff4fb8`, shown as swatches in ModNightMods.

## What `mc` can do

| Code | What it does |
| --- | --- |
| `mc.user` | Your username (empty until you sign in) |
| `mc.on('message', m => …)` | A new message: `m.chat` (`'private'` or `'global'`), `m.from`, `m.text`, `m.sent`, `m.picture`, `m.mine` |
| `mc.on('history', m => …)` | The same, for each older message that loads |
| `mc.on('send', (text, chat) => …)` | Return new text to change what you send |
| `mc.on('online', name => …)` | Someone came online. There is `'offline'` too |
| `mc.type('hi')` | Type into the open chat box |
| `mc.format(/\*(.+?)\*/, (all, text) => ({ tag: 'em', text }))` | Restyle part of a message. Also takes `className`, `title` and `onClick`. Return `null` to leave it alone |
| `mc.css('…')` | Add styles |
| `mc.each('.post', el => …)` | Run for every matching element, now and later |
| `mc.button('Label', () => …)` | Add a button to the top bar. Returns a function that renames it |
| `mc.toast('Hi')` | Show a short note |
| `mc.oldLook(true)` | Switch to the original look |
| `mc.staySignedIn()` | Keep the user signed in between starts, until they sign out. Your mod is never handed the login |
| `mc.rememberPassword(true)` | Save the password on this PC, encrypted, and show a "Welcome back" page with an optional PIN instead of the sign-in form. `false` deletes it. Your mod is never handed the password |
| `mc.commands` | `true` while the server's own slash commands, such as `/roll`, are on |
| `mc.popout` | `true` in the popped-out global chat window. Message events only happen in the main window |

Settings appear under the mod in ModNightChat's Settings. Their type comes from the starting value:

```js
const s = mc.settings({
  loud: { label: 'Loud', value: true },
  size: { label: 'Size', value: 2, min: 1, max: 4 },
  mood: { label: 'Mood', value: 'Calm', options: ['Calm', 'Wild'] },
  list: { label: 'A longer text', value: '', lines: 4 }, // before 1.3.1 this is a box with one line
}, () => console.log('changed to', s.size));
```

If your mod starts something, such as a timer or a listener, return a function that stops it: `return () => clearInterval(timer);`

## Themes

The main colours are variables on `main`: `--base`, `--accent` (both need `!important`), `--bg`, `--side`, `--list`, `--raised`, `--ink`, `--muted`, `--lit`. Try things live in Settings → Mods → Quick CSS first. The app doesn't load pictures or fonts from other websites.

The mods and themes in the store are good examples to copy.
