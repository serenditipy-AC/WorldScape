/* WorldScape 3.0 project page — the copy and clip lists that app.js injects.
   Every video is the model's own output (assets/clips, built by tools/clips.sh);
   no ground-truth footage is shown anywhere on the page. */
window.SITE = {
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

  /* The three original wall layouts display distinct screened clips. */
  casePages: [
    [
      { id: "clay-030s-05", title: "Venice Grand Canal", note: "30 s rollout" },
      { id: "clay-060s-01", title: "Mountain village stone lane", note: "1 min rollout" },
      { id: "clay-300s-03", title: "Jura snow ridge", note: "5 min rollout" },
      { id: "clay-120s-03", title: "Wuhan riverfront promenade", note: "2 min rollout" },
      { id: "clay-600s-02", title: "Hooker Valley track", note: "10 min rollout" },
      { id: "ue-03-landscape-canyon-at-010s", title: "Sandstone canyon walk", note: "UE capture · 2 min · 0:10–0:18" },
      { id: "clay-120s-02-at-018s", title: "Watertown aerial survey", note: "2 min rollout · 0:18–0:26" },
      { id: "clay-300s-02-at-146s", title: "Kraków street drive", note: "5 min rollout · 2:26–2:34" },
      { id: "clay-120s-05-at-010s", title: "Chicago outbound rail", note: "2 min rollout · 0:10–0:18" },
      { id: "ue-02-house-in-the-tropics-at-042s", title: "Tropical villa grounds", note: "UE capture · 2 min · 0:42–0:50" },
      { id: "ue-04-school-cartoon-japanese-at-034s", title: "Japanese school rooftop", note: "UE capture · 2 min · 0:34–0:42" },
      { id: "clay-300s-03-at-066s", title: "Jura snow ridge", note: "5 min rollout · 1:06–1:14" },
      { id: "clay-120s-03-at-066s", title: "Wuhan riverfront promenade", note: "2 min rollout · 1:06–1:14" },
      { id: "clay-120s-02-at-026s", title: "Watertown aerial survey", note: "2 min rollout · 0:26–0:34" },
      { id: "ue-03-landscape-canyon-at-034s", title: "Sandstone canyon walk", note: "UE capture · 2 min · 0:34–0:42" },
      { id: "clay-600s-02-at-266s", title: "Hooker Valley track", note: "10 min rollout · 4:26–4:34" },
      { id: "ue-02-house-in-the-tropics-at-034s", title: "Tropical villa grounds", note: "UE capture · 2 min · 0:34–0:42" },
      { id: "clay-300s-02-at-138s", title: "Kraków street drive", note: "5 min rollout · 2:18–2:26" },
      { id: "ue-04-school-cartoon-japanese-at-018s", title: "Japanese school rooftop", note: "UE capture · 2 min · 0:18–0:26" },
      { id: "clay-300s-03-at-082s", title: "Jura snow ridge", note: "5 min rollout · 1:22–1:30" },
      { id: "clay-120s-03-at-018s", title: "Wuhan riverfront promenade", note: "2 min rollout · 0:18–0:26" },
      { id: "clay-600s-02-at-066s", title: "Hooker Valley track", note: "10 min rollout · 1:06–1:14" },
      { id: "ue-02-house-in-the-tropics-at-106s", title: "Tropical villa grounds", note: "UE capture · 2 min · 1:46–1:54" },
      { id: "ue-04-school-cartoon-japanese-at-066s", title: "Japanese school rooftop", note: "UE capture · 2 min · 1:06–1:14" },
    ],
    [
      { id: "ue-03-landscape-canyon", title: "Sandstone canyon walk", note: "UE capture · 2 min" },
      { id: "dusk-street", title: "Dusk shopfront street", note: "Reconstructed white-box" },
      { id: "clay-300s-03-at-010s", title: "Jura snow ridge", note: "5 min rollout · 0:10–0:18" },
      { id: "clay-120s-03-at-058s", title: "Wuhan riverfront promenade", note: "2 min rollout · 0:58–1:06" },
      { id: "clay-030s-05-at-018s", title: "Venice Grand Canal", note: "30 s rollout · 0:18–0:26" },
      { id: "alpine-railway", title: "Alpine railway", note: "Reconstructed white-box" },
      { id: "ue-04-school-cartoon-japanese", title: "Japanese school rooftop", note: "UE capture · 2 min" },
      { id: "church-nave", title: "Sunlit church nave", note: "Reconstructed white-box" },
      { id: "meadow-path", title: "Meadow path", note: "Open-domain video" },
      { id: "clay-120s-02-at-010s", title: "Watertown aerial survey", note: "2 min rollout · 0:10–0:18" },
      { id: "clay-300s-02", title: "Kraków street drive", note: "5 min rollout" },
      { id: "desert-canyon", title: "Red-rock canyon road", note: "Reconstructed white-box" },
      { id: "clay-060s-01-at-018s", title: "Mountain village stone lane", note: "1 min rollout · 0:18–0:26" },
      { id: "aerial-forest", title: "Aerial forest road", note: "Reconstructed white-box" },
      { id: "clay-120s-05-at-018s", title: "Chicago outbound rail", note: "2 min rollout · 0:18–0:26" },
      { id: "valley-path", title: "Alpine valley path", note: "Open-domain video" },
      { id: "clay-600s-02-at-522s", title: "Hooker Valley track", note: "10 min rollout · 8:42–8:50" },
      { id: "ue-02-house-in-the-tropics-at-050s", title: "Tropical villa grounds", note: "UE capture · 2 min · 0:50–0:58" },
      { id: "alpine-bus", title: "Alpine road, bus and riders", note: "Open-domain video" },
      { id: "clay-300s-03-at-106s", title: "Jura snow ridge", note: "5 min rollout · 1:46–1:54" },
      { id: "forest-trail", title: "Forest understory", note: "Reconstructed white-box" },
      { id: "mall-corridor", title: "Mall glass corridor", note: "Open-domain video" },
      { id: "ue-02-house-in-the-tropics-at-082s", title: "Tropical villa grounds", note: "UE capture · 2 min · 1:22–1:30" },
      { id: "alpine-highway", title: "Alpine highway", note: "Open-domain video" },
    ],
    [
      { id: "clay-030s-04", title: "Galician headland path", note: "30 s rollout" },
      { id: "clay-030s-02", title: "Passage Choiseul, Paris", note: "30 s rollout" },
      { id: "clay-120s-02", title: "Watertown aerial survey", note: "2 min rollout" },
      { id: "clay-120s-05", title: "Chicago outbound rail", note: "2 min rollout" },
      { id: "ue-02-house-in-the-tropics", title: "Tropical villa grounds", note: "UE capture · 2 min" },
      { id: "clay-300s-03-at-018s", title: "Jura snow ridge", note: "5 min rollout · 0:18–0:26" },
      { id: "clay-120s-03-at-074s", title: "Wuhan riverfront promenade", note: "2 min rollout · 1:14–1:22" },
      { id: "clay-060s-01-at-010s", title: "Mountain village stone lane", note: "1 min rollout · 0:10–0:18" },
      { id: "ue-03-landscape-canyon-at-018s", title: "Sandstone canyon walk", note: "UE capture · 2 min · 0:18–0:26" },
      { id: "clay-030s-05-at-010s", title: "Venice Grand Canal", note: "30 s rollout · 0:10–0:18" },
      { id: "clay-300s-02-at-154s", title: "Kraków street drive", note: "5 min rollout · 2:34–2:42" },
      { id: "clay-600s-02-at-010s", title: "Hooker Valley track", note: "10 min rollout · 0:10–0:18" },
      { id: "ue-04-school-cartoon-japanese-at-010s", title: "Japanese school rooftop", note: "UE capture · 2 min · 0:10–0:18" },
      { id: "clay-300s-03-at-098s", title: "Jura snow ridge", note: "5 min rollout · 1:38–1:46" },
      { id: "clay-120s-03-at-082s", title: "Wuhan riverfront promenade", note: "2 min rollout · 1:22–1:30" },
      { id: "clay-600s-02-at-018s", title: "Hooker Valley track", note: "10 min rollout · 0:18–0:26" },
      { id: "ue-02-house-in-the-tropics-at-098s", title: "Tropical villa grounds", note: "UE capture · 2 min · 1:38–1:46" },
      { id: "ue-04-school-cartoon-japanese-at-050s", title: "Japanese school rooftop", note: "UE capture · 2 min · 0:50–0:58" },
      { id: "ue-03-landscape-canyon-at-106s", title: "Sandstone canyon walk", note: "UE capture · 2 min · 1:46–1:54" },
      { id: "clay-120s-03-at-010s", title: "Wuhan riverfront promenade", note: "2 min rollout · 0:10–0:18" },
      { id: "clay-600s-02-at-082s", title: "Hooker Valley track", note: "10 min rollout · 1:22–1:30" },
      { id: "ue-02-house-in-the-tropics-at-090s", title: "Tropical villa grounds", note: "UE capture · 2 min · 1:30–1:38" },
      { id: "ue-04-school-cartoon-japanese-at-042s", title: "Japanese school rooftop", note: "UE capture · 2 min · 0:42–0:50" },
      { id: "ue-04-school-cartoon-japanese-at-074s", title: "Japanese school rooftop", note: "UE capture · 2 min · 1:14–1:22" },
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
