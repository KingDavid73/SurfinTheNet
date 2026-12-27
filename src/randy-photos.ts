// Contact sheets 04–10 are three across. The three zone sheets are two across.
const sheets = [
  new URL("../assets/images/generated-sheets/randy/randy-page-sheet-04-petplanet-cozy.png", import.meta.url).href,
  new URL("../assets/images/generated-sheets/randy/randy-page-sheet-05-xtreme-cozy.png", import.meta.url).href,
  new URL("../assets/images/generated-sheets/randy/randy-page-sheet-06-yesterday-mystery.png", import.meta.url).href,
  new URL("../assets/images/generated-sheets/randy/randy-page-sheet-07-gamegrid.png", import.meta.url).href,
  new URL("../assets/images/generated-sheets/randy/randy-page-sheet-08-fanverse-soundwave.png", import.meta.url).href,
  new URL("../assets/images/generated-sheets/randy/randy-page-sheet-09-soundwave-newcomers.png", import.meta.url).href,
  new URL("../assets/images/generated-sheets/randy/randy-page-sheet-10-backchannel-business.png", import.meta.url).href,
  new URL("../assets/images/generated-sheets/randy/randy-zone-sheet-01-newbie-gamegrid-xtreme-petplanet.png", import.meta.url).href,
  new URL("../assets/images/generated-sheets/randy/randy-zone-sheet-02-fanverse-soundwave-cozy-yesterday.png", import.meta.url).href,
  new URL("../assets/images/generated-sheets/randy/randy-zone-sheet-03-backchannel-barn-bites-orbit.png", import.meta.url).href,
];
const owners = [
  "catnap_carla fetchquest_ray bunbrigade_bea hamcam_hal iguana_iris skunkuncle_sam rosepatch_ruth hearthside_ellen snacktime_sue",
  "deckwrecker_dee crankcase_cole neonblade_nico tiderider_ty throttle_troy scootlord_ollie veloce_viktor trailnote_tom paperbird_pam",
  "road_hog_ron dot_old grandma_dot colonel_hal railroad_lenny big_bass_bob mira_signal raven_archive tess_tape",
  "lagmaster_99 velvet_mage player_four modkit_maddy quarter_queen code_dex riftscribe_thane minimarshal_rae bitbunker_burt",
  "mossmunch_mel blipzo_believer_88 tapeattic_tess prismpilot_aya deepdelver_dot mapmouse_mina starline_steph safetypin_sid flannel_mason",
  "subbass_simon country_cass rhymetape_rico tapedeck_keesha barnbeat_ben linklily_99 rookie_rayna rerun_zack juniper_gdn",
  "mira_917 darkraven_xx faxmoth_13 nullindex gurgle_gus rewind_riley faraway_frankie inkmoth_ian sofa_sylvia"
].flatMap(row => row.split(" "));

function photo(sheet: number, cell: number, size: number) {
  const step = 100 / (size - 1);
  return `<span role="img" aria-label="Big Randy in wraparound shades posing for the camera" class="rb-snapshot" style="background-image:url('${sheets[sheet]}');background-size:${size*100}%;background-position:${(cell % size)*step}% ${Math.floor(cell/size)*step}%;aspect-ratio:${sheet === 0 ? '5/4' : '1'}"></span>`;
}

export function zonePhoto(index: number) {
  const cell = [0,1,3,6,2,4,7,5,8][index] ?? 0;
  return photo(7 + Math.floor(cell/4), cell%4, 2);
}

export function memberPhoto(owner: string, url: string) {
  const index = owners.indexOf(url.endsWith("/grandmadot/1997") ? "dot_old" : owner);
  return index === -1 ? photo(9,3,2) : photo(Math.floor(index/9),index%9,3);
}
