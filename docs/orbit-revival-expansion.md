# After the broadcast

## The Reunion Ring

Mira’s correction ends the original game. Keep browsing to hear from Ben after the album visit. Looking at Randy’s picnic invitation is safe. Joining the ring and leaving the page commits to a two-day jump.

**Phase 5.** Page 441 is a real family picnic invitation. The first extra page is in Pet Planet. Check the original against the photos and pitch on the other pages. Carla asks about the cat. Raven offers a route into the WideWorld directory. Three records establish the history of the duplicate pages.

- Inspect a page signature for WW-22.6 and its distributor.
- In the WideWorld corporate archive, archive the acquisition record and sales memo.
- In Orbit Terminal, dial ByteForge, open Orbit Old-Timers and archive the 1996 SilverDial complaint. This also saves BRIDGE22.CHK.

Additional pages still appear at random intervals. ByteForge can call the remaining operators once the three records are in. That brings in the rest of the nine zone returns and opens the overnight transition without waiting for the last random roll.

**Phase 6.** Dot can read her original recipe. The copy at the library has a promotion over the temperature. Dot doesn’t want to lose Randy’s legitimate reply. More pages pick up promotional objects over time. The underlying member data stays intact.

The matching thread in Computer Help offers OBJECTMAP.DAT and C9CLEAN.IDX. In Files and Shareware, compare Mack’s carbon with the library printout before building ORBITFIX.PAK. Disconnect the extra object, preserve the two original items, publish the report and distribute the package. Call Mack for the last library return. Operators complete any remaining page checks while the player is on the line.

**Phase 7.** Waking opens the club vote, Randy’s statement and the new maintenance arrangements. Revisit Dot to check the oven temperature. Phase-seven saves can also use Case Notes → ByteForge · last roll call. Keep browsing indefinitely.

## The Spare Desk · Side A

Start this story explicitly at the bottom of the club minutes. It uses the existing phase-seven world and save. Raven’s opening reflects the player’s earlier choice about his file. A dream, three school calls and a radio play share details.

Mira dates each live call by the board operator’s slip. FaxMoth has the playwright’s receipts. The bus driver called before the play but never described the desk. The teacher remembers an early dream, but first recorded it after the play aired. The boy’s 1987 call contains the distinctive detail before the 1988 script. Return to Raven and request the uncut recording with the independent dating evidence.

The weather desk could explain how the scene got into the script. It doesn’t explain the apparent age of the second voice. Side A ends there.

## The Spare Desk · Side B

Turn the cassette over on Raven’s page or use Case Notes. Advance the booth monitor three seconds to match the coin, chair and pencil. The 1999 booth mic leaked onto the dub. The 1987 reel still has two long rings and one short ring from the school line.

The September handbook suggests cable 2, jack 1. Read the work orders. From October 12 to 19 the rooms on rows 2 and 3 traded cables, so on October 14 the call went to County Hospital (31). A bedside microphone let a child answer roll call through the desk.

Turn the carbon over and answer or stay quiet. Either way the modified boxes return one more answer. A noise trigger and crossed wires could account for it. Raven’s mother did the same drawing exercise in 1964 with soup cans. Leave the origin of the lesson open.

## Implementation

- `src/orbit-revival.ts` and `src/randy-photos.ts` render the nine pages and existing contact sheets. Unmapped destinations use the general Randy photo.
- `src/byteforge-bbs.ts` contains the messages and dry run. `src/main.ts` handles transitions, evidence and restoration.
- `src/second-shift.ts` contains the club minutes, Case Notes and three new investigation pages. `src/afterhours.css` styles them.
- `src/side-b.ts` and `src/side-b.css` cover the tape, switchboard, work orders and lesson. The flags are `shift_aligned`, `shift_routed`, `shift_closed` and `shift_spoke`. Run `npm run build` then `npx electron scripts/test-spare-desk.cjs` to replay both branches.
- Save version 18 retains the existing infection and BBS records. New milestones use flags including `randy_tested`, `shift_started` and `shift_answered`. A previously built package stays built.
- `npm run test:story` runs through Side A. `node scripts/test-page-routes.mjs` checks navigation and ByteForge gates.
