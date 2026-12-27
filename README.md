# Surfin' the Net

A small Electron vertical slice for an old-computer / old-internet exploration game.

## Run it

During normal development, use the live-reloading dev process:

```powershell
npm.cmd install
npm.cmd run dev
```

For a quick production-mode check without creating an installer:

```powershell
npm.cmd run start
```

Reserve installer builds for milestones. On Windows x64 with Inno Setup 6 and the local model in place, run

```powershell
npm.cmd run make:windows
```

Find the release and SHA-256 checksums under `out/make/inno/<version>/`. For a new install keep the Setup EXE and all matching BIN files together. For an existing 0.1.0 installation, close the game, run the single Patch EXE and select the folder containing the game EXE. The patch leaves the installed model, saves, and chat history alone. Use `npm.cmd run patch:windows` to build just the patch.

The patch assumes the same Electron runtime and unpacked native libraries as 0.1.0. Before changing those dependencies or the model, revise the supported versions in `installer/windows.iss` and distribute the full setup for incompatible releases.

## What is in the slice

- A cinematic power-on sequence: tower-switch click, CRT surge, hard-drive spin/seek chatter, POST beep, BIOS, OrbitOS splash, and profile login
- An original OrbitOS startup jingle, stored as editable MIDI and a deterministic in-game WAV
- A draggable fake desktop with a Start menu and taskbar
- Orbit Explorer with history, bookmarks, an address bar, and a growing set of local pages
- A cleaned-up OrbitNet directory that begins with eight topic communities, then gains the phase-two Newbie Nebula when traffic returns
- Nine complete community-zone landing pages, including five active newcomer sites devoted to favorite finds, King Cal, Byte Barn, first-computer diaries, and web archaeology
- Dozens of member-run sites and twenty-one search-only local businesses
- A hidden, address-only 1995 OrbitOS corporate archive with broken media, retired communities, Orbit Bridge lore, and a protected continuity console
- A playable mystery arc: DarkRaven's first password puzzle, six small oddities that feed three fabricated headline investigations, a three-part route to one genuine hidden government archive, phase-three continuity glitches, and a stable post-reveal free-play state
- Ten unindexed phase-two rumor pages illustrated with 25 low-resolution amateur “evidence” photos
- Forced overnight chapter breaks at every major phase transition, advancing the clock to 7:00 AM and reopening on a refreshed desktop
- Six harmless phase-two theory subpages made by existing users, covering a remembered logo, humming curb, porch “panther,” modem moth, lake noise, and mascot cap stripe
- Eight page-less phase-three explorers who arrive through public comments and then join the ambient posting pool
- Twenty-five phase-three pre-upgrade archive fragments surfaced only through comments forged under dormant account names
- System-forged rumor hints delivered through comments, OIM, and email using subtly altered borrowed usernames; phase three increases their frequency, name damage, and unsupported orphan rumors
- Refined first-wave sites: Rainbow Garden's scrapbook, Night Signal's receiver console, DarkRaven's linked case files, and complete navigation for Byte Barn, Cosmic Crust, and Paws & Claws
- Seeded Game Grid conversations that establish rivalries, friendships, game recommendations, and PULSE/NET, VANTA², and CUBIT loyalties
- Seven X-Treme Edge personalities: skateboarder, BMX rider, aggressive inline skater, SoCal surfer, motocross racer, kick-scooter loudmouth, and rarely seen Riviera show-off, all with distinct period aesthetics and a shared friendship/rivalry history
- Six Pet Planet households spanning an orange tabby, golden retriever, lop rabbits, an overengineered hamster habitat, a carefully kept iguana, and a domestic skunk
- Six substantial FanVerse shrines spanning a moonlit cartoon archive, faux-Flash cult-game investigation, tactile puppet-show tape attic, kinetic transformation-cartoon archive, bottomless shareware cavern, and clickable fantasy atlas, each with original lore, seeded cross-community discussion, and a dedicated persona
- Lightweight FanVerse discoveries: opening Weather Cabinet drawers, winding props, playing a mysterious tape, switching Chroma Knight dossiers, inspecting 25 cave specimens, navigating twelve atlas hotspots, and opening one-image hidden location pages
- Six Yesterday Online pages owned by five novice web publishers: a suburban biker, Grandma Dot's broken original and replacement pages, a reenactor/genealogist, a basement model-railroader, and a fishing-joke collector
- Cropped late-1990s snapshots, handmade fan ephemera, and nine original fake-game screenshots for the second Game Grid member batch, with the full source sheets retained for later reuse
- Shared 35mm action-photo sheets plus dedicated skate-zine, BMX workshop, neon-inline, SoCal surf, motocross magazine, scooter-notebook, and Riviera luxury asset sheets for the X-Treme Edge roster
- Site-colored public comment threads on character and business homepages; subpages keep one canonical conversation per owner
- Unread-comment markers on every visible page entry point, including company search results, which clear after the player visits the updated page
- A browser-level OrbitAmp music system with authored MP3 tracks, legacy MIDI/WAV placeholders, randomized playlist starts, and continuous playback across a site's sub-pages
- A downloadable Orbit Pal app: launch its installed icon to summon the desktop buddy, click the buddy to chat, and use Close Pal to exit it completely
- Instant lexical/concept search plus asynchronous local-model semantic matching when Qwen is warm
- A one-use Rainbow Garden guestbook signature stored in the player profile
- Selective period-style contact links: Juniper publishes email, while Mira and DarkRaven publish OIM names
- Hidden per-character relationship scores that influence generated warmth and candor
- Two unlisted pages discoverable through buried links, typed addresses, or OrbitNet phrase search
- Orbit Mail and My Files apps. Open **My Files → Orbit Log** to browse your automatic journal by day or search the whole record.
- Desktop Settings with two themes, wallpapers, and mouse pointers
- A persistent in-game clock, one-hour/three-hour/next-morning Sleep options, Log Off, and Shut Down
- A downloadable clue that becomes a readable file
- Versioned state saved through Electron and restored after restarting
- End-to-end smoke tests for the full slice (`npm.cmd run test:smoke`) and the phase arc (`npm.cmd run test:story`)
- OIM (Orbit Instant Messenger) backed by a local Qwen3-4B Q4_K_M model
- A JSON-defined test persona, persistent conversation, and per-reply latency/token diagnostics
- Background Qwen preloading and warm-up beginning the instant the computer's power button is pressed
- Asynchronous public page comments generated by each page owner's JSON-defined character persona
- Generated owner replies that stay hidden until the player loads that page again
- Silent ambient activity: each currently eligible persona gets a 2% baseline posting chance per elapsed fictional hour, with higher phase-aware rates and capped long skips
- Phase-aware ambient activity that becomes busier and less reliable as the continuity system grows desperate
- A player-input PG-13 safeguard with playful strong-word substitutions and full G-rated rewrites for explicit subject matter
- A shared prompt-level English-only rule for generated dialogue, without a second translation inference
- Browser maximize/restore controls
- Enter submits text fields throughout the fake OS; Shift+Enter inserts a newline
- Browser refresh reveals newly available page content without losing the current scroll position

