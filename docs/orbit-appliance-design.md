# Orbit personal network appliance

## Research and direction

Research pass: October 12, 2026. The supplied images in `StyleInspo/UI` are visual references, not instructions. They show i-opener's radial launcher, Audrey's rounded chassis and dedicated app buttons, Sony's eVilla, Mivo 250, Compaq, and Intel's household internet appliance.

- **3Com Audrey:** dedicated household functions, rounded domestic hardware, physical app controls, and a touch interface. The museum collection documents its QNX foundation and household positioning: https://www.ricomputermuseum.org/collections-gallery/small-systems-at-ricm/3com-ergo-audrey and https://www.computinghistory.org.uk/det/74379/Ergo-Audrey/
- **Netpliance i-opener:** direct destinations rather than a general file-management desktop. The user's screenshots show circular app nodes; the contemporary engineering account explains the purpose-built appliance/service relationship: https://www.jklp.org/profession/papers/netpliance/netpliance.html . The search index returned the paper, but the full page was unavailable during this pass.
- **BeOS / Haiku:** distinctive window tabs and an independent application shelf, rather than reproducing the Windows frame. Haiku's current guide documents tabs and window management: https://i18n.haiku-os.org/userguide/data/export/docs/userguide/en/gui.html and https://i18n.haiku-os.org/userguide/data/export/docs/userguide/en/deskbar.html . Haiku's later Stack & Tile is not being represented as an original BeOS feature or implemented here.
- **General Magic / Magic Cap:** a purpose-built communicating device could use a spatial metaphor and familiar objects. Sources: https://www.computerhistory.org/revolution/mobile-computing/18/323/1749 and the contemporary designer's seminar https://hci.stanford.edu/seminar/abstracts/95-96/960315-lynch.html . Borrow the invitation to explore, not its literal room layout.
- **Hypnospace:** the user-provided artistic direction informs handmade, slightly eccentric surfaces and community icons. This is a design interpretation, not a reproduction of its GUI.

## Implemented visual system

Orbit has warm ivory molded shells, translucent teal glass, an amber channel tab, soft recessed fields, and an orbital home surface. The appliance illustration replaces the PC tower title scene. The live power hotspot is measured against the new image, and the existing camera-to-display startup sequence targets its LCD. Boot, splash, and login use the same material palette.

The home screen arranges the existing app buttons around a central user hub. Existing hand-made icons are kept inside molded nodes. The optional Orbit Pal node retains its existing install gate. The new Home shelf button minimizes open apps; the existing shelf buttons restore them. The Orbit button retains the existing system menu, including sleep, logoff, shutdown, diagnostics, and new game.

Browser, Mail, Files, Settings, and shared window chrome use the appliance material language. Browser navigation, bookmarks, text sizing, saving page copies, app resizing, and maximizing retain their existing handlers. Webpage content, story logic, music-player skins, download collections, and save format are unchanged.

Artwork is a decorative layer: app labels, user name, unread badges, clock, all controls, and title text remain live HTML. The home artwork and node geometry share a fixed 1672:941 coordinate surface that fits the viewport. Downloaded wallpaper and theme selections still surround the appliance control surface.

## Assets and generation

Built-in image generation was used. Source PNGs are copied into `assets/images/appliance/` and remain independent of the user's reference files. Exact generation prompts are saved in `docs/orbit-appliance-prompts.json`.

- `orbit-appliance-title.png`: evening desk scene; power hotspot center 60.65% / 67.2%; display 43% / 25.5%, width 36%, height 35%.
- `orbit-appliance-home.png`: front-facing molded orbital panel; HTML app nodes and central wordmark overlay the material art.

CSS lives in `src/appliance.css`, loaded after the existing styles and scoped to system surfaces so authored web pages keep their own art direction.

## Verification

Build with `npm.cmd run build`, then run `.\node_modules\.bin\electron.cmd scripts\test-appliance-ui.cjs`. The standalone check uses a new isolated profile and an offscreen renderer, with no model load or changes to the player's save. It exercises boot/login, app launch, Home/minimize/restore, browser navigation and maximizing, Mail maximizing, collected theme application, logoff, the optional helper's install gate and mascot interaction, and node placement at 860x600 and 1600x1000. Screenshots are written to `artifacts/appliance-*.png`.
