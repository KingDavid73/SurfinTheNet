// Personal 88 x 31 site buttons. The little line beside each one belongs to
// the webmaster, even on pages where Orbit supplies the message board.
const signatures: Record<string, [string, string, string, string, string]> = {
  juniper_gdn: ["7b2557","fff6b2","Rainbow","GARDEN","Please save the little flower to your own disk. My counter goes up when you borrow it."],
  mira_917: ["001309","8ff492","91.7 FM","NIGHT SIGNAL","Airchecks by mail. Include a blank C-90 and enough postage to get it back."],
  darkraven_xx: ["160020","e597ff","xX VOID Xx","NO FRAMES","if the raven stops moving reload. he does that."],
  faxmoth_13: ["332e20","e1dcca","FOLDED","WIRE","Copies lose the pencil marks. Set the machine two stops darker."],
  nullindex: ["000000","55ff77","/dev/null","TEXT ONLY","For a small printout, switch off backgrounds."],
  lagmaster_99: ["350000","ff642b","NO LAG","56K OR DIE","If this took forever to load, get a faster modem. Mine loaded instantly."],
  velvet_mage: ["321953","e7d0fb","Velvet","MAGE","The moon border took longer than the walkthrough."],
  player_four: ["13399b","ffea36","4P","JOIN IN!","Scoot over. There’s room for one more."],
  modkit_maddy: ["2e2452","ddf078","MAP LAB","REV. 04","I drew the grid at school. The scanner put that line down the middle."],
  quarter_queen: ["02185d","ffce26","INSERT","QUARTER","High score claims must include a witness OR a photo."],
  code_dex: ["0e2d42","fff3be","DEX","INDEX","Corrections welcome. Please include the version number on the cart."],
  riftscribe_thane: ["2f0e3a","ffcf70","RIFT","SCRIBES","Trade list updated after the Thursday game."],
  minimarshal_rae: ["6a1c18","ffe0a8","RED","BANNER","Paint still drying. Handle by the base."],
  bitbunker_burt: ["36200a","ffc570","BURT’S","BUNKER","Check your parts box before you buy another pack."],
  deckwrecker_dee: ["111111","ff923d","CURB","DAMAGE","photocopy this. leave the bottom on so i get credit."],
  crankcase_cole: ["350e00","ffb922","DIRT","CREW","Next batch of pictures as soon as I finish the roll."],
  neonblade_nico: ["152c91","fbff22","8 WHEEL","PUNK","Colors checked on the GOOD monitor at school."],
  tiderider_ty: ["084553","fff2bf","PACIFIC","DRIFT","Check the flags before you go in."],
  throttle_troy: ["420000","ffec29","317","RACING","Dad says I owe him for the film AND the developing."],
  scootlord_ollie: ["311095","f6ff0b","SCOOT!!!","MAXIMUM","I MADE THIS BUTTON MYSELF!!!"],
  veloce_viktor: ["102234","ffedc3","RIVIERA","VELOCITY","Photographs reduced for dial-up. Write for the originals."],
  catnap_carla: ["853e61","fff2db","MR. BOOTS","APPROVED","He helped with the keyboard. I think I got all the extra letters."],
  fetchquest_ray: ["003665","ffeb90","BACKYARD","LEAGUE","All scores final unless the ball went over the fence."],
  bunbrigade_bea: ["66442c","fff4cb","THE BUN","BRIGADE","You may take the bunny button home with you."],
  hamcam_hal: ["002c19","92ff66","HAM CAM","ON LINE","If you see the same picture twice he may just be asleep."],
  iguana_iris: ["152416","b6eb73","GOMEZ","COLD BLOOD","Lamp on a timer. Page updated by hand."],
  skunkuncle_sam: ["242322","fff1c1","PEPPER","PATROL","Cabinet latches tested daily."],
  mossmunch_mel: ["254322","fff584","MOSS","MUNCHERS","Please ask before you use my episode summaries. I rewound a LOT."],
  blipzo_believer_88: ["2d0866","60fffb","BLIPZO!","ZONE ZERO","If your screen is still blue, give it a minute."],
  tapeattic_tess: ["402a17","ffe6ab","TAPE","ATTIC","Please leave the station IDs on when you dub."],
  prismpilot_aya: ["110b3b","ff84ed","PRISM//5","FAN CLUB","Black background required or you can see the edges."],
  deepdelver_dot: ["091329","5effdb","GEMWELL","DEEP TEAM","Please let the little stones finish loading."],
  mapmouse_mina: ["355448","fff2bc","ORRA","MAP ROOM","Pencil in the coastline. I keep changing it."],
  road_hog_ron: ["141414","ff9221","ROAD HOG","GARAGE","See you at the gas pumps."],
  grandma_dot: ["85406e","fffede","DOT’S","HOME PAGE","Kevin showed me how to put this here. Thank you Kevin!"],
  colonel_hal: ["4c1c1c","fff0c4","FAMILY","ARCHIVE","Please send names for the backs of the photographs."],
  railroad_lenny: ["10291c","ffdc40","LENNY’S","R.R.","All times basement standard."],
  big_bass_bob: ["003963","fff660","GONE","FISHIN’","Fish shown approximately actual size on a VERY large monitor."],
  rosepatch_ruth: ["335129","ffe2ce","RUTH’S","PATCH","Label the envelope in pencil. The rain gets in my box."],
  hearthside_ellen: ["573c2c","fff0c6","Hearthside","BOOK","Printed recipes fit inside a folded index card."],
  snacktime_sue: ["852134","ffefac","SUE’S","KITCHEN","I type these after bedtime. Please forgive the spelling."],
  trailnote_tom: ["334126","fef4ca","TRAIL","NOTES","Pack out your wrappers."],
  paperbird_pam: ["7a3045","fff4b4","PAPER","BIRDS","Made from scraps. Even the background."],
  tapedeck_keesha: ["460839","fed657","KINGDOM","TAPE VAULT","Still looking for the one with the inflatable crown."],
  barnbeat_ben: ["001858","7cffff","BEN’S","WEB FINDS","I check the links on Sunday while my folks are out."],
  linklily_99: ["133756","fff3cd","LILY’S","FIELD GUIDE","A star means I went back twice."],
  rookie_rayna: ["8d146b","ffff93","RAYNA","IS ONLINE","OK I got it centered. Nobody touch anything."],
  rerun_zack: ["111111","72ff79","RERUN","WEB TV","Please adjust your set."],
  starline_steph: ["940d69","ffebfc","5TH EXIT","4 EVER","YES you can use the button!! Send me your address so I can see it!!"],
  safetypin_sid: ["130e10","ff5464","STAPLED","NOISE","two staples down the middle. pass it on."],
  flannel_mason: ["241f15","dbc795","LOW","CEILING","headphones help. sorry about the boiler."],
  subbass_simon: ["140446","cbff1b","BREAK","BEAT","16 steps. Pattern starts on the left."],
  country_cass: ["622c15","ffe7b8","CASS","COUNTRY","Mail me the chords if you play it in G."],
  rhymetape_rico: ["20112f","ffe514","RICO’S","TAPE DECK","Dub it for a friend. Write the names on the case."]
};