## Local AI conversation test

The model is a separate 2.5 GB local download and is never committed to Git:

```powershell
npm.cmd run models:pull
npm.cmd run dev
```

Press the computer's power button to start Qwen loading while the game runs through its normal startup sequence. The BIOS, OrbitOS splash, and profile login never wait for the model; if it is still loading, it finishes in the background. Open **OIM** and chat with `Mira_917`. Each reply reports generation time, output tokens, tokens per second, backend, and initial load time.

Run the automated boot/preload and cold/warm inference checks with:

```powershell
npm.cmd run test:boot
npm.cmd run test:ai
npm.cmd run test:comments
npm.cmd run test:ambient
npm.cmd run test:personas
node scripts/test-dialogue.cjs
node scripts/test-community.mjs
node scripts/test-journal.mjs
node scripts/test-casebook.mjs
npm.cmd run test:safeguard
npm.cmd run test:ui
npm.cmd run test:story
```

Run `node_modules\.bin\electron.cmd scripts/web-gallery.cjs` to preview the website designs in `tmp/web-gallery/index.html`. This local gallery includes story spoilers. It renders the final phase with unlocked pages and checks horizontal overflow at medium and extra-large text sizes. It omits the appliance shell, live messages and personal updates. Styles are in `src/websites.css` and the personal site buttons are in `src/webmasters.ts`.

**Case Notes** sits next to Links in Explorer. Revisit sources, compare testimony, and uncover leads there. Partial case answers survive trips to other pages during the session. Solve the three investigations in any order. Each completed report adds a folder tab. Match the records in Case Notes or enter the address directly. Mark the repeated takes on Abel’s tape, synchronize Sam’s recorder with the station log, and challenge a passage in the county letters. The additional witness accounts are optional. After publishing the audit, copy the campaign order from the live journal and compare it with the trial records in Case Notes. Send Mira the two extracts that support her correction. The festival and optional continuation remain available after the ending.

