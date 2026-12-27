# 🌙 ModNightChat Mod Store

Mods and themes for Cat Client, the app that used to be called MidnightChat. Everything here shows up by itself in the **ModNightMods** app. (https://yeyeee.dev) and also it runs off his pc so it may go offline from time to time

## Install

1. Download `ModNightMods-Setup.exe` from the [latest release](../../releases/latest), open it and click **Install**. Cat Client 0.11.7 is included, so you don't need anything else. Windows may warn that it doesn't know the publisher, because the app isn't signed.
2. ModNightMods opens. Switch on the mods and themes you want.
3. Click **Install** (or **Apply changes**), then open **ModNightChat (Cat Client)** from your desktop. If it was already open, close it first.

ModNightMods updates itself when a new release comes out, and brings ModNightChat up to date with it. Your sign-in, PIN, settings, pictures and mods stay, and the old version's files are removed.

**Coming from 1.1?** Run the new setup. ModNightChat now has its own folder, so you sign in once more and your mod options start fresh. Your picked mods come along, and the earlier ModNightChat stays until you delete it.

You can turn mods on and off and change their options in ModNightChat, under **Settings → Mods**.

If you already have the normal Cat Client, it stays as it is. **Uninstall** in ModNightMods removes only ModNightChat. To remove everything, uninstall **ModNightMods (Cat Client)** in Windows Settings, under Apps.

## Mods

| Name | What it does |
| --- | --- |
| [Confetti](mods/confetti.js) | Throws confetti when someone says congrats, happy birthday, merry christmas or happy new year. |
| [Desktop cat](mods/cat.js) | A little pixel cat that chases your mouse, sits down when it gets there, and naps when you stop. |
| [Device badges](mods/devices.js) | Shows who is on the app. Works between people who have this mod: it adds an invisible mark to messages you send. |
| [Emoji shortcuts](mods/emoji.js) | Type `:fire:` or `:skull:` and it sends the emoji. Messages with only emoji show up big. |
| [Falling snow](mods/snow.js) | Gentle snow over the whole app. |
| [Fun commands](mods/commands.js) | Adds /shrug, /flip, /unflip, /coin, /roll, /8ball and /mock. Try /roll 20. |
| [Mentions](mods/mentions.js) | Lights up messages with `@yourname`, or any words you choose. Double-click a name to mention that person. |
| [Message sounds](mods/sounds.js) | Plays a soft sound when someone messages you. |
| [Mute people](mods/mute.js) | Hides someone's messages in global chat, just for you. They aren't told. |
| [Old and new look](mods/old-ui.js) | Adds a button to switch between the original MidnightChat look and the new one. Ctrl+Shift+U works too. |
| [Online alerts](mods/online.js) | Tells you when someone comes online. |
| [Privacy blur](mods/privacy.js) | Blurs your chats when you click away from the window, so nobody reads over your shoulder. |
| [Shooting stars](mods/stars.js) | Now and then, a shooting star crosses the window. |
| [Stay signed in](mods/stay-signed-in.js) | Signs you in by itself when you open the app. If the server signs you out, a Welcome back page gets you in with one click, or a 4 to 6 digit PIN. Your password is saved on your PC, encrypted. |
| [Text formatting](mods/formatting.js) | Shows \*\*bold\*\*, \*italic\*, \~\~strike\~\~, \`code\` and \|\|spoilers\|\|. People without this mod see the symbols. |
| [Text size](mods/text-size.js) | Makes messages bigger or smaller, and lets you pick the font. |

## Themes

| Name | What it does |
| --- | --- |
| [Bubbles](themes/bubbles.css) | Private messages as chat bubbles, with yours on the right. Works together with other themes. |
| [Compact](themes/compact.css) | Smaller avatars and tighter rows, so more messages fit. Works together with other themes. |
| [Pitch black](themes/black.css) | True black everywhere with thin outlines. Keeps your accent colour. |
| [Sakura](themes/sakura.css) | Soft pink on deep plum, like cherry blossom at night. |
| [Synthwave](themes/synthwave.css) | Neon pink and cyan, with a glowing edge around every panel. |
| [Terminal](themes/terminal.css) | Green on black, square corners and a typewriter font. |

## Add your own

1. Make a `.js` mod or a `.css` theme. [MAKING-MODS.md](MAKING-MODS.md) shows how, and a mod can be a single line.
2. Try it first with **Add from file** in ModNightMods.
3. Put it in the `mods` or `themes` folder here with a pull request. Once it's merged, everyone sees it the next time they open ModNightMods.

Start the file with `@name`, `@author` and `@description`, because that's what people see in the app. Use a file name nobody else has: a file with the same name replaces the old one.

## Stay safe

## Disclaimer

1. MidnightChat is invite-only. This store is public so members can get mods and themes, but you need an invite and an account to use the app. I'll let you all know if it ever opens up, thanks :3

2. Mods can read your chats and send messages as you. ModNightMods asks before it installs new or changed mod code from this store, but it can't tell whether a mod is honest. If you look after this store, read every mod before you merge it. Themes can only change how things look.
