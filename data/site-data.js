/* WorldScape 3.0 project page — the copy and clip lists that app.js injects.
   Every video is the model's own output (assets/clips, built by tools/clips.sh);
   no ground-truth footage is shown anywhere on the page. */
window.SITE = {
  clipRevision: "20261210-cases",
  /* ---------------- hero ring ----------------
     Four kinds of scene, three clips each. The three clips of a kind sit side
     by side on the ring and are brought to the front together. */
  hero: [
    {
      label: "City streets",
      clips: [
        { id: "clay-120s-03", title: "Wuhan riverfront promenade" },
        { id: "clay-300s-02", title: "Kraków street drive" },
        { id: "dusk-street", title: "Dusk shopfront" },
      ],
    },
    {
      label: "Unreal Engine scenes",
      clips: [
        { id: "ue-03-landscape-canyon", title: "Sandstone canyon walk" },
        { id: "ue-04-school-cartoon-japanese", title: "Japanese school rooftop" },
        { id: "ue-02-house-in-the-tropics", title: "Tropical villa grounds" },
      ],
    },
    {
      label: "Road and rail journeys",
      clips: [
        { id: "alpine-highway", title: "Alpine highway" },
        { id: "alpine-railway", title: "Alpine railway" },
        { id: "alpine-bus", title: "Alpine bus climb" },
      ],
    },
    {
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

  /* The original layouts with screened replacements for older game demos. */
  casePages: [
    [
      { id: "clay-120s-03", title: "Wuhan riverfront promenade", note: "2 min rollout" },
      { id: "clay-060s-01", title: "Mountain village stone lane", note: "1 min rollout" },
      { id: "church-nave", title: "Sunlit church nave", note: "Reconstructed white-box" },
      { id: "alpine-bus", title: "Alpine road, bus and riders", note: "Open-domain video" },
      { id: "clay-120s-02", title: "Watertown aerial survey", note: "2 min rollout" },
      { id: "meadow-path", title: "Meadow path", note: "Open-domain video" },
      { id: "desert-canyon", title: "Red-rock canyon road", note: "Reconstructed white-box" },
      { id: "clay-300s-02", title: "Kraków street drive", note: "5 min rollout" },
      { id: "dusk-street", title: "Dusk shopfront street", note: "Reconstructed white-box" },
      { id: "ue-03-landscape-canyon", title: "Sandstone canyon walk", note: "UE capture · 2 min" },
      { id: "ue-02-house-in-the-tropics", title: "Tropical villa grounds", note: "UE capture · 2 min" },
      { id: "aerial-forest", title: "Aerial forest road", note: "Reconstructed white-box" },
      { id: "clay-120s-05", title: "Chicago outbound rail", note: "2 min rollout" },
      { id: "ue-04-school-cartoon-japanese", title: "Japanese school rooftop", note: "UE capture · 2 min" },
      { id: "valley-path", title: "Alpine valley path", note: "Open-domain video" },
      { id: "clay-030s-02", title: "Passage Choiseul, Paris", note: "30 s rollout" },
      { id: "clay-030s-05", title: "Venice Grand Canal", note: "30 s rollout" },
      { id: "mall-corridor", title: "Mall glass corridor", note: "Open-domain video" },
      { id: "clay-600s-02", title: "Hooker Valley track", note: "10 min rollout" },
      { id: "clay-030s-04", title: "Galician headland path", note: "30 s rollout" },
      { id: "alpine-highway", title: "Alpine highway", note: "Open-domain video" },
      { id: "clay-300s-03", title: "Jura snow ridge", note: "5 min rollout" },
      { id: "alpine-railway", title: "Alpine railway", note: "Reconstructed white-box" },
      { id: "forest-trail", title: "Forest understory", note: "Reconstructed white-box" },
    ],
    [
      { id: "ue-03-landscape-canyon", title: "Sandstone canyon walk", note: "UE capture · 2 min" },
      { id: "dusk-street", title: "Dusk shopfront street", note: "Reconstructed white-box" },
      { id: "clay-120s-05", title: "Chicago outbound rail", note: "2 min rollout" },
      { id: "ue-02-house-in-the-tropics", title: "Tropical villa grounds", note: "UE capture · 2 min" },
      { id: "clay-120s-03", title: "Wuhan riverfront promenade", note: "2 min rollout" },
      { id: "alpine-railway", title: "Alpine railway", note: "Reconstructed white-box" },
      { id: "ue-04-school-cartoon-japanese", title: "Japanese school rooftop", note: "UE capture · 2 min" },
      { id: "church-nave", title: "Sunlit church nave", note: "Reconstructed white-box" },
      { id: "meadow-path", title: "Meadow path", note: "Open-domain video" },
      { id: "clay-030s-02", title: "Passage Choiseul, Paris", note: "30 s rollout" },
      { id: "clay-300s-02", title: "Kraków street drive", note: "5 min rollout" },
      { id: "desert-canyon", title: "Red-rock canyon road", note: "Reconstructed white-box" },
      { id: "clay-600s-02", title: "Hooker Valley track", note: "10 min rollout" },
      { id: "aerial-forest", title: "Aerial forest road", note: "Reconstructed white-box" },
      { id: "clay-120s-02", title: "Watertown aerial survey", note: "2 min rollout" },
      { id: "valley-path", title: "Alpine valley path", note: "Open-domain video" },
      { id: "clay-060s-01", title: "Mountain village stone lane", note: "1 min rollout" },
      { id: "clay-030s-05", title: "Venice Grand Canal", note: "30 s rollout" },
      { id: "alpine-bus", title: "Alpine road, bus and riders", note: "Open-domain video" },
      { id: "clay-030s-04", title: "Galician headland path", note: "30 s rollout" },
      { id: "forest-trail", title: "Forest understory", note: "Reconstructed white-box" },
      { id: "mall-corridor", title: "Mall glass corridor", note: "Open-domain video" },
      { id: "clay-300s-03", title: "Jura snow ridge", note: "5 min rollout" },
      { id: "alpine-highway", title: "Alpine highway", note: "Open-domain video" },
    ],
    [
      { id: "clay-120s-05", title: "Chicago outbound rail", note: "2 min rollout" },
      { id: "aerial-forest", title: "Aerial forest road", note: "Reconstructed white-box" },
      { id: "ue-03-landscape-canyon", title: "Sandstone canyon walk", note: "UE capture · 2 min" },
      { id: "church-nave", title: "Sunlit church nave", note: "Reconstructed white-box" },
      { id: "clay-120s-03", title: "Wuhan riverfront promenade", note: "2 min rollout" },
      { id: "clay-030s-02", title: "Passage Choiseul, Paris", note: "30 s rollout" },
      { id: "mall-corridor", title: "Mall glass corridor", note: "Open-domain video" },
      { id: "desert-canyon", title: "Red-rock canyon road", note: "Reconstructed white-box" },
      { id: "clay-120s-02", title: "Watertown aerial survey", note: "2 min rollout" },
      { id: "alpine-highway", title: "Alpine highway", note: "Open-domain video" },
      { id: "ue-04-school-cartoon-japanese", title: "Japanese school rooftop", note: "UE capture · 2 min" },
      { id: "dusk-street", title: "Dusk shopfront street", note: "Reconstructed white-box" },
      { id: "clay-030s-05", title: "Venice Grand Canal", note: "30 s rollout" },
      { id: "alpine-bus", title: "Alpine road, bus and riders", note: "Open-domain video" },
      { id: "clay-060s-01", title: "Mountain village stone lane", note: "1 min rollout" },
      { id: "meadow-path", title: "Meadow path", note: "Open-domain video" },
      { id: "forest-trail", title: "Forest understory", note: "Reconstructed white-box" },
      { id: "clay-300s-02", title: "Kraków street drive", note: "5 min rollout" },
      { id: "ue-02-house-in-the-tropics", title: "Tropical villa grounds", note: "UE capture · 2 min" },
      { id: "valley-path", title: "Alpine valley path", note: "Open-domain video" },
      { id: "clay-600s-02", title: "Hooker Valley track", note: "10 min rollout" },
      { id: "clay-030s-04", title: "Galician headland path", note: "30 s rollout" },
      { id: "alpine-railway", title: "Alpine railway", note: "Reconstructed white-box" },
      { id: "clay-300s-03", title: "Jura snow ridge", note: "5 min rollout" },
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