**The Reunion Ring** starts when you accept Big Randy’s invitation in Newbie Nebula. ByteForge is on Orbit Terminal. After the cleanup, open Case Notes → ByteForge · last roll call to revisit the vote or begin **The Spare Desk**. Both sides are playable. After Side A, reopen Raven’s desk and turn the cassette over. All sound clues have visible marks. The [postgame map](docs/orbit-revival-expansion.md) contains spoilers. Orbit Log in My Files keeps your personal record of the investigation.

**Around Orbit** appears below the search box on OrbitNet Home. Each link goes to the latest installment of a neighborhood story. Follow the earlier and later links under each post to read the other writers’ accounts. Refresh an open page to see new posts. The calendar in `src/neighborhood.ts` uses Orbit time, including time slept through. Thirteen stories start on the original calendar. Two more begin in phase 2 and one in phase 4. Select a photo to see the larger print and the author’s note. Some notes link to another member’s photo once it’s published. No visit, conversation, or model is required. Run `node scripts/test-community.mjs` to check dates, authors and dialogue context. After a build, `npx electron scripts/test-snapshots.cjs` checks the photos and links in Orbit Explorer.

**Desktop Settings** stores downloaded wallpaper, pointers, palettes and animated desktop pals. Check member pages, opened photos and some Flicker win screens. Downloads stay in the current Orbit profile. Select Use now to apply a file or choose it later in Settings. Member wallpapers default to a compact launcher. The checkbox at the top of Settings switches layouts. Run `npx electron scripts/test-deskware.cjs` after building to check the collection, old saves and previews.

**Flicker 4.0** is Orbit’s fictional multimedia player. Try the little banners on member pages and in ads. Every FanVerse member has a different movie. These extras are optional. Their controls keep your place while browsing during the current game session. Closing a player or leaving the page stops its audio. Restart clears just that movie. The drawing tools and tape pads are toys inside Orbit and have no file export. After a build, run `npx electron scripts/test-movies.cjs` for the interactive page checks.

For personal callbacks, mark only static, spoiler-free paragraphs in an owner's page with `<p data-life>`. Links within those paragraphs can connect two owners. `src/community.ts` selects short excerpts for relevant replies and comments after the page becomes available. Visitors without a homepage draw on their own authored posts. Run `node scripts/test-community.mjs --sample` to compare scripted and local model replies.

Character definitions live in `personas/`. Every persona includes a name, age, fictional location, period archetype, personality, voice, preferences, knowledge, and relationship context; `npm.cmd run test:personas` enforces the shared minimum schema. Those profile facts are supplied to chat, email, page-reply, and ambient-comment prompts. All characters share one resident model and one queued context sequence, so adding people does not multiply VRAM use. The Electron main-process service is in `ai-service.cjs`. Direct OIM/email/helper history, hidden relationship scores, page comments and their reveal visit, guestbook signatures, settings, fictional time, and pending ambient posts are part of the versioned game save.

Ambient rolls happen whenever the clock crosses a fictional hour. Normal play rolls each hour independently; a multi-hour Sleep action makes one roll per currently eligible persona, with the chance and long-skip cap determined by story phase. Successful jobs choose a random comment-enabled homepage and persist before generation. Qwen then writes a short in-character comment using the persona profile, page contents, and existing discussion. It is added silently and appears the next time that page is loaded.

Player-authored OIM, email, helper, page-comment, and guestbook text passes through the same safeguard before it enters history or a save. Clean and mildly PG-13 text is preserved exactly. Strong standalone words take a fast replacement path using a random childish phrase; potentially explicit adult subject matter receives a semantic review and a G-rated rewrite. A deterministic final check rejects rewrites that retain the explicit setup. Public comment surfaces show a short pending-approval message while that review runs; private mail, OIM, and helper conversations simply show “Sending...” and remain safe to navigate away from. Generated character text is not postprocessed; every generation route instead shares one English-only system-prompt rule, avoiding an extra inference per reply.

The design direction and cited research on Hypnospace, GeoCities, Flash-era sites, hidden-page discovery, character interaction, and period visual styles is collected in `docs/design-research.md`.