// Tiny link buttons copied directly from another member’s signature.
const trades = {
  juniper_gdn: "web://rainbow.gdn/home",
  rosepatch_ruth: "web://rosepatch.home/garden",
  grandma_dot: "web://yesterday.zone/users/grandmadot/home",
  tapeattic_tess: "web://fanverse.zone/users/tapeattictess/home",
  starline_steph: "web://soundwave.zone/users/starlinesteph/home",
  mira_917: "web://nightsignal.net/home",
};
export function tradedButton(who: keyof typeof trades) {
  const [ink,paper,top,bottom] = signatures[who];
  return `<button class="web-button traded-button" type="button" data-nav="${trades[who]}" style="--button-ink:#${ink};--button-paper:#${paper}"><b>${top}</b><small>${bottom}</small></button>`;
}

export function webmasterCredit(page: { url: string; ownerId: string; site: string }) {
  const credit = signatures[page.ownerId];
  if (!credit || !(page.url.endsWith("/home") || page.site.startsWith("cozy"))) return "";
  const [ink,paper,top,bottom,line] = credit;
  return `<footer class="webmaster-credit" style="--button-ink:#${ink};--button-paper:#${paper}">
    <span class="web-button"><b>${top}</b><small>${bottom}</small></span><i>${line}</i>
  </footer>`;
}
