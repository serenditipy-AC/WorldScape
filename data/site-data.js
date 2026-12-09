/* WorldScape 3.0 project page — all page copy that app.js injects.
   Numbers come from data/metrics.js (generated from the asset manifests);
   nothing here restates a measurement that the manifests already carry. */
window.SITE = {
  /* ---------------- hero carousel ---------------- */
  hero: [
    {
      tab: "Long-horizon city",
      caseId: "01_hong_kong_street_30s",
      video: "assets/hero/urban.mp4",
      poster: "assets/hero/urban.jpg",
      geo: "assets/hero/urban_geo.mp4",
      geoPoster: "assets/hero/urban_geo.jpg",
      geoLabel: "White-box clay input",
      label: "A city street, one continuous causal stream",
      description:
        "The same white-box proxy drives causally generated frames down a dense Hong Kong street. Four denoising steps per chunk, a bounded KV history and a turn-aware cache reset keep the facades, the footbridge and the road markings where the geometry put them.",
      meta: ["720-frame rollout", "4-step causal student", "clay input"],
    },
    {
      tab: "Engine interaction",
      caseId: "02_ue_container_fps_401f",
      video: "assets/hero/interaction.mp4",
      poster: "assets/hero/interaction.jpg",
      geo: "assets/hero/interaction_geo.mp4",
      geoPoster: "assets/hero/interaction_geo.jpg",
      geoLabel: "White-box clay input",
      label: "First-person interaction inside a running engine",
      description:
        "A container yard shot from the hip: the renderer follows a hard turn out of sunlight into shadow while the weapon, the pallets and the stacked containers hold their silhouettes against the proxy.",
      meta: ["401 frames · 16.7 s", "in-domain engine capture", "clay input"],
    },
    {
      tab: "Held-out driving",
      caseId: "03_ue_banked_racer_401f",
      video: "assets/hero/driving.mp4",
      poster: "assets/hero/driving.jpg",
      geo: "assets/hero/driving_geo.mp4",
      geoPoster: "assets/hero/driving_geo.jpg",
      geoLabel: "Surface-normal input",
      label: "A held-out track the renderer never trained on",
      description:
        "Steep banking, overhead industrial pipework and a metallic green car, all unseen in training. Perspective stays consistent through the full 401-frame rollout.",
      meta: ["401 frames · 16.7 s", "held-out test track", "normal-map input"],
    },
    {
      tab: "Clay to photoreal",
      caseId: "04_white_clay_desert_canyon_401f",
      video: "assets/hero/whitebox.mp4",
      poster: "assets/hero/whitebox.jpg",
      geo: "assets/hero/whitebox_geo.mp4",
      geoPoster: "assets/hero/whitebox_geo.jpg",
      geoLabel: "Surface-normal input",
      label: "Rough reconstructed geometry and one photograph",
      description:
        "No textures, no lighting rig: a coarse white-box reconstruction of a canyon road plus a single reference frame. The renderer supplies the rock strata, the scrub and the dust for 401 frames.",
      meta: ["401 frames · 13.4 s", "coarse reconstructed proxy", "one reference frame"],
    },
  ],

  heroText: {
    render: "Neural render",
    hint: "Move across the video to compare with its input",
    open: "Open this rollout",
    pause: "Pause",
    play: "Play",
  },

  figureDims: {
    architecture: [2200, 1082], agentic_runtime: [2200, 541], agentic_editing: [2000, 1068],
    render_training: [2200, 951], multiagent_pipeline: [2200, 998], memory_pyramid: [2200, 998],
    data_samples: [2000, 616], corpus_scale: [2000, 972], whitebox_pairs: [2000, 1150],
    annotation_evidence: [2000, 799], magic_village: [2200, 2879], hong_kong_v2: [2200, 2879],
    photo_cases: [1800, 963], expansion_portal: [2000, 615], in_process_editing: [2000, 615],
    hand_interaction: [2000, 896], runtime_pipeline: [2000, 843], distillation: [2000, 1614],
    whitebox_assets: [1800, 843], studio_inspection: [2000, 1167], ue_proxy_details: [1800, 698],
    frame_pairs: [2000, 864], pedestrian_frames: [1800, 443],
  },

  /* ---------------- render showcase gallery ---------------- */
  caseLabels: {
    "01_hong_kong_street_30s": {
      title: "Hong Kong street, 30 s",
      sub: "720 frames in one causal stream, with clay, depth and normals supplied",
      domain: "Long-horizon urban · engine capture",
      group: "engine capture",
      lede: "The longest rollout in the set. Colour and structure hold from the opening frame to frame 720, with no drift into saturation and no collapse at the turns.",
    },
    "02_ue_container_fps_401f": {
      title: "Container yard, first person",
      sub: "Sunlight to shadow through a narrow lane, weapon in frame",
      domain: "Engine interaction · in-domain",
      group: "engine capture",
      lede: "The strongest paired score among the engine clips, and it improves over the rollout: specular highlights on the weapon and the ribbed container walls survive a hard turn.",
    },
    "03_ue_banked_racer_401f": {
      title: "Banked concrete racer",
      sub: "Steep camber, overhead pipework, metallic green bodywork",
      domain: "Engine capture · held-out track",
      group: "held-out engine",
      lede: "A held-out track. The renderer keeps the banking angle and the overhead pipes geometrically consistent across the full clip.",
    },
    "04_white_clay_desert_canyon_401f": {
      title: "Red-rock canyon road",
      sub: "401 frames from coarse clay geometry and one reference frame",
      domain: "Reconstructed real video · held-out clay",
      group: "held-out clay",
      lede: "Everything beyond the silhouette is invented: strata on the mesa walls, roadside scrub, haze on the horizon. The road itself stays exactly where the proxy puts it.",
    },
    "05_white_clay_church_nave": {
      title: "Sunlit church nave",
      sub: "Window light, chandeliers, stained glass, stone arcade",
      domain: "Reconstructed real video · held-out clay",
      group: "held-out clay",
      lede: "Interiors are the hardest case for coarse proxies: the arcade columns and pews are blocks in the input, and the renderer has to decide what stone and varnished wood look like under warm window light.",
    },
    "06_white_clay_alpine_railway": {
      title: "Alpine railway, first person",
      sub: "Snow, rail reflections, pine slopes, station canopy ahead",
      domain: "Reconstructed real video · held-out clay",
      group: "held-out clay",
      lede: "Cool shadow and warm sun on snow, with specular rails — appearance cues the geometry says nothing about.",
    },
    "07_white_clay_dusk_street": {
      title: "Dusk shopfront street",
      sub: "Warm shop windows, parked jeep, close tree-trunk parallax",
      domain: "Reconstructed real video · held-out clay",
      group: "held-out clay",
      lede: "A near-field trunk sweeps past the camera while shop windows glow behind it. Parallax and light stay separable.",
    },
    "08_real_alpine_road_bus": {
      title: "Alpine road, bus and riders",
      sub: "Two independent moving subjects on a stone-walled road",
      domain: "Open-domain real video · held out",
      group: "real video",
      lede: "The highest paired score in the set. Geometry here is estimated from the RGB frames alone, and the reconstruction of the bus, the cyclists and the stone wall is close to the source.",
    },
    "09_real_mall_glass_corridor": {
      title: "Mall glass corridor",
      sub: "Polished-floor mirror reflections and transparent door frames",
      domain: "Open-domain real video · held out",
      group: "real video",
      lede: "Reflections and transparency are view-dependent and have no counterpart in the depth or normal buffers. The renderer still places them consistently.",
    },
    "10_matrixgame_medieval_castle": {
      title: "Medieval castle courtyard",
      sub: "Boxes and cylinders in, stone keep and alpine backdrop out",
      domain: "External engine · zero-shot",
      group: "external engine",
      lede: "Geometry from an external engine the renderer has never seen, built from boxes, cylinders and spheres, and rendered as a stone keep under snow-capped peaks.",
    },
    "11_matrixgame_ancient_egypt": {
      title: "Egyptian desert temple",
      sub: "A minimal colonnade becomes sunlit sandstone",
      domain: "External engine · zero-shot",
      group: "external engine",
      lede: "Bare columns and a sphere, rendered as sunlit sandstone with hard palm shadows and a running figure.",
    },
  },

  caseRows: [
    {
      title: "Running engines",
      sub: "Synchronised capture: RGB, depth, normals, clay and the control log from the same simulation step",
      cases: ["01_hong_kong_street_30s", "02_ue_container_fps_401f", "03_ue_banked_racer_401f"],
    },
    {
      title: "Reconstructed real scenes",
      sub: "Monocular clips turned into editable white-box programs, then rendered back along the source camera",
      cases: [
        "04_white_clay_desert_canyon_401f",
        "05_white_clay_church_nave",
        "06_white_clay_alpine_railway",
        "07_white_clay_dusk_street",
      ],
    },
    {
      title: "Open-domain real video",
      sub: "Geometry estimated from the RGB frames themselves — no engine, no reconstruction",
      cases: ["08_real_alpine_road_bus", "09_real_mall_glass_corridor"],
    },
    {
      title: "An engine it never trained on",
      sub: "Low-poly proxies from an external engine, rendered zero-shot",
      cases: ["10_matrixgame_medieval_castle", "11_matrixgame_ancient_egypt"],
    },
  ],

  dialog: {
    output: "Model output",
    comparison: "Four-up comparison",
    panels: "depth · normals · output · ground truth",
    panelsClay: "clay · normals · output · ground truth",
    panelsNoGt: "depth · normals · output · reference",
    reference: "Appearance reference I₀ given to the renderer",
    prompt: "Window prompt",
    ssim: "SSIM vs. ground truth",
    graySsim: "Gray SSIM vs. ground truth",
    lateSsim: "SSIM, final third",
    ssimBy10: "SSIM per 10 s",
    motionMae: "Moving-region MAE",
    temporalMae: "Frame-to-frame MAE",
    metrics: "Paired metrics",
    sampler: "Sampler",
    split: "Split",
  },

  /* ---------------- drag-to-compare ---------------- */
  compares: [
    {
      case: "01_hong_kong_street_30s",
      phase: "late",
      left: "clay",
      right: "generated",
      leftLabel: "Clay proxy",
      rightLabel: "Model output",
      caption:
        "<b>Frame 696 of 720.</b> Twenty-nine seconds into a single causal stream, the untextured proxy and the render still describe the same street.",
    },
    {
      case: "05_white_clay_church_nave",
      phase: "mid",
      left: "depth",
      right: "generated",
      leftLabel: "Input depth",
      rightLabel: "Model output",
      caption:
        "<b>Church nave.</b> Blocked-out columns and pews in the depth buffer; stone, varnish and window light in the output.",
    },
    {
      case: "10_matrixgame_medieval_castle",
      phase: "mid",
      left: "normal",
      right: "generated",
      leftLabel: "Input normals",
      rightLabel: "Model output",
      caption:
        "<b>External engine, zero-shot.</b> Boxes and cylinders from an engine outside the training corpus, rendered as a stone keep under snow-capped peaks.",
    },
    {
      case: "08_real_alpine_road_bus",
      phase: "mid",
      left: "generated",
      right: "gt",
      leftLabel: "Model output",
      rightLabel: "Source video",
      caption:
        "<b>Open-domain held-out clip.</b> Output against the real frame it was never shown: two moving subjects, a stone wall and a cloudy sky.",
    },
  ],

  keyframeGrid: {
    case: "02_ue_container_fps_401f",
    phaseLabels: { early: "Frame 40", mid: "Frame 200", late: "Frame 385" },
    channels: [
      { key: "clay", label: "Clay proxy", color: "#6a7790" },
      { key: "depth", label: "Camera-axis depth", color: "#2f5fd0" },
      { key: "normal", label: "Surface normals", color: "#8e5bd0" },
      { key: "generated", label: "Model output", color: "#10806a" },
      { key: "gt", label: "Ground truth", color: "#9aa0a6" },
    ],
  },

  /* ---------------- throughput ---------------- */
  throughput: {
    title: "Renderer throughput at 480×864",
    rows: [
      { label: "Stage 1 causal teacher", sub: "30 steps · rolling KV window", fps: 1.77, steps: 30 },
      { label: "Stage 1 causal teacher", sub: "30 steps · periodic KV reset", fps: 2.19, steps: 30 },
      { label: "Stage 2 distilled student", sub: "4 steps · prefix recomputation, H = 21", fps: 2.64, steps: 4, distilled: true },
      { label: "Stage 2 distilled student", sub: "4 steps · within-chunk KV reuse, turn-aware reset", fps: 5.36, steps: 4, distilled: true },
      { label: "Deployed streaming (default)", sub: "4 steps · parallel execution, light decoder, graph replay", fps: 30.27, steps: 4, deployed: true },
      { label: "Deployed streaming", sub: "3 steps · reduced-step schedule", fps: 35.13, steps: 3, deployed: true },
      { label: "Deployed streaming", sub: "2 steps · reduced-step schedule", fps: 58.64, steps: 2, deployed: true },
    ],
  },

  /* ---------------- conditioning study ---------------- */
  conditionStudy: {
    baseLabel: "all inputs",
    deltaSuffix: "dB vs. all inputs",
    casesWord: "windows",
    scenes: [
      { label: "Architectural interior", stem: "spatial-4" },
      { label: "Desert canyon road", stem: "white-clay-desert" },
      { label: "Church interior", stem: "white-clay-church" },
      { label: "Snow-mountain railway", stem: "white-clay-rail" },
    ],
    conditions: [
      { key: "full", label: "All inputs", base: true, group: "完整条件 · CFG 1" },
      { key: "empty_text", label: "No prompt", group: "空文本 · CFG 1" },
      { key: "no_ref", label: "No reference image", group: "无参考图 · CFG 1" },
      { key: "depth_only", label: "Depth only", group: "仅深度几何 · CFG 1" },
      { key: "normal_only", label: "Normals only", group: "仅法线几何 · CFG 1" },
    ],
  },

  groupChart: {
    casesWord: "cases",
    groups: [
      { key: "SpatialVID 留出", label: "Open-domain real video, held out", color: "var(--accent)" },
      { key: "UE V7 训练内", label: "Engine capture, in-domain", color: "var(--render)" },
      { key: "旧 UE 留出", label: "Engine capture, earlier held-out set", color: "#6fb3a4" },
      { key: "SpatialVID 粗模留出", label: "Reconstructed clay, held out", color: "var(--geo)" },
    ],
  },

  evalTable: {
    groups: {
      "SpatialVID 留出": "Open-domain real video, held out — geometry estimated from the RGB frames",
      "旧 UE 留出": "Engine capture, earlier held-out set",
      "UE V7 训练内": "Engine capture, in-domain",
      "SpatialVID 粗模留出": "Reconstructed white-box clay, held out",
    },
    cases: {
      "spatial-1": "City road with cyclists and oncoming bus",
      "spatial-2": "Forest walking trail",
      "spatial-3": "Waterfront",
      "spatial-4": "Architectural interior",
      "spatial-5": "Open terrain",
      "ue-test-city-80": "City, window 80",
      "ue-test-city-160": "City, window 160",
      "ue-test-racer-240": "Racer, window 240",
      "ue-test-valley-320": "Valley, window 320",
      "ue-v7-city": "City",
      "ue-v7-fps": "First-person interaction",
      "ue-v7-racer": "Racer",
      "ue-v7-valley": "Valley",
      "white-clay-desert": "Desert canyon road",
      "white-clay-church": "Church interior",
      "white-clay-forest": "Forest understory, close range",
      "white-clay-dusk": "Dusk street",
      "white-clay-rail": "Snow-mountain railway",
      "white-clay-aerial": "Aerial forest road",
    },
  },
};
