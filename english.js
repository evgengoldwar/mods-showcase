const modsEN = [
  {
    "id": "wayfarmap",
    "name": "WayFarMap",
    "repo": "Wayfarer-s-Map",
    "label": "World map",
    "branch": "master",
    "sha": "e5c7dab91eaa888d6c2a2e8705182836ceaef1ef",
    "cover": "base",
    "intro": "Scout the terrain in 2D. Switch to 3D, rotate your base and peel back the roof one layer at a time.",
    "title": "A slice through your world",
    "chapters": [
      [
        "3D map",
        "Turn on “Record blocks” and explore the chunks you want to map. Orbit a mountain, tilt the camera or inspect a build from any angle.",
        [
          [
            "map-grove",
            "A cherry grove in 3D"
          ],
          [
            "map-rock",
            "The river from the opposite bank"
          ],
          [
            "map-detail",
            "A closer look at the canopy"
          ],
          [
            "map-orbit",
            "The view from the lake"
          ],
          [
            "map-modes",
            "Switching map modes"
          ],
          [
            "base",
            "An industrial base exported from WayFarMap"
          ]
        ]
      ],
      [
        "Height slices",
        "Press C and move the slice one block at a time to see where a pipe dips below the floor. Turn on “Keep whole chunks” to see deeper underground.",
        [
          [
            "map-grove-cut",
            "A slice at Y = 69"
          ],
          [
            "map-grove",
            "The same grove with all layers visible"
          ]
        ]
      ],
      [
        "2D map",
        "Switch layers over the same patch of land. See block colors, hide grass and flowers, trace elevation changes on a topographic map or find the edges of each biome.",
        [
          [
            "map-flat",
            "Surface view"
          ],
          [
            "map-bare",
            "Grass and flowers hidden"
          ],
          [
            "map-topo",
            "Terrain and contour lines"
          ],
          [
            "map-biomes",
            "Biome boundaries"
          ],
          [
            "map-cave",
            "An underground layer 16 blocks high"
          ]
        ]
      ],
      [
        "Minimap",
        "Choose a square map, a round compass or a 3D diorama for the corner of your screen. The minimap has its own layer, zoom and lighting settings.",
        [
          [
            "map-diorama",
            "A 3D diorama of the surrounding area"
          ],
          [
            "map-round",
            "Round compass"
          ],
          [
            "map-square",
            "Square minimap"
          ],
          [
            "mini-flat",
            "Surface view on the minimap"
          ],
          [
            "mini-bare",
            "Flowers and grass hidden"
          ],
          [
            "mini-topo",
            "Contour lines"
          ],
          [
            "mini-biomes",
            "Biome colors"
          ]
        ]
      ],
      [
        "Waypoints and exploration",
        "Mark an ore vein or a portal. If the server runs WayFarMap, you can share discoveries with your team. Server operators can load selected areas onto the map.",
        [
          [
            "map-options",
            "Position, size and zoom"
          ],
          [
            "map-help",
            "Map and waypoint controls"
          ],
          [
            "map-chunks",
            "Selecting an area to load"
          ]
        ]
      ]
    ],
    "compare": [
      "map-grove",
      "map-grove-cut",
      "Surface",
      "Slice at Y = 69",
      "What’s under the trees?"
    ],
    "keys": [
      [
        "M",
        "Open the world map"
      ],
      [
        "N",
        "Toggle the minimap"
      ],
      [
        "B / U",
        "Create a waypoint / open the list"
      ],
      [
        "K",
        "Cycle between caves, surface and auto"
      ],
      [
        "Q / E",
        "Rotate the 3D map"
      ],
      [
        "W / S",
        "Tilt the camera"
      ],
      [
        "C",
        "Toggle height slicing"
      ],
      [
        "Shift + wheel",
        "Raise or lower the slice"
      ]
    ],
    "install": "For a personal map, install WayFarMap on the client. Add it to the server to share maps and load selected areas. Before exploring, turn on “Record blocks” in the 3D settings.",
    "note": "The cherry grove comes from a 3D map of a test world. The industrial base is a saved WayFarMap export from a GTNH profile."
  },
  {
    "id": "wailareborn",
    "name": "WailaReborn",
    "label": "Block tooltips",
    "branch": "master",
    "sha": "709ca069f5a3b3e436fbe7537bab9853b1b00fc3",
    "cover": "waila-power",
    "intro": "Point at a block to see what’s in a chest, how much fuel a furnace has left or how much energy a GregTech machine has stored.",
    "title": "Inside the block",
    "chapters": [
      [
        "GregTech machines",
        "Check the centrifuge’s tanks, stored energy and output side. Point at the next machine to see whether it has enough EU for another recipe.",
        [
          [
            "waila-power",
            "A turbo centrifuge and its two tanks"
          ],
          [
            "waila-assembler",
            "Energy stored in an assembler"
          ],
          [
            "gt-basic",
            "Basic Macerator"
          ]
        ]
      ],
      [
        "Vanilla blocks",
        "Check the fuel and items in a furnace or see how much room is left in a chest. Hold Shift to reveal more detail.",
        [
          [
            "waila-furnace",
            "A furnace smelting items"
          ],
          [
            "chest-good",
            "Chest contents and empty slots"
          ]
        ]
      ],
      [
        "Tooltip settings",
        "Drag the tooltip into position. Adjust its size, the block model, border color and animation. Give energy, fuel and other gauges their own styles.",
        [
          [
            "waila-config",
            "Tooltip preview"
          ],
          [
            "waila-style",
            "Border colors and animation"
          ],
          [
            "waila-bars",
            "Gauge styles"
          ]
        ]
      ],
      [
        "Row order",
        "Keep energy in view, move extra details behind Shift and hide rows you don’t use. Blocks, entities and fluids each have their own settings.",
        [
          [
            "gt-rows",
            "Rows for a GregTech machine"
          ],
          [
            "waila-all",
            "All available groups"
          ]
        ]
      ]
    ],
    "compare": [
      "gt-off",
      "gt-on",
      "Waila",
      "WailaReborn",
      "One machine, two tooltips"
    ],
    "keys": [
      [
        "Num 0",
        "Open settings without the original Waila"
      ],
      [
        "Num 1",
        "Toggle the tooltip"
      ],
      [
        "Num 8 / 9",
        "Settings and visibility with Waila installed"
      ],
      [
        "Shift",
        "Show extra rows and inventory contents"
      ]
    ],
    "install": "Requires UniMixins. Basic tooltips work with a client install. For container contents, some effects and recipe progress, install WailaReborn on the server too. Storage permissions still apply."
  },
  {
    "id": "gtnhtweaks",
    "name": "GTNHTweaks",
    "label": "Visuals",
    "branch": "setup",
    "sha": "e20bc83b8556ba67a2c829e4da7d3abf0f84eda0",
    "cover": "tweaks-crumble",
    "intro": "Customize the look of GTNH. Change the loading screen, menus, item models and water effects independently.",
    "title": "From startup to the first raindrop",
    "chapters": [
      [
        "Loading screen and menu",
        "As the game loads, a wall takes shape from the modpack’s textures. It shatters to reveal the main menu and its animated circuit board.",
        [
          [
            "tweaks-crumble",
            "The wall breaks apart",
            "wall"
          ],
          [
            "tweaks-loading",
            "Elapsed time, memory and loading progress"
          ],
          [
            "tweaks-menu",
            "The GTNH main menu"
          ]
        ]
      ],
      [
        "Healing Axe models",
        "Pick one of eight models for the Healing Axe from Extra Utilities, including a fish tank, a living plant and a mechanical hand. You can change the model separately for your hand, the ground and your inventory.",
        [
          [
            "axe-aquarium",
            "A tank with a goldfish"
          ],
          [
            "axe-default",
            "The original Healing Axe"
          ],
          [
            "axe-slime",
            "A slime in a jar"
          ],
          [
            "axe-plant",
            "A potted plant"
          ],
          [
            "axe-flower",
            "A sunflower"
          ],
          [
            "axe-mech",
            "A mechanical hand"
          ]
        ]
      ],
      [
        "Ripples and splashes",
        "Raindrops send ripples across the water. A dropped item kicks up a foamy splash. Setting particles to Minimal hides both effects.",
        [
          [
            "tweaks-rain2",
            "Rain rippling across the water"
          ],
          [
            "tweaks-drop3",
            "A diamond hitting the water"
          ]
        ]
      ],
      [
        "Resource packs and mods",
        "Drag resource packs between lists and save their order in ten presets. Search installed mods by name, ID or author and check their dependencies.",
        [
          [
            "tweaks-packs",
            "Selecting and sorting resource packs"
          ],
          [
            "tweaks-mods",
            "Searching installed mods"
          ]
        ]
      ],
      [
        "Module settings",
        "Press F7, enable the modules you want and restart the client. This branch has separate settings for startup, menus, graphics and integrations.",
        [
          [
            "tweaks-options",
            "Modules and loading options"
          ]
        ]
      ]
    ],
    "compare": [
      "axe-default",
      "axe-aquarium",
      "Healing Axe",
      "Fish tank",
      "Turn the Healing Axe into a fish tank"
    ],
    "keys": [
      [
        "F7",
        "Open GTNHTweaks settings"
      ],
      [
        "1 – 0",
        "Select a resource pack preset in the pack menu"
      ],
      [
        "Left click",
        "Hold and drag a resource pack"
      ]
    ],
    "install": "Visual modules run on the client. The Healing Axe models require Extra Utilities. On the setup branch, only buttons and logs are enabled by default. Enable your preferred modules and restart the game."
  },
  {
    "id": "lagfinder",
    "name": "LagFinder",
    "label": "Performance",
    "branch": "Setup",
    "sha": "6eefeb4f882ee409dd6789e61cc36eaae123ce50",
    "cover": "lag-report",
    "intro": "Measure server ticks and client frames. Pick a spike on the graph to find out what slowed the game down.",
    "title": "Where the time goes",
    "chapters": [
      [
        "Start a scan",
        "Choose the client or server, then set the scan duration and filter. Alongside TPS and FPS, you can sample methods, inspect objects, track memory allocations and measure steady load.",
        [
          [
            "lag-menu",
            "Choosing a scan mode"
          ],
          [
            "lag-scan",
            "A 10-second server scan in progress"
          ]
        ]
      ],
      [
        "Server ticks",
        "See individual ticks, the average tick time and the slowest tick. Select a stretch of the graph and check the event handlers, entities and machines listed below.",
        [
          [
            "lag-report",
            "Server tick report"
          ]
        ]
      ],
      [
        "Client frames",
        "Return to the game during a scan and repeat the movement that makes your FPS drop. Find that moment on the frame graph and see how much time each rendering step took.",
        [
          [
            "lag-fps",
            "Client frame report"
          ]
        ]
      ],
      [
        "Saved scans",
        "Take the same route before and after a change, then compare the results. The log groups reports by type. Adjust thresholds and detail levels in settings.",
        [
          [
            "lag-logs",
            "Two local scans"
          ],
          [
            "lag-settings",
            "Profiling settings"
          ]
        ]
      ]
    ],
    "keys": [
      [
        "L",
        "Open LagFinder"
      ],
      [
        "1 / 2",
        "Scan ticks / frames"
      ],
      [
        "3 / 4",
        "Methods / objects in memory"
      ],
      [
        "5 / 6",
        "Allocations / steady load"
      ]
    ],
    "install": "Requires GTNHLib. A client install covers client scans. For server scans, install LagFinder on the server too. You must own the single-player world, be a server operator or have a ServerUtilities rank with permission to scan.",
    "note": "Both 10-second scans ran in a separate world with software rendering. The reports illustrate how to read the graphs. Rendering data for blocks with tile entities is incomplete in these runs."
  },
  {
    "id": "multiblockvisualizer",
    "name": "MultiblockVisualizer",
    "label": "Multiblocks",
    "branch": "setup",
    "sha": "b96f0f001cdf221868a0e30691ca47ee999ea5b6",
    "cover": "model-fusion-hatches",
    "intro": "Open a GregTech machine’s 3D schematic from your inventory. Check each layer, count components and locate hatch positions before you build.",
    "title": "A machine, layer by layer",
    "chapters": [
      [
        "From tooltip to 3D",
        "Hover over a controller. Supported structures show a key prompt in the tooltip. Hold Z for about 0.7 seconds to open the model.",
        [
          [
            "model-hint2",
            "Key prompt on a fusion reactor controller"
          ],
          [
            "model-blast",
            "Electric Blast Furnace"
          ]
        ]
      ],
      [
        "Layers and hatches",
        "Isolate a horizontal layer to count coils. Turn on “Hatches” to see valid positions, color-coded by hatch type.",
        [
          [
            "model-hatches",
            "Valid hatch positions"
          ],
          [
            "model-layer",
            "The furnace’s second layer"
          ],
          [
            "model-blast",
            "All layers together"
          ]
        ]
      ],
      [
        "Other controllers",
        "Change the machine tier and available build options. The list on the right updates to show the parts you need. Use the projection button to place the schematic in your world.",
        [
          [
            "model-fusion",
            "Fusion Reactor Mk I"
          ],
          [
            "model-fusion-hatches",
            "Color-coded hatch positions on the reactor"
          ],
          [
            "model-assembly",
            "Assembly Line"
          ]
        ]
      ]
    ],
    "compare": [
      "model-blast",
      "model-hatches",
      "All blocks",
      "Hatches",
      "Where can the hatches go?"
    ],
    "keys": [
      [
        "Z",
        "Hold while hovering over a controller"
      ],
      [
        "R / G",
        "Rotate / position the projection"
      ],
      [
        "H",
        "Show hatch positions"
      ],
      [
        "↑ / ↓",
        "Change the projected layer"
      ],
      [
        "Backspace",
        "Show every layer"
      ]
    ],
    "install": "This client-side GregTech mod requires GTNHLib, StructureLib, BlockRenderer6343 and NotEnoughItems. The tooltip appears on supported controllers that provide a structure definition."
  },
  {
    "id": "infohud",
    "name": "InfoHUD",
    "label": "Custom HUD",
    "branch": "master",
    "sha": "7f287eaabfef3b79eec7790bef6d6547fb3213e2",
    "cover": "info-hud",
    "intro": "Build an in-game HUD with tags. Show coordinates, effect timers and the stats you care about alongside your own notes.",
    "title": "Your HUD, line by line",
    "chapters": [
      [
        "HUD and effects",
        "See your biome, coordinates, time, Nether coordinates, TPS and a personal reminder. Effect icons, levels and timers appear in their own group.",
        [
          [
            "info-hud",
            "Exploration HUD and status effects"
          ]
        ]
      ],
      [
        "In-game editor",
        "Drag a group or a single line, adjust the scale and see your changes in the game. Status effects have their own area.",
        [
          [
            "info-editor",
            "Group boundaries in the editor"
          ]
        ]
      ],
      [
        "Tags and expressions",
        "Combine your own text with game data. Divide coordinates by eight and round the result to find a portal location in the Nether. Use conditions and colors to flag warnings.",
        [
          [
            "info-line",
            "Nether coordinate formula"
          ],
          [
            "info-tags",
            "Tag reference with current values"
          ]
        ]
      ]
    ],
    "keys": [
      [
        "J",
        "Open the editor"
      ],
      [
        "/hud edit",
        "Open the editor with a command"
      ],
      [
        "Shift + left click",
        "Detach a line from a group or put it back"
      ],
      [
        "Right click",
        "Open item settings"
      ],
      [
        "L",
        "Toggle the light level overlay"
      ]
    ],
    "install": "Requires GTNHLib. Install InfoHUD on the client and hide duplicate lines in your old HUD. Accurate server metrics require data from the server. Integration tags appear when the corresponding mods are installed.",
    "examples": [
      "{icon:minecraft:compass} &6{biome} &r· &a{x} {y} {z}",
      "{in_overworld}Nether portal · X {x/8|round} · Z {z/8|round}",
      "[&cLow FPS if {fps} < 60 else &aSmooth] &r· {fps} FPS",
      "&6Check your jetpack charge before takeoff"
    ]
  },
  {
    "id": "craftinspector",
    "name": "CraftInspector",
    "label": "AE2 autocrafting",
    "branch": "master",
    "sha": "7acefd225e948a4a7beb9b4e91fff145582da7b7",
    "cover": "order-history",
    "intro": "Find the component that held up an autocrafting job. Your ME network’s history shows what went into each order and how long each part took to craft.",
    "title": "What held up the order?",
    "chapters": [
      [
        "Two buttons in AE2",
        "Open Crafting Status. Below the CPU list, look for the book and quill icon and the clock. Turn on recording before you start an order. Jobs already in progress won’t appear in the history.",
        [
          [
            "order-book",
            "The book enables recording for new orders"
          ],
          [
            "order-clock",
            "The clock opens network history"
          ],
          [
            "order-status",
            "ME network crafting status"
          ]
        ]
      ],
      [
        "Network history",
        "Choose an order on the left. On the right, sort its components by time, quantity or name. Colors highlight the slowest steps. Some steps overlap, so adding their times can overstate the total.",
        [
          [
            "order-history",
            "Components and crafting times"
          ]
        ]
      ],
      [
        "Order summary",
        "Hover over the heading to see who placed the order and when it started. You’ll also see the crafting CPU, its memory and its co-processor count. By default, the network keeps ten completed orders.",
        [
          [
            "order-details",
            "Order details and CPU specs"
          ]
        ]
      ]
    ],
    "keys": [
      [
        "Book",
        "Record new orders"
      ],
      [
        "Clock",
        "Open ME network history"
      ],
      [
        "Heading",
        "Hover to see the order summary"
      ],
      [
        "Component",
        "Check planned quantities, items sent and items returned"
      ]
    ],
    "install": "Requires a compatible GTNH build of Applied Energistics 2. In multiplayer, install CraftInspector on both the client and server. Changing recording settings on a secured network requires the CRAFT permission.",
    "note": "These in-game screenshots show sample orders and CPUs in the AE2 interface."
  }
];
const featuresEN = {
  "wayfarmap": [
    [
      "3D world map",
      [
        [
          "Recording blocks",
          "Turn on “Record blocks” and walk around your base. The map stores your builds in 3D for each dimension. Recording is off by default, so revisit areas you explored with only the 2D map."
        ],
        [
          "Underground levels",
          "Enable “Keep whole chunks” to record mines and utility lines all the way down to bedrock. Full chunks take up more disk space."
        ],
        [
          "Camera controls",
          "Hold Q or E to rotate the view and W or S to tilt it between 15° and 90°. Press T for a top-down view, N to put north at the top or R to snap to the nearest preset angle."
        ],
        [
          "One-block slices",
          "Press C, then use Shift + scroll or Page Up and Page Down to move the cut one block at a time. Peel away the roof and follow a pipe under the floor. Press C again to restore the full building."
        ],
        [
          "Models and textures",
          "Examine GregTech machines, cables and pipes from any angle. The map renders connected Chisel textures, water colors, lighting and shadows. You can also show your player model with its skin, armor and walking animation."
        ],
        [
          "Image quality",
          "Choose 8, 16, 32 or 64 pixels per block and enable smoothing when zooming out. Use less detail for an overview or more for a close-up of a building. Set the thread count and region memory limit separately."
        ]
      ]
    ],
    [
      "Surface and caves",
      [
        [
          "2D surface map",
          "Recognize roads and shorelines by their block colors. The map accounts for resource pack textures, elevation, water and biome tints. Enable “See through glass” to look beneath a glass roof."
        ],
        [
          "Hide small plants",
          "Hide grass and flowers to see where the ground changes or find room to build. Trees and buildings stay visible as landmarks."
        ],
        [
          "Topography",
          "Compare elevations using color bands and contour lines. Adjust the contour interval to spot a gentle slope or gauge the height of a mountain pass."
        ],
        [
          "Biomes",
          "Search for a biome by name to dim the rest of the map and trace its borders. This view always uses daylight so the colors stay easy to tell apart."
        ],
        [
          "Caves",
          "Press K to cycle between automatic, always-on and disabled cave views. Auto mode shows caves underground and in the Nether. Switch back to the surface to open the full 3D map."
        ],
        [
          "Depth and solid rock",
          "Move a 16-block-high slice along the Y axis from 0 to 255. Show solid rock in black, in the colors of the blocks or in grayscale."
        ],
        [
          "Day and night",
          "Follow the in-game clock or lock the map to day or night. A night view makes it easy to spot a lit road and see where the lights end."
        ]
      ]
    ],
    [
      "Getting around",
      [
        [
          "Pan and zoom",
          "Press M, drag to pan and scroll to zoom in at the cursor. Press Space to recenter on your player. Choose whether the map reopens at your position or where you last looked."
        ],
        [
          "Player trail",
          "Show a fading trail of your route on the 2D map and minimap. Color it by speed or elevation. The trail clears when you leave the world or change dimensions."
        ],
        [
          "Dimensions and portals",
          "Open the dimension list to revisit explored areas. The map accounts for the 8:1 coordinate ratio between the Overworld and the Nether."
        ],
        [
          "Right-click actions",
          "Right-click the map to drop a quick waypoint, apply a preset or enter a name and coordinates. With permission to use /tp, you can teleport to the selected spot in your current dimension."
        ],
        [
          "Chunk and region grids",
          "Show 16 × 16 chunks and 512 × 512 regions. Choose which lines stay visible as you zoom out and adjust their thickness, color and opacity."
        ],
        [
          "Players and mobs",
          "Toggle nearby players, pets, passive mobs, neutral mobs and hostile mobs separately. Choose how their icons look and when names appear."
        ],
        [
          "Dropped items",
          "Filter out cobblestone and dirt, group identical items and set a search radius. Icons can flash before an item is due to despawn. The countdown starts when your client first sees the item."
        ],
        [
          "Quick toggles",
          "Remove unused toolbar buttons, set the interface scale and bind keys to layers you use often. The minimap has its own key bindings."
        ]
      ]
    ],
    [
      "Minimap and diorama",
      [
        [
          "Round or square",
          "Press N in-game to toggle the minimap. Use = and − to zoom. Pick its screen position and toggle the compass, coordinates, biome name and rotation with your view."
        ],
        [
          "Independent minimap view",
          "Enable “Own map view” to choose the standard surface, a view without small plants, topography or biomes. Set lighting, grids, mod layers and visible mobs separately from the world map."
        ],
        [
          "Live 3D diorama",
          "See nearby buildings, bridges, mobs and your character at an angle. The diorama uses blocks from the loaded world, so it works even when 3D map recording is off."
        ],
        [
          "Range and detail",
          "Choose a square 17, 33, 49, 65, 81 or 97 blocks across. With framebuffers enabled, set the diorama’s quality independently from 8 to 64 pixels per block."
        ],
        [
          "Underground diorama",
          "In caves, the minimap follows the passage closest to your elevation. A tunnel overhead won’t hide the corridor you’re walking through."
        ]
      ]
    ],
    [
      "Waypoints and team exploration",
      [
        [
          "Custom waypoints",
          "Press B to mark your current location. Set a name, coordinates and outline color, then choose an item for the 3D icon. Adjust the visibility range and beacon beam separately."
        ],
        [
          "Waypoint groups",
          "Press U to open the list, search by name or coordinates and drag a waypoint into a group. Hide a whole group with one toggle, or press H on the map to hide or show all waypoints."
        ],
        [
          "Death points",
          "A skull marks the spot where you died. Choose how many recent deaths to keep. With OpenBlocks, the waypoint can disappear automatically once your grave is gone."
        ],
        [
          "Share in chat",
          "Send a waypoint in chat. Another WayFarMap player can click “Add” to save the waypoint along with its group."
        ],
        [
          "Move between profiles",
          "Export your waypoints as JSON and import them into another profile. The map skips duplicates if you import the file again."
        ],
        [
          "Shared team map",
          "With WayFarMap and ServerUtilities on the server, joining a team shares explored areas across all dimensions, including caves. If two players mapped the same chunk, the newer record wins. The map catches up on changes when you rejoin."
        ],
        [
          "Teammates and shared groups",
          "Select a teammate in the list to locate them on the map. Share a waypoint group so the team sees your changes. You can hide someone else’s waypoint or save your own copy."
        ]
      ]
    ],
    [
      "Resources, networks and coverage",
      [
        [
          "Ore veins and fluids",
          "With VisualProspecting, search discovered veins and underground fluids by name, check their contents and mark deposits as depleted. Double-click a target to track it."
        ],
        [
          "Aura nodes",
          "Search Thaumcraft nodes recorded by TC Node Tracker for the mix of aspects you need. Track a node to find your way to it."
        ],
        [
          "GregTech power failures",
          "A red lightning bolt marks a power failure. Check when it happened and how often, search the records, add a waypoint or clear the entry after repairs."
        ],
        [
          "Pollution",
          "Compare pollution in neighboring chunks using server data. Colors show which thresholds have been crossed. Toggle smoothing to see individual chunks or a continuous cloud."
        ],
        [
          "AE2 wireless coverage",
          "Compare a wireless access point’s full range with the coverage on your floor. Open the access point or use the server component to get an accurate booster count."
        ],
        [
          "Chargers and drones",
          "Check wireless charging range for GregTech and Ender IO, along with available energy readings. A separate layer shows GregTech Drone Centre coverage. A T4 drone with a key works at any distance, even across dimensions."
        ],
        [
          "Mob protection",
          "Compare the ranges of GregTech Monster Repellators and Extra Utilities Chandeliers and Magnum Torches. These affect natural spawning. Mob spawners still work inside the marked areas."
        ],
        [
          "Flight zones",
          "Check where GregTech MagLev Pylons let you fly with a MagLev Harness and where Automagy Thaumostatic Spires refill a Thaumostatic Harness. Pylon coverage takes your elevation into account."
        ],
        [
          "Claims and chunk loading",
          "With ServerUtilities and Navigator, view claims in your current dimension. Hold Ctrl while selecting an area to claim it or Shift to keep it loaded. Server permissions and limits apply."
        ],
        [
          "Opis performance data",
          "With Opis on the server and the right permissions, see up to 100 of the slowest chunks. The loading layer distinguishes chunks near players from those held open by chunk loaders."
        ]
      ]
    ],
    [
      "Export and maintenance",
      [
        [
          "JourneyMap import",
          "In single-player, WayFarMap fills gaps on the Overworld surface map with a one-time import from JourneyMap. Waypoints from all dimensions go into a separate group. Explore caves again to map them."
        ],
        [
          "Map gallery",
          "Click the camera to capture the surface, topography, biomes or recorded caves. Saved 3D worlds support day and night views. Open the gallery to review your shots."
        ],
        [
          "PNG and interactive maps",
          "Save a single PNG or a zoomable local page in screenshots/wayfarmap/. To share the page, copy the entire folder, including its tiles, and open index.html in a browser."
        ],
        [
          "Operator area loading",
          "With operator rights or cheats enabled, select an area to record in 2D or in both 2D and 3D. The /wf regionload command reads existing terrain. The /wf chunkload command can generate new chunks."
        ],
        [
          "Processing queue",
          "Load all saved chunks in a dimension or just the missing ones. Track progress, stop jobs or cancel selected areas. Processing pauses when you change dimensions."
        ],
        [
          "Themes and language",
          "Choose one of eight interface themes or add your own through wayfarmap/CustomThemes or a resource pack. Set a separate language for map windows, tooltips and messages without changing Minecraft’s language."
        ],
        [
          "Storage and performance",
          "Check disk usage by world and dimension. Adjust scanning speed, autosave and log detail. Clear a selected area or confirm deletion of a dimension’s map while keeping its waypoints."
        ]
      ]
    ]
  ],
  "wailareborn": [
    [
      "Blocks under the crosshair",
      [
        [
          "Block name and model",
          "Aim at a block to see its name, source mod and distance. The 3D model reflects the block’s state and shows both halves of a door, bed or double chest. Press F3 + H to show technical IDs."
        ],
        [
          "Tools and mining",
          "Check whether your held tool can harvest the block. As you mine, a progress bar shows how close it is to breaking."
        ],
        [
          "Chests and storage",
          "See what’s inside and how many slots are occupied. Show the full list only while holding Shift to keep your view clear as you walk past storage."
        ],
        [
          "Furnaces and brewing stands",
          "Check a furnace’s input, fuel, output and smelting progress. Aim at a brewing stand to see how far along your potions are."
        ],
        [
          "Crops",
          "Check a crop’s growth stage and estimated time to maturity. For supported plants, the tooltip flags low light, dry soil or the time of day when they prevent growth."
        ],
        [
          "Redstone and mechanisms",
          "Read signal strength, repeater delay and comparator mode. See which mob a spawner creates, which disc a jukebox holds or which item is in a frame."
        ],
        [
          "Fluids",
          "Tell source blocks from flowing fluid and check temperature, density, viscosity and light level. Supported tanks show their contents and fill level."
        ]
      ]
    ],
    [
      "Industrial machines and ME networks",
      [
        [
          "Energy and steam",
          "Compare stored EU with a GregTech machine’s capacity. Steam appears alongside fluids, and compatible devices also report stored RF."
        ],
        [
          "Active recipe",
          "Check the elapsed time and total cycle length in seconds. Expand the details to see available inputs, outputs and the selected integrated circuit."
        ],
        [
          "GregTech maintenance",
          "Aim at a machine with a maintenance issue. When it reports a fault, the tooltip lists the tools you’ll need to fix it."
        ],
        [
          "AE2 network status",
          "Check channel usage, controller status and connected devices. Compare energy input with consumption and see which errors the network reports."
        ],
        [
          "Storage cells",
          "Compare bytes used with the number of item types stored. See which limit is keeping a new item out of the cell."
        ],
        [
          "AE2 autocrafting",
          "Check crafting storage capacity and the number of co-processors. See whether a current job is running or paused."
        ]
      ]
    ],
    [
      "Mobs and magic",
      [
        [
          "Mob stats",
          "An animated model appears alongside health, armor, equipped gear and active effects. Check a villager’s profession, a pet’s owner or a horse’s speed and jump height."
        ],
        [
          "Animal breeding",
          "See what to feed an animal, how to tame it, how long until it grows up and when it can breed again. Chickens also have a timer for their next egg."
        ],
        [
          "Thaumcraft",
          "Check the vis in an aura node or the contents of essentia containers. Some readings require Goggles of Revealing and knowledge of the relevant aspects."
        ],
        [
          "Botania and Blood Magic",
          "Check a Mana Pool’s reserves and transfer mode or inspect links between bound devices. A Blood Altar shows its tier, stored LP and recipe progress."
        ]
      ]
    ],
    [
      "Tooltip settings",
      [
        [
          "Panel shortcuts",
          "Num 0 opens settings and Num 1 toggles the panel. With Waila installed, use Num 8 and Num 9 instead. Hold Shift to show details or bind that action to another key or mouse button."
        ],
        [
          "Row visibility and order",
          "Search and drag rows into place separately for blocks, mobs and fluids. Set each row to appear all the time, only while holding Shift or never."
        ],
        [
          "Position and appearance",
          "Drag the panel into place and adjust its scale and model size. Start with a dark, light, vanilla or neon theme, then customize the background, opacity, corners, glow and border gradient."
        ],
        [
          "Target transitions",
          "When you switch targets, slide the tooltip in, fade it in, reveal it row by row or update it instantly. Adjust model rotation and border animation separately."
        ],
        [
          "Eight bar styles",
          "Give health, energy and recipe progress distinct looks. Adjust height, color, gradient, label position and number format. Styles include segments, stripes, waves and a thin line."
        ],
        [
          "Waila compatibility",
          "Keep your Waila data providers and turn on hideWaila to hide the original tooltip while the new panel is active."
        ],
        [
          "Data access",
          "Inventories, processes, effects and some integrations need WailaReborn on the server. It checks container access and ME network extraction rights. Set sendInventories to false to disable inventory sharing."
        ]
      ]
    ]
  ],
  "gtnhtweaks": [
    [
      "Module settings",
      [
        [
          "Choose your modules",
          "Press F7 in-game, select GTNHTweaks from the main menu, or click Config in the mod list. This build includes 20 modules across the client and server. Only buttons and logs are enabled on first launch."
        ],
        [
          "Find and change settings",
          "Press Ctrl + F to search by name, description, or config key. Use Tab and Shift + Tab to switch tabs. Save your changes and restart the game if a warning remains next to a setting."
        ],
        [
          "Quick access",
          "Add buttons for language, mods, and settings. The built-in list of the developer's projects lets you check GitHub releases, install updates, and remove mods."
        ]
      ]
    ],
    [
      "Startup and main menu",
      [
        [
          "Startup stages",
          "Track the current task, overall progress, memory use, and elapsed time. Compare with the previous launch to see whether your pack loads faster."
        ],
        [
          "Block wall",
          "A wall builds from the bottom up as the game loads, using textures from Minecraft and installed mods. Adjust how often modded textures appear."
        ],
        [
          "Final burst",
          "When the game is ready, the text fades and the blocks fly apart to reveal the main menu. Adjust the speed and sound or turn the transition off."
        ],
        [
          "GTNH circuit board",
          "The background responds to your cursor. Pulses travel along the traces in GregTech voltage tier colors. Menu buttons sit below the logo, alongside an optional startup timer."
        ],
        [
          "Minecraft and Forge screens",
          "Customize menus, inventory screens, text colors, and how much the world dims or blurs in the background. You can also cap the frame rate while menus are open."
        ],
        [
          "Mod browser",
          "Search by mod name, ID, or author. Read the description, check dependencies and bundled modules, and open the available settings."
        ]
      ]
    ],
    [
      "Resource packs",
      [
        [
          "Drag and reorder",
          "Drag packs between lists and rearrange active packs to set their priority. Click Done to apply changes. If the list is unchanged, the game skips the reload."
        ],
        [
          "Ten presets",
          "Save your active packs and their order in one of ten slots. Press 1–0 to switch presets. Any packs missing from disk are skipped."
        ],
        [
          "Browse and install",
          "Open the resource pack browser to preview packs and check for updates. The selection includes Minecraft 1.7.10 packs from Modrinth and resources from the GTNH wiki."
        ]
      ]
    ],
    [
      "World and movement",
      [
        [
          "Rain ripples",
          "Each raindrop that lands on exposed, still water sends out rings. Adjust rainRipples to control how many appear."
        ],
        [
          "Splashes and foam",
          "Drop an item into water from a height or jump in yourself. The width and speed of the item, player, or mob determine the size of the splash. The Minimal particle setting hides the spray."
        ],
        [
          "Weather and foliage",
          "Tune rain, snow, and dust particles. Falling leaves sway gently as they drift to the ground."
        ],
        [
          "Breaking blocks",
          "Broken blocks scatter into tiny cubes that keep the original texture. They bounce off surfaces and shrink before disappearing."
        ],
        [
          "Dropped items",
          "Items tumble through the air and come to rest on the ground. Stacks appear as several objects. Pickup rules stay the same."
        ],
        [
          "Chunk animations",
          "Make new chunks rise, slide, or grow into view, either in waves or in random order. Chunks appear normally when an Angelica shader pack is active."
        ],
        [
          "Swimming and crawling",
          "On servers that allow the new poses, sneak through gaps 1.5 blocks high, sprint in water to swim, or crawl through a one-block gap."
        ],
        [
          "Block outline and camera shake",
          "Press O to adjust outline thickness, fill, color, rainbow mode, and visibility through obstacles. Camera shake has its own setting."
        ]
      ]
    ],
    [
      "Items and interface",
      [
        [
          "Eight Healing Axe models",
          "Change the Extra Utilities Healing Axe into a potted plant, aquarium, slime in a jar, fire spirit lantern, peashooter, sunflower, or one of two mechanical arms. Each model has its own animation and keeps the axe's abilities."
        ],
        [
          "Where models appear",
          "Set the 3D model separately for held items, inventory slots, and drops. With Backhand installed, it also appears in your off hand."
        ],
        [
          "3D Forestry bees",
          "Each species has its own look, headwear, and items it can hold. Animations and facial expressions show how a bee reacts to its surroundings."
        ],
        [
          "Inventory and pickups",
          "Animate slots on hover and item changes in your hand. Stars mark new items, and a pickup list shows quantities and rarities."
        ],
        [
          "Chat and cosmetics",
          "Show player heads next to messages, adjust name visibility, and mark system messages. Rename a piece of armor to Maid to try the Combat Maid or Starry Idol look."
        ],
        [
          "Colored tooltips",
          "Apply Chromatic Tooltips colors to fluids in tanks and BetterQuesting quests. The border width adapts to the rendered text."
        ]
      ]
    ],
    [
      "Modpack integrations",
      [
        [
          "GregTech tools",
          "Icons in the grid on a block face show where a pipe will connect, which way an output will turn, or where a cover will come off. Hide insulation on placed cables while keeping the usual item model in your hand and inventory."
        ],
        [
          "NEI bookmarks",
          "Hover over a bookmark and press Ctrl + Z to enter an exact quantity. Press Enter to apply or Esc to cancel. Scroll, zoom, and pan smoothly through the crafting tree with your mouse."
        ],
        [
          "Recipe transfer",
          "Hold Ctrl + Shift and click the plus button in NEI to transfer ingredients for a single craft."
        ],
        [
          "Crafting Station and counters",
          "At a Tinkers' Construct Crafting Station, hold Ctrl + Shift while clearing the grid with Crafting Tweaks to move ingredients into the side inventory. Ender IO panels also support compact counters."
        ],
        [
          "Thaumcraft research",
          "Enlarge the Thaumonomicon with TC4 Tweaks. A button on the research table helps connect aspects, choose available components, and spend bonus points when needed."
        ]
      ]
    ],
    [
      "Diagnostics and backups",
      [
        [
          "Startup logs",
          "Review errors, warnings, and exceptions. Compare startup stages and mod list changes, then filter archived logs by text or regular expression."
        ],
        [
          "Crash screen",
          "After a crash, read a brief diagnosis and suggested fixes. The report can flag duplicate mods and missing dependencies. Copy the log with one click."
        ],
        [
          "Backup notifications",
          "Get notified when ServerUtilities creates a backup. With the server module installed, the server supplies the timing. Otherwise, the client estimates the schedule from chat messages."
        ],
        [
          "Screen inspector",
          "The debug module shows details about the open screen and helps identify which mod owns it. Include that information in a bug report."
        ]
      ]
    ]
  ],
  "lagfinder": [
    [
      "Six scan modes",
      [
        [
          "1 · Server and TPS",
          "See how much of each tick goes to machines, entities, block updates and events. The per-world report breaks out chunk generation, lighting, weather and pathfinding."
        ],
        [
          "2 · Client and FPS",
          "Start a scan and walk through an area where the game stutters. The menu closes during recording. The report covers block and entity rendering, chunk rebuilds and client events."
        ],
        [
          "3 · Methods",
          "Follow the call tree from a mod to the code taking up time. Compare a method’s total time, including calls it makes, with the time spent in the method itself."
        ],
        [
          "4 · Objects in memory",
          "Compare Java object counts and sizes by class across snapshots and check garbage collection events. Counting can briefly pause the game. A rising object count alone doesn’t prove a memory leak."
        ],
        [
          "5 · Allocations",
          "Find the methods creating the most objects and check memory allocated per second. Java 16 and newer support detailed results through Java Flight Recorder. Older versions estimate allocations from stack samples."
        ],
        [
          "6 · Steady Load",
          "Compare active and idle GregTech machines by call frequency, median tick time and 90th-percentile tick time. Check the results against an earlier scan on the same server."
        ]
      ]
    ],
    [
      "Recording and reading reports",
      [
        [
          "Scan duration",
          "Press L, select a mode with the mouse or a number key, then use the slider or type a duration such as 45s or 2m. The interface accepts 5 seconds to 1 hour. The default server limit is 600 seconds."
        ],
        [
          "Client or server",
          "For methods, objects and allocations, scan the client, the server or both. In single-player, both sides run in the same JVM, so shared memory is counted once."
        ],
        [
          "Sampling and thresholds",
          "Choose how often to sample the stack and set thresholds for what appears in the report. Inspect individual ticks for rare spikes or the entire run for steady load."
        ],
        [
          "Timeline",
          "Click a spike on the graph to see which objects were active at that moment. Press Backspace to return to the overview."
        ],
        [
          "Report filters",
          "Filter entries by name, dimension and coordinates. Compare average and peak times with spike frequency to tell steady load from a one-off event."
        ],
        [
          "Locate a problem in-game",
          "Copy coordinates from an entry or highlight the object through walls. If the server allows teleportation, jump to the selected object directly from the report."
        ]
      ]
    ],
    [
      "Networks and machines",
      [
        [
          "GregTech and Ender IO",
          "Inspect the load from GregTech cables, pipes and covers, as well as connected Ender IO conduits. Network totals include components already counted under machines, so adding both would count them twice."
        ],
        [
          "Applied Energistics 2",
          "Start with the total load of an ME network, then inspect individual devices. Check how P2P tunnels and crafting CPUs contribute to the total."
        ],
        [
          "OpenComputers",
          "See how much work computers do on their own threads and how long synchronous operations take on the game thread."
        ],
        [
          "In-world timing labels",
          "Press Num 0 to show timings above machines in the world. The values come from the last server TPS scan and refresh on the next run."
        ],
        [
          "Live lag tracking",
          "When the server runs LiveLagTracker, a separate layer marks blocks that recently exceeded the load threshold. Catch short spikes as you walk around your base."
        ]
      ]
    ],
    [
      "History and permissions",
      [
        [
          "Quick stats",
          "Use /lagfinder to check FPS, TPS, memory and CPU usage. Compare current readings with the last minute and the last five minutes."
        ],
        [
          "Report archive",
          "Open Logs to see up to 50 local reports and 50 server reports. Filter and delete local entries. The shared archive is read-only."
        ],
        [
          "Server permissions",
          "Client scans work without the mod on the server. Server actions require single-player world ownership, operator rights or a ServerUtilities rank with appropriate lagfinder_ permissions. Administrators can disable teleportation separately."
        ]
      ]
    ]
  ],
  "multiblockvisualizer": [
    [
      "From controller to model",
      [
        [
          "Controller tooltip",
          "Hover over a GregTech controller in your inventory or NEI. Supported machines show the assigned key in their tooltip. By default, hold Z for about 0.7 seconds."
        ],
        [
          "Dimensions and assembly",
          "Blocks assemble into a model when the viewer opens. Check the dimensions and part counts. Press R over empty space to replay the animation."
        ],
        [
          "Rotate and zoom",
          "Drag with the left mouse button to rotate or the right button to pan. Scroll to zoom. Press Space to start or stop automatic rotation."
        ],
        [
          "Machine variants",
          "For supported structures, use the mouse wheel or the − and + buttons to change tier, size, and component variants. Hold Shift to step by ten. Click a value to reset it."
        ]
      ]
    ],
    [
      "Layers, casings, and hatches",
      [
        [
          "Single layer",
          "Select a layer with Shift + mouse wheel, the Up and Down arrows, or Page Up and Page Down. The parts list on the right updates to show just that layer."
        ],
        [
          "Cutaway view",
          "Enable Cut to show every layer from the base up to the selected one. Check how coils and empty spaces line up across floors. Click the layer button to restore the full model."
        ],
        [
          "Find a component",
          "Click a part in the list to highlight every place it belongs in the structure. Press Esc to clear the selection."
        ],
        [
          "Hatch positions",
          "Press H to color-code hatch positions. Check which hatches and buses can replace a casing before crafting the parts."
        ],
        [
          "NEI recipes",
          "Hover over a block in the model or an entry in the parts list. Press R for its recipe or U to see its uses."
        ]
      ]
    ],
    [
      "Building with a hologram",
      [
        [
          "Place the projection",
          "Click Project, then right-click a block face to place a virtual controller next to it. Shift + right-click puts it in the selected block's position. You can also allow placement beyond normal reach."
        ],
        [
          "Orientation",
          "Press R to rotate the projection. Use G to turn it on its side or upside down. An optional animation drops the blocks into place when you position or rotate the hologram."
        ],
        [
          "Build layer by layer",
          "Use the arrow keys to switch layers, H to mark hatch positions, and Backspace to restore all layers. Smaller, translucent hologram blocks keep the parts you have placed in view."
        ],
        [
          "Check your build",
          "The progress panel flags mismatches between the projection and your build. Check each layer as you go and fill any gaps. You place the actual blocks yourself."
        ],
        [
          "Move or remove",
          "Press K to detach the hologram and choose a new location. Shift + K removes it entirely. You can hide the key hints and progress panel."
        ],
        [
          "Supported structures",
          "The viewer supports GregTech controllers that implement IConstructable. The client needs GregTech, GTNHLib, StructureLib, BlockRenderer6343, and NotEnoughItems."
        ]
      ]
    ]
  ],
  "infohud": [
    [
      "On-screen editor",
      [
        [
          "Custom layout",
          "Press J or enter /hud edit. Add a blank line, pick a preset, or restore the default elements. Use /hud to open general settings."
        ],
        [
          "Groups and snapping",
          "Drag a group with the left mouse button. Hold Shift while dragging to pull out one line. Keep Shift held and drop it over another group to attach it."
        ],
        [
          "Fine adjustments",
          "Right-click an element to edit its position, scale, text, and visibility condition. Check the result in the editor's live preview."
        ],
        [
          "Personal reminders",
          "Write “Check jetpack charge before takeoff” or any other reminder. Only you will see it. You can add the icon of the item in your hand."
        ],
        [
          "Colors and formatting",
          "Pick a color and text style from the palette. In a template, &6 sets gold, &a sets green, &c sets red, and &r restores normal text."
        ],
        [
          "Save your layout",
          "Click Save to apply changes. Your layout lives in config/InfoHUD/Layout.json. Copy it along with the other settings when moving a profile."
        ]
      ]
    ],
    [
      "Tags, calculations, and conditions",
      [
        [
          "Tag browser",
          "Open the tag list in the editor to see current values and insert a tag into a line. The template “{biome} · {x} {y} {z}” updates as you move."
        ],
        [
          "Live calculations",
          "Use arithmetic directly in your text. The template “{in_overworld}Nether portal · X {x/8|round} · Z {z/8|round}” shows converted coordinates only while you are in the Overworld."
        ],
        [
          "Value formatting",
          "Use {mem_used*100/mem_max|round:1}% to show memory usage as a percentage with one decimal place. The short filter abbreviates large numbers. The upper and lower filters change text case."
        ],
        [
          "Conditional text",
          "Try “[&cSlow if {fps} < 60 else &aSmooth] &r· {fps} FPS”. When the frame rate drops below 60 FPS, the green label changes to a red warning."
        ],
        [
          "When to hide a line",
          "Show a line only underground, in rain, at low health, or while effects are active. Automatically hide the durability line when the held item has no durability."
        ]
      ]
    ],
    [
      "World, player, and effects",
      [
        [
          "Navigation",
          "Combine dimension, coordinates, facing direction, biome, and chunk number on one line. Add the light level or a slime chunk indicator."
        ],
        [
          "Time and weather",
          "Display the world day, moon phase, weather, and time until nightfall. Add a real-world clock and the length of your current play session."
        ],
        [
          "Health and armor",
          "Track health, speed, equipped armor, and its durability. The Classic Bar style gives key stats a separate display with adjustable scale."
        ],
        [
          "Held item",
          "The line “{held_icon} {held_name} · {held_dur_percent}%” combines the icon, name, and remaining durability. For consumables, you can show the item count."
        ],
        [
          "Crosshair target",
          "Pair {look_block} with {look_x}, {look_y}, and {look_z} to see a block's exact position. For a living target, use {look_entity} and {look_entity_hp} to show its name and health."
        ],
        [
          "Effects panel",
          "List active effects with their icons. Choose whether to show the potion level and remaining time alongside each one."
        ],
        [
          "Light and spawning",
          "Press L to cycle through all light levels, dark spots at level 7 or below, sky light, potential spawn locations, and off."
        ]
      ]
    ],
    [
      "Performance and integrations",
      [
        [
          "Frame rate and hardware",
          "Compare current FPS with the average and minimum over the last ten seconds. Add memory usage, Java version, CPU, and GPU information."
        ],
        [
          "Server and dimensions",
          "Check ping, server address, and player count. When the server supplies data, you can also see TPS, milliseconds per tick, uptime, and server memory, plus TPS and MSPT per dimension. Ping is hidden in singleplayer."
        ],
        [
          "Ore generation and climate",
          "The {ore_chunk} tag checks the chunk's position in the GregTech ore generation grid. Visit the location to confirm a vein is present. Forestry adds local climate readings."
        ],
        [
          "Magic and nutrition",
          "With Blood Magic, {lp} shows your LP balance. Thaumcraft adds {warp_total} for total warp, and Nutrition adds {nutrients} for nutrient levels. Available tags depend on the mods you have installed."
        ]
      ]
    ]
  ],
  "craftinspector": [
    [
      "Recording AE2 orders",
      [
        [
          "Two buttons in Crafting Status",
          "Open the Applied Energistics 2 Crafting Status screen. Below the CPU list, the book and quill toggles statistics collection. The clock opens order history for the current ME network."
        ],
        [
          "Start recording",
          "Recording is off on new networks. Enable it before starting an order. Toggling it during a craft affects only future orders."
        ],
        [
          "Active and finished orders",
          "The top of the list shows snapshots of active orders that started with recording enabled. Saved results appear below, with separate statuses for completed and canceled orders."
        ],
        [
          "Requester and crafting CPU",
          "Hover over an order's header to see which player or device started it, when it began, and how long it ran. The tooltip also lists the crafting CPU, storage in bytes, and number of co-processors."
        ]
      ]
    ],
    [
      "Component breakdown",
      [
        [
          "Search and sort",
          "Find a component by name or sort by time, quantity, or name. Use the crafting filter to show only items the network had to produce."
        ],
        [
          "Spot slow steps",
          "Cell colors show each component's crafting time relative to the slowest component in that order. Start with the highlighted items and check their patterns and machines."
        ],
        [
          "Planned and actual quantities",
          "Hover over an item to compare how many were required, taken from ME storage, and returned to the network. The tooltip also lists any shortfall."
        ],
        [
          "Pattern runs",
          "For each crafted component, check the run count, first start, last output, and average time per run. NEI adds details to the tooltip when installed. Otherwise, CraftInspector uses its built-in tooltip."
        ],
        [
          "Parallel crafting",
          "If the first circuit board starts at 5 seconds and the last comes back at 45 seconds, the interval is 40 seconds. Casings and cables may have been crafted at the same time. Check the order header for the total duration."
        ],
        [
          "Waiting for output",
          "If a result has yet to return, the timer runs until the current snapshot or the end of the order. Use this entry to decide which production line to check first."
        ]
      ]
    ],
    [
      "Storage and permissions",
      [
        [
          "History per network",
          "History is saved with the ME network's data. The default limit is ten finished orders. Set historySize to a value from 1 to 100."
        ],
        [
          "Canceled orders",
          "Set recordCancelledOrders=true to keep canceled crafts too. After canceling, open the component list to see which items were still in progress."
        ],
        [
          "Clear history",
          "Click the delete button to remove the selected finished order. Hold Shift and click the clear button to erase the entire saved history for this network."
        ],
        [
          "Multiplayer access",
          "Install CraftInspector on both client and server. The server records orders, and the client requests them from the open AE2 screen. On secured networks, you need CRAFT permission to toggle recording or delete history."
        ]
      ]
    ]
  ]
};
