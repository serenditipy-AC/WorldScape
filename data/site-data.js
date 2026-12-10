/* WorldScape 3.0 project page — the copy and clip lists that app.js injects.
   Every video is the model's own output (assets/clips, built by tools/clips.sh);
   no ground-truth footage is shown anywhere on the page. */
window.SITE = {
  /* ---------------- hero ring ----------------
     Four kinds of scene, three clips each. The three clips of a kind sit side
     by side on the ring and are brought to the front together. */
  hero: [
    {
      tab: "City streets",
      label: "City streets",
      clips: [
        { id: "hk-street", title: "Hong Kong street" },
        { id: "city-traffic", title: "City avenue, unseen engine" },
        { id: "dusk-street", title: "Dusk shopfront" },
      ],
    },
    {
      tab: "Interaction",
      label: "First- and third-person interaction",
      clips: [
        { id: "container-fps", title: "Container yard, first person" },
        { id: "container-walk", title: "Container yard, third person" },
        { id: "desert-explorer", title: "Desert runner" },
      ],
    },
    {
      tab: "Driving",
      label: "Driving at speed",
      clips: [
        { id: "banked-racer", title: "Banked racer, held-out track" },
        { id: "racer-chase", title: "Chase camera" },
        { id: "alpine-bus", title: "Alpine bus climb" },
      ],
    },
    {
      tab: "Clay to photoreal",
      label: "From coarse white-box clay",
      clips: [
        { id: "desert-canyon", title: "Red-rock canyon road" },
        { id: "church-nave", title: "Sunlit church nave" },
        { id: "aerial-forest", title: "Aerial forest road" },
      ],
    },
  ],

  heroText: {
    prev: "Previous",
    next: "Next",
  },

  /* ---------------- cases ----------------
     Three pages of the whole pool, six rows each. Every page is the same
     twenty-four clips in a different order, so the four big tiles (the first
     four of a page) are different scenes each time; the grid places them
     somewhere else on every page. */
  casePages: [
    [
      { id: "hk-street", title: "Hong Kong street", note: "Engine capture" },
      { id: "castle-keep", title: "Castle keep", note: "Unseen engine" },
      { id: "church-nave", title: "Sunlit church nave", note: "Reconstructed white-box" },
      { id: "alpine-bus", title: "Alpine road, bus and riders", note: "Open-domain video" },
      { id: "container-fps", title: "Container yard, first person", note: "Engine capture" },
      { id: "meadow-path", title: "Meadow path", note: "Open-domain video" },
      { id: "desert-canyon", title: "Red-rock canyon road", note: "Reconstructed white-box" },
      { id: "city-traffic", title: "City avenue", note: "Unseen engine" },
      { id: "dusk-street", title: "Dusk shopfront street", note: "Reconstructed white-box" },
      { id: "desert-temple", title: "Egyptian desert temple", note: "Unseen engine" },
      { id: "container-walk", title: "Container yard, third person", note: "Engine capture" },
      { id: "aerial-forest", title: "Aerial forest road", note: "Reconstructed white-box" },
      { id: "banked-racer", title: "Banked concrete racer", note: "Held-out track" },
      { id: "temple-runner", title: "Temple runner", note: "Unseen engine" },
      { id: "valley-path", title: "Alpine valley path", note: "Open-domain video" },
      { id: "castle-courtyard", title: "Medieval castle courtyard", note: "Unseen engine" },
      { id: "seaside-terrace", title: "Seaside terrace", note: "Engine capture" },
      { id: "mall-corridor", title: "Mall glass corridor", note: "Open-domain video" },
      { id: "racer-chase", title: "Chase camera", note: "Engine capture" },
      { id: "desert-explorer", title: "Desert explorer", note: "Engine capture" },
      { id: "alpine-highway", title: "Alpine highway", note: "Open-domain video" },
      { id: "canyon-walker", title: "Canyon walker", note: "Held-out engine scene" },
      { id: "alpine-railway", title: "Alpine railway", note: "Reconstructed white-box" },
      { id: "forest-trail", title: "Forest understory", note: "Reconstructed white-box" },
    ],
    [
      { id: "desert-temple", title: "Egyptian desert temple", note: "Unseen engine" },
      { id: "dusk-street", title: "Dusk shopfront street", note: "Reconstructed white-box" },
      { id: "banked-racer", title: "Banked concrete racer", note: "Held-out track" },
      { id: "container-walk", title: "Container yard, third person", note: "Engine capture" },
      { id: "hk-street", title: "Hong Kong street", note: "Engine capture" },
      { id: "alpine-railway", title: "Alpine railway", note: "Reconstructed white-box" },
      { id: "temple-runner", title: "Temple runner", note: "Unseen engine" },
      { id: "church-nave", title: "Sunlit church nave", note: "Reconstructed white-box" },
      { id: "meadow-path", title: "Meadow path", note: "Open-domain video" },
      { id: "castle-courtyard", title: "Medieval castle courtyard", note: "Unseen engine" },
      { id: "city-traffic", title: "City avenue", note: "Unseen engine" },
      { id: "desert-canyon", title: "Red-rock canyon road", note: "Reconstructed white-box" },
      { id: "racer-chase", title: "Chase camera", note: "Engine capture" },
      { id: "aerial-forest", title: "Aerial forest road", note: "Reconstructed white-box" },
      { id: "container-fps", title: "Container yard, first person", note: "Engine capture" },
      { id: "valley-path", title: "Alpine valley path", note: "Open-domain video" },
      { id: "castle-keep", title: "Castle keep", note: "Unseen engine" },
      { id: "seaside-terrace", title: "Seaside terrace", note: "Engine capture" },
      { id: "alpine-bus", title: "Alpine road, bus and riders", note: "Open-domain video" },
      { id: "desert-explorer", title: "Desert explorer", note: "Engine capture" },
      { id: "forest-trail", title: "Forest understory", note: "Reconstructed white-box" },
      { id: "mall-corridor", title: "Mall glass corridor", note: "Open-domain video" },
      { id: "canyon-walker", title: "Canyon walker", note: "Held-out engine scene" },
      { id: "alpine-highway", title: "Alpine highway", note: "Open-domain video" },
    ],
    [
      { id: "banked-racer", title: "Banked concrete racer", note: "Held-out track" },
      { id: "aerial-forest", title: "Aerial forest road", note: "Reconstructed white-box" },
      { id: "desert-temple", title: "Egyptian desert temple", note: "Unseen engine" },
      { id: "church-nave", title: "Sunlit church nave", note: "Reconstructed white-box" },
      { id: "hk-street", title: "Hong Kong street", note: "Engine capture" },
      { id: "castle-courtyard", title: "Medieval castle courtyard", note: "Unseen engine" },
      { id: "mall-corridor", title: "Mall glass corridor", note: "Open-domain video" },
      { id: "desert-canyon", title: "Red-rock canyon road", note: "Reconstructed white-box" },
      { id: "container-fps", title: "Container yard, first person", note: "Engine capture" },
      { id: "alpine-highway", title: "Alpine highway", note: "Open-domain video" },
      { id: "temple-runner", title: "Temple runner", note: "Unseen engine" },
      { id: "dusk-street", title: "Dusk shopfront street", note: "Reconstructed white-box" },
      { id: "seaside-terrace", title: "Seaside terrace", note: "Engine capture" },
      { id: "alpine-bus", title: "Alpine road, bus and riders", note: "Open-domain video" },
      { id: "castle-keep", title: "Castle keep", note: "Unseen engine" },
      { id: "meadow-path", title: "Meadow path", note: "Open-domain video" },
      { id: "forest-trail", title: "Forest understory", note: "Reconstructed white-box" },
      { id: "city-traffic", title: "City avenue", note: "Unseen engine" },
      { id: "container-walk", title: "Container yard, third person", note: "Engine capture" },
      { id: "valley-path", title: "Alpine valley path", note: "Open-domain video" },
      { id: "racer-chase", title: "Chase camera", note: "Engine capture" },
      { id: "desert-explorer", title: "Desert explorer", note: "Engine capture" },
      { id: "alpine-railway", title: "Alpine railway", note: "Reconstructed white-box" },
      { id: "canyon-walker", title: "Canyon walker", note: "Held-out engine scene" },
    ],
  ],

  figureDims: {
    architecture: [2400, 1180],
    agentic_runtime: [2400, 1072],
    ue_asset_library: [2400, 986],
    render_training: [2400, 1038],
    multiagent_pipeline: [2400, 1089],
    memory_pyramid: [2400, 1089],
  },
};
