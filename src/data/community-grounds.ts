// The colours along the top and the bottom edge of each community's banner, left to right, for its dark and light
// versions. The Communities page shows every banner whole in a frame a little taller than the banner, and fills the
// rest of the frame with these, so the banner's own ground simply goes on and no bar shows.
// Read from the banners themselves on 2026-12-22; read them again if a banner's ground changes.
export type Ground = { dark: [string, string]; light: [string, string] };

export const GROUNDS: Record<string, Ground> = {
  pir: {
    dark: ["#07050f #070511 #0d0a1b #1f183b #2f2557 #231a46 #1e1841 #171136 #150f31", "#0a071b #0c081c #0d0921 #0f0b25 #2e2333 #41333d #423344 #3f3150 #3b2c4e"],
    light: ["#fbf8fd #faf6fe #f5f1fd #ece5fb #e4dafa #e7defa #e7defa #eae1fb #ebe2fb", "#f5f1fd #f4effc #f1ebfc #f0e8fa #ece0e6 #ebdbda #e7d6dd #e4d4e7 #e4d4e9"],
  },
  thef: {
    dark: ["#19372a #1a372a #1f3d2e #233f30 #294434 #324d39 #3b4e39 #47573d #4d5d41", "#0e1f1a #12231d #182922 #1e3228 #283c2d #314633 #41553c #4b5e41 #4e6042"],
    light: ["#cae3d6 #cce3d5 #cde3d3 #d0e3d2 #d0e3d1 #d7e4cd #e7e8cf #f4e9cb #f4e8c5", "#e9f3ee #ebf3ec #edf2ec #eef2e8 #f0f0e1 #f3eed7 #f5eacc #f7e8c5 #f7e9c5"],
  },
  org: {
    dark: ["#372b5f #28223a #201b2e #221a2d #241e29 #17232e #292227 #362a43 #374b42", "#362d38 #30234a #1a1c2c #211729 #141a25 #1d162a #1c2028 #504237 #3f2d45"],
    light: ["#f7dee9 #f6efef #f5eef8 #f5f0f2 #f2ecf9 #edf1f9 #f0ebfa #f6ece8 #e0e7fa", "#ede2f8 #f7e6ec #f1f2fa #f5f1f2 #f1f2fa #f5f0f5 #efeff9 #e6e0fa #f6e4eb"],
  },
  psanctuary: {
    dark: ["#16111a #16111a #16111a #16111a #16111a #16111a #16111a #16111a #16111a", "#16111a #16111a #16111a #16111a #16111a #16111a #16111a #16111a #16111a"],
    light: ["#f3f1f4 #f3f1f4 #f3f1f4 #f3f1f4 #f3f1f4 #f3f1f4 #f3f1f4 #f3f1f4 #f3f1f4", "#f3f1f4 #f3f1f4 #f3f1f4 #f3f1f4 #f3f1f4 #f3f1f4 #f3f1f4 #f3f1f4 #f3f1f4"],
  },
  psanctuarychurch: {
    dark: ["#16111a #16111a #16111a #16111a #16111a #16111a #16111a #16111a #16111a", "#16111a #16111a #16111a #16111a #16111a #1e171d #2c2221 #16111a #16111a"],
    light: ["#f3f1f4 #f3f1f4 #f3f1f4 #f3f1f4 #f3f1f4 #f3f1f4 #f3f1f4 #f3f1f4 #f3f1f4", "#f3f1f4 #f3f1f4 #f3f1f4 #f3f1f4 #f3f1f4 #f0edee #eae5e2 #f3f1f4 #f3f1f4"],
  },
  entheo: {
    dark: ["#1f251e #242620 #23251f #19221c #18211c #17201c #17201c #161f1c #161e1c", "#384820 #384820 #384820 #548442 #543942 #853943 #853943 #f0ffeb #f0ffeb"],
    light: ["#f6f9f2 #f4f6ef #f4f6ef #f6fbf2 #f5faf2 #f4faf1 #f4f9f0 #f3f9ef #f3f9ef", "#384820 #384820 #548442 #548442 #858443 #853943 #a03943 #a0201c #a0201c"],
  },
  entheosproject: {
    dark: ["#0b2938 #0a2837 #0a2634 #092432 #08222f #08202c #071e2a #071c27 #061b26", "#061924 #051823 #051620 #04141e #04121b #031018 #020e16 #020c13 #010b12"],
    light: ["#f8fcfe #f8fbfe #f7fbfd #f6fafd #f5fafd #f4f9fd #f2f9fc #f1f8fc #f1f8fc", "#f0f8fc #f0f8fc #eff7fc #eef7fb #ecf6fb #ebf6fb #eaf5fb #e9f5fa #e9f4fa"],
  },
  initiative: {
    dark: ["#0c1219 #0d121a #0d121a #0c141b #0d151c #0d151e #0d1623 #0d1527 #0d172b", "#0c121a #0c141b #0d151c #0d151e #0d1623 #0d1728 #0f192f #0d1931 #0d1630"],
    light: ["#f8f5ea #f8f5ea #f7f4e9 #f7f4e9 #f5f3e8 #f5f0e4 #f1edde #efe9d9 #eee8d6", "#f7f4e9 #f7f4e9 #f5f3e8 #f5f0e4 #f2edde #efe9d9 #ebe5d1 #e9e3cd #eae3cd"],
  },
};

// One row of colours as a gradient, for CSS.
export const across = (row: string) => `linear-gradient(90deg, ${row.split(" ").join(", ")})`;
