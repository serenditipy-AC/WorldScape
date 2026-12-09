/* WorldScape 3.0 project page — the copy and clip lists that app.js injects.
   Every video is the model's own output (assets/clips, built by tools/clips.sh);
   no ground-truth footage is shown anywhere on the page. */
window.SITE = {
  /* ---------------- hero ring ----------------
     Four kinds of scene, two clips each. The two clips of a kind sit side by
     side on the ring and are brought to the front together. */
  hero: [
    {
      tab: "City streets",
      label: "City streets",
      description:
        "A dense Hong Kong street captured from a running engine, and a traffic-filled avenue built in an engine the renderer never saw in training. Facades, road markings and vehicles stay where the white-box geometry puts them.",
      clips: [
        { id: "hk-street", title: "Hong Kong street" },
        { id: "city-traffic", title: "City avenue, unseen engine" },
      ],
    },
    {
      tab: "Interaction",
      label: "First- and third-person interaction",
      description:
        "A first-person turn out of sunlight into shadow with the weapon in frame, and a character walking past stacked containers. The renderer follows the camera and the moving body without losing the scene around them.",
      clips: [
        { id: "container-fps", title: "Container yard, first person" },
        { id: "container-walk", title: "Container yard, third person" },
      ],
    },
    {
      tab: "Driving",
      label: "Driving at speed",
      description:
        "A banked concrete track held out from training, and a chase camera behind a car on the same kind of circuit. Banking, overhead pipework and bodywork keep their shape through fast camera motion.",
      clips: [
        { id: "banked-racer", title: "Banked racer, held-out track" },
        { id: "racer-chase", title: "Chase camera" },
      ],
    },
    {
      tab: "Clay to photoreal",
      label: "From coarse white-box clay",
      description:
        "Monocular videos reconstructed as untextured white-box scenes and rendered back along the source camera. Rock strata, scrub, stone and window light are all supplied by the renderer.",
      clips: [
        { id: "desert-canyon", title: "Red-rock canyon road" },
        { id: "church-nave", title: "Sunlit church nave" },
      ],
    },
  ],

  heroText: {
    prev: "Previous",
    next: "Next",
  },

  /* ---------------- case wall ----------------
     One uncategorised wall. `big` marks the four tiles shown at double size;
     on wide screens they are placed by the f1–f4 classes in style.css. */
  wall: [
    { id: "hk-street", title: "Hong Kong street", note: "Engine capture", big: 1 },
    { id: "alpine-bus", title: "Alpine road, bus and riders", note: "Open-domain video" },
    { id: "church-nave", title: "Sunlit church nave", note: "Reconstructed white-box" },
    { id: "castle-keep", title: "Castle keep", note: "Unseen engine" },
    { id: "aerial-forest", title: "Aerial forest road", note: "Reconstructed white-box" },
    { id: "container-fps", title: "Container yard, first person", note: "Engine capture" },
    { id: "valley-path", title: "Alpine valley path", note: "Open-domain video" },
    { id: "desert-explorer", title: "Desert explorer", note: "Engine capture" },
    { id: "dusk-street", title: "Dusk shopfront street", note: "Reconstructed white-box" },

    { id: "castle-courtyard", title: "Medieval castle courtyard", note: "Unseen engine", big: 2 },
    { id: "banked-racer", title: "Banked concrete racer", note: "Held-out track" },
    { id: "mall-corridor", title: "Mall glass corridor", note: "Open-domain video" },
    { id: "seaside-terrace", title: "Seaside terrace", note: "Engine capture" },
    { id: "forest-trail", title: "Forest understory", note: "Reconstructed white-box" },
    { id: "temple-runner", title: "Temple runner", note: "Unseen engine" },
    { id: "alpine-highway", title: "Alpine highway", note: "Open-domain video" },
    { id: "container-walk", title: "Container yard, third person", note: "Engine capture" },
    { id: "alpine-railway", title: "Alpine railway", note: "Reconstructed white-box" },

    { id: "desert-canyon", title: "Red-rock canyon road", note: "Reconstructed white-box", big: 3 },
    { id: "meadow-path", title: "Meadow path", note: "Open-domain video" },
    { id: "racer-chase", title: "Chase camera", note: "Engine capture" },
    { id: "canyon-walker", title: "Canyon walker", note: "Held-out engine scene" },
    { id: "city-traffic", title: "City avenue", note: "Unseen engine" },
    { id: "desert-temple", title: "Egyptian desert temple", note: "Unseen engine", big: 4 },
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
