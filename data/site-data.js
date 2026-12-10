/* WorldScape 3.0 project page — the copy and clip lists that app.js injects.
   Every video is the model's own output (assets/clips, built by tools/clips.sh);
   no ground-truth footage is shown anywhere on the page. */
window.SITE = {
  clipRevision: "20261210-castle-cases",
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

  /* The original clip order with the marked cases replaced. */
  casePages: [
    [
      { id: "hk-street", title: "Hong Kong street", note: "Engine capture" },
      { id: "clay-300s-03", title: "Jura snow ridge", note: "5 min rollout" },
      { id: "church-nave", title: "Sunlit church nave", note: "Reconstructed white-box" },
      { id: "alpine-bus", title: "Alpine road, bus and riders", note: "Open-domain video" },
      { id: "container-fps", title: "Container yard, first person", note: "Engine capture" },
      { id: "meadow-path", title: "Meadow path", note: "Open-domain video" },
      { id: "desert-canyon", title: "Red-rock canyon road", note: "Reconstructed white-box" },
      { id: "clay-300s-02", title: "Kraków street drive", note: "5 min rollout" },
      { id: "dusk-street", title: "Dusk shopfront street", note: "Reconstructed white-box" },
      { id: "ue-03-landscape-canyon", title: "Sandstone canyon walk", note: "UE capture · 2 min" },
      { id: "container-walk", title: "Container yard, third person", note: "Engine capture" },
      { id: "aerial-forest", title: "Aerial forest road", note: "Reconstructed white-box" },
      { id: "banked-racer", title: "Banked concrete racer", note: "Held-out track" },
      { id: "ue-04-school-cartoon-japanese", title: "Japanese school rooftop", note: "UE capture · 2 min" },
      { id: "valley-path", title: "Alpine valley path", note: "Open-domain video" },
      { id: "clay-120s-03-at-058s", title: "Wuhan riverfront promenade", note: "2 min rollout" },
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
      { id: "ue-03-landscape-canyon", title: "Sandstone canyon walk", note: "UE capture · 2 min" },
      { id: "dusk-street", title: "Dusk shopfront street", note: "Reconstructed white-box" },
      { id: "banked-racer", title: "Banked concrete racer", note: "Held-out track" },
      { id: "container-walk", title: "Container yard, third person", note: "Engine capture" },
      { id: "hk-street", title: "Hong Kong street", note: "Engine capture" },
      { id: "alpine-railway", title: "Alpine railway", note: "Reconstructed white-box" },
      { id: "ue-04-school-cartoon-japanese", title: "Japanese school rooftop", note: "UE capture · 2 min" },
      { id: "church-nave", title: "Sunlit church nave", note: "Reconstructed white-box" },
      { id: "meadow-path", title: "Meadow path", note: "Open-domain video" },
      { id: "clay-120s-03-at-058s", title: "Wuhan riverfront promenade", note: "2 min rollout" },
      { id: "clay-300s-02", title: "Kraków street drive", note: "5 min rollout" },
      { id: "desert-canyon", title: "Red-rock canyon road", note: "Reconstructed white-box" },
      { id: "racer-chase", title: "Chase camera", note: "Engine capture" },
      { id: "aerial-forest", title: "Aerial forest road", note: "Reconstructed white-box" },
      { id: "container-fps", title: "Container yard, first person", note: "Engine capture" },
      { id: "valley-path", title: "Alpine valley path", note: "Open-domain video" },
      { id: "clay-300s-03", title: "Jura snow ridge", note: "5 min rollout" },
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
      { id: "ue-03-landscape-canyon", title: "Sandstone canyon walk", note: "UE capture · 2 min" },
      { id: "church-nave", title: "Sunlit church nave", note: "Reconstructed white-box" },
      { id: "hk-street", title: "Hong Kong street", note: "Engine capture" },
      { id: "clay-120s-03-at-058s", title: "Wuhan riverfront promenade", note: "2 min rollout" },
      { id: "mall-corridor", title: "Mall glass corridor", note: "Open-domain video" },
      { id: "desert-canyon", title: "Red-rock canyon road", note: "Reconstructed white-box" },
      { id: "container-fps", title: "Container yard, first person", note: "Engine capture" },
      { id: "alpine-highway", title: "Alpine highway", note: "Open-domain video" },
      { id: "ue-04-school-cartoon-japanese", title: "Japanese school rooftop", note: "UE capture · 2 min" },
      { id: "dusk-street", title: "Dusk shopfront street", note: "Reconstructed white-box" },
      { id: "seaside-terrace", title: "Seaside terrace", note: "Engine capture" },
      { id: "alpine-bus", title: "Alpine road, bus and riders", note: "Open-domain video" },
      { id: "clay-300s-03", title: "Jura snow ridge", note: "5 min rollout" },
      { id: "meadow-path", title: "Meadow path", note: "Open-domain video" },
      { id: "forest-trail", title: "Forest understory", note: "Reconstructed white-box" },
      { id: "clay-300s-02", title: "Kraków street drive", note: "5 min rollout" },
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
