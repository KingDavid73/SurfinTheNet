export const PHASE_THREE_EXPLORERS = [
  { id: "dialup_daria", screenName: "DialUp_Daria", displayName: "Daria" },
  { id: "cached_cory", screenName: "CachedCory", displayName: "Cory" },
  { id: "netmom_nadine", screenName: "NetMom_Nadine", displayName: "Nadine" },
  { id: "shiftkey_shawn", screenName: "ShiftKey_Shawn", displayName: "Shawn" },
  { id: "ufowendy_77", screenName: "UFOWendy_77", displayName: "Wendy" },
  { id: "archive_omar", screenName: "ArchiveOmar", displayName: "Omar" },
  { id: "pixiekit_amy", screenName: "PixieKit_Amy", displayName: "Amy" },
  { id: "grayhat_gary", screenName: "GrayHatGary", displayName: "Gary" }
] as const;

// These visitors have no homepages. Their posts are the only public record
// of their side of these encounters.
export const EXPLORER_POSTS = [
  ["daria", "dialup_daria", "web://freshorbit.zone/users/rerunzack/home", "Zack, your rotating envelope is on the back of a flyer I ran off at InkMoth. The first ten copies came out with page 13 of Sid’s zine on the other side. I traded those first."],
  ["cory", "cached_cory", "web://pulsenet.red/home", "mall demo machine again. jax if the guy in ohio comes back tell him i didn’t quit. the sales guy needed the plug for a waffle iron."],
  ["nadine", "netmom_nadine", "web://rainbow.gdn/home", "My boys heard a man asking to come in out of the rain on the radio. They were quite worried until I found your explanation. Would you mind if we borrowed the idea for the school sound project?"],
  ["shawn", "shiftkey_shawn", "web://morrow-five.net/home", "That little hook in the footer? I get one on the office printer every time somebody feeds a sheet of address labels through twice. Date the insert separately from the tape. Omar, I saved you a copy."],
  ["wendy", "ufowendy_77", "web://glasslake-field.gov/home", "I drew those lights for my brother on the back of a gas receipt. He kept it all these years and now he’s written BALLOONS across it in marker. Sam, do you still have that sketch with the ridge upside down?"],
  ["omar", "archive_omar", "web://quiet-county.org/home", "Shawn sent the cover sheet. That black bar covers the routing field. My first year at the records office I threw a drawer of these away. Spent the next three Fridays fishing them out of the pulping sacks."],
  ["amy", "pixiekit_amy", "web://fanverse.zone/users/blipzobeliever88/home", "my tape has the yellow stripe too!! i drew it in my notebook & my sister colored it purple while i was at school. she says she has the other tape at her friend’s house. i made her write down WHICH FRIEND."],
  ["gary", "grayhat_gary", "web://bytebarn.com/home", "Three terminals here, three different prices on the same modem. Traced two of them to stale copies on the Orbit Bridge. The third was my own printout from August. Standing down."]
].map(([name, ownerId, pageUrl, text]) => ({
  id: "phase3-explorer-" + name, ownerId, pageUrl, text, role: "visitor" as const,
  author: PHASE_THREE_EXPLORERS.find(member => member.id === ownerId)!.screenName
}));

export const PHASE_THREE_EXPLORER_IDS = PHASE_THREE_EXPLORERS.map(({ id }) => id);

export const PHASE_THREE_EXPLORER_OWNERS = Object.fromEntries(
  PHASE_THREE_EXPLORERS.map(({ id, screenName, displayName }) => [id, { screenName, displayName }])
);