The current working story premise, escalation structure, conspiracy rules, and boundaries between authored canon and local-model improvisation are codified in `docs/narrative-skeleton.md`.

Documented secret-program history, numbers-station structure, ARG safety, MGS2 information-control themes, a cipher ladder, period-authentic clue hiding, fair-play rules, and twelve OrbitNet-ready mystery patterns are collected in `docs/mystery-and-conspiracy-research.md`.

The implemented OrbitOS continuity arc, its phase-two clue hierarchy, passwords, truth-status boundaries, and primary-source research notes are collected in `docs/phase-arc-research.md`.

The three fictional console campaigns and their period references are documented
in `docs/console-marketing-research.md`. Their campaign graphics use separate
company-specific contact sheets so each brand can have its own medium and visual
voice.

The refreshed Byte Barn, Cosmic Crust, and Paws & Claws campaigns are documented
in `docs/business-marketing-research.md`. They use the same one-sheet-per-company
pipeline with deliberately different media: computer-circular photography,
local pizza-flyer collage, and a pet-store snapshot scrapbook.

The Rocketbox Toys, Moon Munch Cereal, and ToonBurst campaigns are documented in
`docs/kids-products-research.md`. They were produced in parallel research, art,
music, and integration lanes, with separate campaign sheets preserving each
brand's toy-catalog photography, cereal-box illustration, and cel-animation look.

King Cal's Auto Kingdom and Honest Earl's Budget Motors are documented in
`docs/used-car-dealer-research.md`. Their sites use separate 35mm-film campaign
sheets, terrible fully calculated financing offers, reciprocal feud links, and
pre-filled public comments from both rival owners and dissatisfied customers.
King Cal's revised campaign casts him as a flamboyant Black local-TV showman
with a velvet-and-gold wardrobe and a gloriously over-customized burgundy
clunker.

Yesterday Online combines generated amateur 35mm portraits with nine archival
GeoCities-era animations sourced through GifCities. Exact asset and archived-page
provenance is retained in `assets/images/yesterday/gifs/SOURCES.md`.

The homepage and member directories use low-resolution, creator-specific page
buttons cropped from 4x4 amateur-web contact sheets in
`artwork/button-sheets/`. The active 180px crops live in
`assets/images/navigation-buttons/`; the research and future GifCities/background
workflow are recorded in `docs/design-research.md`.

The original startup cue lives in `assets/audio/orbitos-startup.mid`; Chromium plays the matching `assets/audio/orbitos-startup.wav` for predictable sound on every machine. Regenerate both from source with `node scripts/generate-startup-jingle.mjs`.

Page music lives in `assets/audio/pages/`. The MP3s from the old `songs/`
folder live in `assets/audio/pages/additional-business/`. See `MUSIC_INDEX.txt`
for the filename map. Cached Shadows still uses a MIDI and WAV pair.
`npm.cmd run music:generate` recreates the full legacy set, including 28
superseded pairs. Normal builds don’t need that step.
Future authored tracks can be dropped into a
domain folder and wired directly into the site's entry in `SITE_PLAYLISTS`.
ORBITAMP hides its previous/next
buttons for single-track sites and exposes them automatically for playlists.
Multi-track sites choose a random starting position once per game session, then
retain that track and playback position while browsing sub-pages in the same
site scope. King Cal currently has a 34-track commercial archive; GameGrid also
demonstrates a three-track playlist, and the OrbitNet homepage now rotates
through five Blue Screen tracks. The current domain-to-song checklist is
`MUSIC_INDEX.txt`. Period music and player-design notes live in
`docs/period-web-music-notes.md`.

Forge unpacks the native `node-llama-cpp` binaries alongside the game archive.

## Adding content

Fake pages live in `src/pages.ts` and focused batch modules such as
`src/kids-business-pages.ts`. Each page has a fake URL, title, site theme, owner
ID, AI context summary, and render function. The desktop and game-state plumbing
lives in `src/main.ts`; visual styling lives in `src/styles.css`.

For new content batches, finish and review the era/industry design research before
starting image generation. Once that research is distilled into a locked brand
brief, page design and copy, company-specific image sheets, and shared-system
integration can proceed in parallel. Image generation is downstream of research,
not a concurrent discovery lane. Music is authored separately and wired in when
tracks are added to the project resources.

The renderer never receives unrestricted Node.js access. Save operations go through the narrow API exposed by `preload.cjs`.
