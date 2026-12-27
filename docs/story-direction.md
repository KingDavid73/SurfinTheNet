# Surfin’ the Net — story direction and next writing pass

This supersedes the open questions in [the first review](player-experience-review.md). The notes below distinguish playable changes from ideas for the next pass.

## What the player hears twice

Each of the three reports works as a first discovery. On Morrow Five, the porch tally changes from two to thirteen and the driver is refused a second count. At Glass Lake, the listener disconnects an aerial and a recorded neighbor takes over. In Quiet County, lifting Nell’s statement exposes what the university sold her phone tree as. Abel, Sam and Cedar each have a good reason to be mistaken about the part they can’t see. Their amendments appear when the reports reach the lab. Dot can settle the question of house eight later.

The carbon copy in Quiet County gives the woman who organized the phone tree a value of “14 households / one call.” The same notation turns up in the federal lab’s incoming material. Trial 12C reconstructs a hearing under controlled conditions. The lab can account for the lone raised hand in Room B. What caused the real meetings to empty out remains open.

Room B and the new front page share the same broadcast strip in `src/breakfast-wire.ts`. Both editions run “Nine in ten say it’s time to move on.” immediately above a music promotion, with the contested story underneath. The sponsor supplied that figure without taking a poll. Orbit licensed the scripts. C9 chose when to use one. The overnight screen preserves the surprise. Waking opens the directory. Players can compare the two broadcasts, follow the seven replies or check the replacement order in Event 1121. Reading the comparison alone leaves the order uncollected.

The song belongs to the musicians. People can love it and still be angry about what happened. Raven nearly silenced himself, Juniper called Ruth and Rico kept the DJ’s introduction on tape.

## The game has an ending

The C9 story ends with Mira’s second reading of the correction. The festival stays open. The player can stay on Orbit as long as they like. The same profile, clock, conversations, downloads and music carry into an optional second story.

**Playable now.** The ending screen lets the player return to Orbit. Leaving Byte Barn Forever adds Ben’s invitation to the inbox. Visiting Newbie Nebula or reading Randy’s page is safe. Joining his ring and leaving the page begins the two-day jump. The WideWorld trail, ByteForge repair and volunteer maintenance ending are playable through phase seven.

**The Reunion Ring and The Spare Desk.** The [postgame map](orbit-revival-expansion.md) covers the club vote, the version of Dot’s recipe that survives the bridge, and the school tape investigation. The first side of the tape is playable. The second side remains open.

## Main quest checks for the next blind playthrough

In priority order, ask these after the player has left each scene. Let them answer without opening the log for them.

1. **The three reports.** Ask what the player would tell each investigator. Abel needs the power settings, Sam needs the permission slip and Cedar needs the broadcast. Case Notes now compares the particular pair the player has. If the notes feel too explicit, try hiding the last question behind the existing lead control before changing the puzzles.
2. **Room B.** Ask who agreed with the woman in seat G and what the exercise proves about the real meeting. The clerk’s foldout gives the player a way to check F and H. A player who attributes the empty hall to a proven government operation has missed the limit of the evidence.
3. **The first message.** Ask which part of that greeting Mira actually wrote and who benefited from it. Entry 1041 opens the player’s own OIM. Check that the original survives with a corrected sender after the broadcast. The player can finish even if they cleared the chat.
4. **The morning edition.** Ask who made the music, supplied the line and decided where to put it. Look for a player checking the headline again after the correction. The music stays on the front page.

Run `node scripts/test-casebook.mjs` for all six orders and `node scripts/test-evidence-replies.cjs` for the authored witness replies. After a build, run `node_modules\\.bin\\electron.cmd scripts/test-main-quest-return.cjs` for the before and after views. These tests check availability and consequences. Comprehension still needs an uncoached player.

## One choice with a consequence

Raven’s file can leave the player’s hands in full, or they can send Mira anonymous notes. Both routes bring curious people to Orbit. The first reply and the account of how the news traveled reflect the choice. The decision also supplies context when Mira or Raven is asked about it. Older saves retain the original full-file history.

Leave other lasting friendship decisions open. One possible callback is Raven asking whether the player wants their name on the public report. The earlier choice changes how he asks. No one has to earn a required password through a friendship score.

## Orbit Pal

Four escalating hints. No answer button. No fifth hint with a solution. The player gets a way to check their own idea. The model receives the selected hint tiers without the solution trace or answer key. A final check catches known literal answers, including several common alternate formats. Generated language can still paraphrase an answer, so test requests for indirect spoilers.

## Orbit Log in My Files

A dated, automatically written record in My Files. A single plain text window with Previous Day, Next Day and Find. Use the same small controls and fonts as the old machine. Keep the list chronological. No objective markers, completion percentages, color coding by importance or hints about future tasks.

Sample entries, written only after the corresponding event happens

> WED 11/03 — Mira was still at the station when I got in. She says people are still updating these pages.
>
> WED 11/03 — Signed Juniper’s guestbook. You get one shot at that. I checked.
>
> WED 11/03 — Raven has a file he doesn’t want anybody reading. He put a button for it on his homepage.
>
> SUN 11/07 — Someone’s making dance mixes of a computer store commercial. Heard the same crooked clap twice today.

Use short authored entries for actual discoveries, odd little visits, mail and personal choices. Give each event a stable ID and the in-game time at which it happened. Record the visible facts once, without drawing conclusions on the player’s behalf. A log full of ordinary details lets a clue become important later. The first pass records first impressions, selected interactions and story events. Existing saves start logging on the next recorded action. Repeated visits never duplicate an entry.

## Writing for the local model

The first pass uses `character-voices.cjs` for individual voices and `dialogue.cjs` for scenes, substitutions and casual conversation guidance. Each of 103 conversational characters has a check-in, a personal observation and a voice direction. Orbit Pal and the continuity system keep their own rules. Public replies, email and OIM share the same pool of used lines while those messages remain saved. Specific questions outside the authored scenes go to the local model.

Use a stronger model during development to generate and edit small sets of lines for specific moments. The game can pick an eligible line, supply verified details and remember recent choices. Use the local model for ordinary conversation. Protect plot-critical facts and rewards with authored wording. No change of runtime model or online dependency is required.

A test scene for the next pass is the same player asking three people whether a recording can be trusted.

| Speaker | Possible lines |
| --- | --- |
| Mira | “hang on. i’ve got the first dub here somewhere.” / “hear the chair squeak? that’s my chair. that part’s mine.” |
| Raven | “i made two copies. one of them is hidden extremely well.” / “okay technically i labeled both of them ORIGINAL.” |
| Juniper | “I remember the night she made it. I was holding the antenna.” / “Ask Mira what she was using to keep the window open.” |

These are writing samples. Only ship a line when its details are true in the scene. For substitutions, keep complete phrases together and supply a short list of approved details for that person. A repeat question should get a new angle or an admission that they have nothing else. A delayed answer should refer back to the actual question.

Vary C9’s accuracy by access to the source material. It can copy a public catchphrase perfectly. Sometimes it gets the occasion wrong. Sometimes the only discrepancy is a memory that two friends cannot both have. Avoid giving every forgery the same spelling error or punctuation habit.

## Period boundary

The web belongs to the late 1990s and early 2000s. The appliance was already old by then. Preserve that gap. Improve legibility, keyboard behavior, labels and feedback inside the existing shell. Let individual pages feel newer, louder and more ambitious than the machine displaying them.
