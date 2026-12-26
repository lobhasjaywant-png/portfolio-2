/* Architectural & computational design portfolio data for Lobhas Jaywant. */
window.PORTFOLIO_DATA = {
  profile: {
    name: 'Lobhas Jaywant',
    firstName: 'LOBHAS',
    lastName: 'JAYWANT',
    location: 'New Delhi, IN',
    timeZone: 'Asia/Kolkata',
    jobTitle: 'Architectural & computational designer',
    knowsAbout: ['Architecture', 'BIM', 'Revit', 'Rhino & Grasshopper', 'Passive Design', 'Computational Tools'],
    githubUsername: 'lobhasjaywant-png',
    contactEmail: 'lobhas.jaywant@gmail.com'
  },

  stories: {
    intro: {
      article: [
        'I’m a third-year B.Arch student at SPA New Delhi working across buildings, BIM workflows and interactive computational tools.',
        'I split my time between New Delhi and Mumbai/Thane. Most studio weeks move between contoured Himalayan sites, Revit wall sections, Rhino canopies and small browser simulators written to test code compliance early.',
        'Holding a 9+ CGPA across five semesters taught me to keep drawings legible at every scale—whether measuring a 1:50 cusped arch by hand in Bhopal or rationalizing a diagrid roof in pyRevit.',
        'Start with Selected work for five core projects, or open Bay Rhythm and Stackup Live to inspect the tools behind the buildings. I’m open to internships and studio roles in India and abroad.'
      ],
      blocks: [
        { type: 'title', text: 'Lobhas Jaywant' },
        { type: 'photo', src: 'plates/about-topo.svg', alt: 'Topographic contours and architectural north compass, SPA New Delhi' },
        { type: 'topic', label: 'Selected work', to: 'work' },
        { type: 'fact', text: 'SPA New Delhi' },
        { type: 'topic', label: '24—29', to: 'years' },
        { type: 'topic', label: 'Say hello', to: 'hello' },
        { type: 'wave', f: 5 },
        { type: 'fact', text: '9+ CGPA · B.Arch' },
        { type: 'photo', src: 'plates/making-lab.svg', alt: 'Making lab ceramic rings and 3D-printed ribs' }
      ]
    },

    about: {
      article: [
        'My studio habits started on sloped sites and measured-drawing trips before I ever wrote a line of Grasshopper or Python.',
        'Growing up around Mumbai and Thane, I watched tight urban plots negotiate monsoon runoff, setbacks and deep basements. Moving to SPA New Delhi added another lens: wide institutional campuses, composite summers and Himalayan field studios.',
        'When a design problem repeats—counting basement parking bays, checking FAR tables, or sorting non-planar roof quads—I build a small script or browser tool so the studio can test options without losing tectonic clarity.',
        'Away from the drafting table, I throw stoneware on the pottery wheel, 3D-print contoured site shells and sketch drum grooves in FL Studio.'
      ],
      blocks: [
        { type: 'title', text: 'Site to system' },
        { type: 'photo', src: 'plates/about-topo.svg', alt: 'Dark topographic contours and architectural north compass' },
        { type: 'fact', text: 'Delhi · Mumbai' },
        { type: 'topic', label: 'Selected work', to: 'work' },
        { type: 'wave', f: 5 },
        { type: 'topic', label: 'Making lab', to: 'off' },
        { type: 'photo', src: 'plates/gohar-mahal.svg', alt: 'Gohar Mahal Diwan-i-Aam 1:50 measured elevation' },
        { type: 'fact', text: '3rd Year B.Arch' },
        { type: 'fact', text: '9+ CGPA' }
      ]
    },

    craft: {
      article: [
        'Good architectural software should shorten the distance between a section sketch and a buildable assembly.',
        'In studio I model structure, envelope and services inside Revit from week two rather than dressing a massing shell at the end. When geometry outgrows manual drafting—like quad-rationalizing a diagrid roof in Shimla—I drop into pyRevit and Rhino.',
        'For urban code-heavy projects such as Stackup, I build lightweight web workbenches in Three.js and TypeScript so setbacks, core ratios, daylight angles and basement ramps update live while we critique the massing.',
        'Every project ends with working drawings, calibrated climate sections and whatever custom tool helped resolve the trickiest junction.'
      ],
      blocks: [
        { type: 'title', text: 'Draw & compute' },
        { type: 'photo', src: 'plates/stackup-tower.svg', alt: 'Stackup isometric parametric diagrid high-rise tower' },
        { type: 'topic', label: 'Bay Rhythm', to: 'tape' },
        { type: 'fact', text: 'BIM + Rhino' },
        { type: 'topic', label: 'Field notes', to: 'notes' },
        { type: 'topic', label: 'My stack', to: 'stack' },
        { type: 'wave', f: 5 },
        { type: 'fact', text: 'Section first' },
        { type: 'photo', src: 'plates/gohar-mahal.svg', alt: 'Gohar Mahal 1:50 measured elevation' }
      ]
    },

    tape: {
      article: [
        'Facades and structural grids work like percussion: regular bays set the meter, while double-height cuts and cores shift the accent.',
        'Bay Rhythm maps an eight-bay structural elevation onto an eight-step Web Audio pulse. Pure sine tones fire directly off the browser audio clock with zero sample downloads, so every column beat stays crisp while you edit.',
        'Toggle step four off and light step five to hear an asymmetric atrium break across the grid, then sweep the tempo to feel how tight bay spacing compresses perception along a street edge.',
        'The same modular grid discipline drives Stackup, my Semester 6 mixed-use high-rise and open-source Three.js workbench with 17 live architectural simulators.'
      ],
      blocks: [
        { type: 'title', text: 'Bay Rhythm' },
        { type: 'control', kind: 'buttons' },
        { type: 'control', kind: 'play' },
        { type: 'stepper', kind: 'tempo' },
        { type: 'external', label: 'Stackup Live ↗', href: 'https://lobhasjaywant-png.github.io/MIX-USED-BUILDINGS-HIGH-RISE-/' },
        { type: 'photo', src: 'plates/stackup-tower.svg', alt: 'Stackup isometric parametric diagrid high-rise tower' },
        { type: 'topic', label: 'High-rise note', to: 'spring' },
        { type: 'topic', label: 'All projects', to: 'work' },
        { type: 'wave', f: 5 }
      ]
    },

    wave: {
      article: [
        'Deep west facades in North India demand shading fins that tighten against low afternoon glare without sealing off daylight.',
        'Louver Profile distils a 52-fin parametric solar screen into two intersecting trigonometric curves: a rapid sine wave sets fin depth modulation while a slower cosine envelope frames courtyard view corridors.',
        'Step the cycle count up and down. Lower counts open broad, calm apertures for winter sun in Shimla; higher counts ripple into dense brise-soleil rhythms suited to Delhi’s April–June heat.',
        'In Grasshopper and Revit this exact parametric rule drives fin rotation angles and fabricator cut lists across curved or stepped elevations.'
      ],
      blocks: [
        { type: 'title', text: 'Louver Profile' },
        { type: 'control', kind: 'signal' },
        { type: 'stepper', kind: 'cycles' },
        { type: 'fact', text: '52 fins' },
        { type: 'topic', label: 'All projects', to: 'work' },
        { type: 'topic', label: 'Damping Study', to: 'skate' },
        { type: 'code', text: 'sin(x × fins)' },
        { type: 'topic', label: 'Bay Rhythm', to: 'tape' },
        { type: 'fact', text: 'Solar SVG' }
      ]
    },

    work: {
      article: [
        'Five architectural and computational projects developed across studio semesters at SPA New Delhi and independent competitions.',
        '01 · Inclusive School, Shimla (Sem 5)|Stepped across a contoured Himalayan slope, separating sensory-calm ASD, tactile BVI and ramped Locomotor blocks. Modeled end-to-end in Revit BIM with cold-climate passive wall sections and pyRevit diagrid roof quad-rationalization.',
        '02 · Stackup High-Rise + B2 (Sem 6)|An Indian metro mixed-use commercial tower anchored over a two-level basement, paired with an open-source Three.js and 17-simulator web workbench for live NBC/DCR massing, cores and ramps.',
        '03 · The Unbox 2026 Hampi Pavilion|A temporal parametric bamboo rib canopy sculpted in Rhino to echo Hampi’s granite boulder fields using dry-jointed, demountable craft.',
        '04 · Odisha Art & Cultural Campus (Sem 4)|A public cultural complex woven around shaded laterite courtyards, verandah thresholds and monsoon-ready civic circulation.',
        '05 · Gohar Mahal Measured Drawings (Sem 2)|1:50 vector elevations, sections and jharokha details hand-measured on site at Bhopal’s Diwan-i-Aam.'
      ],
      blocks: [
        { type: 'title', text: 'Selected work' },
        { type: 'photo', src: 'plates/stackup-tower.svg', alt: 'Stackup high-rise isometric diagrid tower' },
        { type: 'external', label: 'Stackup Live ↗', href: 'https://lobhasjaywant-png.github.io/MIX-USED-BUILDINGS-HIGH-RISE-/' },
        { type: 'topic', label: 'Bay Rhythm', to: 'tape' },
        { type: 'photo', src: 'plates/gohar-mahal.svg', alt: 'Gohar Mahal 1:50 measured elevation' },
        { type: 'topic', label: 'Louver Profile', to: 'wave' },
        { type: 'topic', label: 'Damping Study', to: 'skate' },
        { type: 'fact', text: '05 Projects' },
        { type: 'topic', label: 'Say hello', to: 'hello' }
      ]
    },

    skate: {
      article: [
        'Slender towers and long projecting chhajjas share one structural question: once a wind gust or tremor hits, how quickly does the cantilever settle?',
        'Damping Study isolates a cantilevered structural arm carrying a tuned mass at its tip. Each impulse displaces the beam identically; only the damping ratio ζ governing energy dissipation changes.',
        'Switch between Soft, Medium and Firm while watching the tip oscillate against the neutral datum line. Soft rings on like an under-damped timber span; Firm kills residual sway within a single return stroke.',
        'Paired with my 1:50 measured elevation of Bhopal’s Gohar Mahal, it links traditional masonry massing to modern wind and seismic control.'
      ],
      blocks: [
        { type: 'title', text: 'Damping Study' },
        { type: 'control', kind: 'board' },
        { type: 'control', kind: 'jump' },
        { type: 'control', kind: 'landings' },
        { type: 'photo', src: 'plates/gohar-mahal.svg', alt: 'Gohar Mahal Diwan-i-Aam 1:50 measured elevation' },
        { type: 'topic', label: 'High-rise note', to: 'spring' },
        { type: 'code', text: 'exp(−ζ × t)' },
        { type: 'topic', label: 'All projects', to: 'work' },
        { type: 'fact', text: 'Cantilever' }
      ]
    },

    stack: {
      article: [
        'How a typical studio semester splits across BIM production, parametric geometry, visualization and custom code.',
        'Revit & BIM · 35%|Primary production environment for schedules, contoured site grading, cold-climate wall sections and pyRevit roof rationalization.',
        'Rhino / GH · 25%|Surface exploration, temporal bamboo rib canopies and parametric facade louver studies before rationalizing into buildable panels.',
        'CAD & D5 · 20% and Code & AI · 20%|AutoCAD handles crisp 1:50 heritage measured drawings while D5 renders lighting studies. TypeScript, Three.js and Python automate NBC/DCR checks and interactive design workbenches.'
      ],
      blocks: [
        { type: 'title', text: 'My stack' },
        { type: 'meter', value: 35, label: 'Revit & BIM' },
        { type: 'meter', value: 25, label: 'Rhino / GH' },
        { type: 'meter', value: 20, label: 'CAD & D5' },
        { type: 'meter', value: 20, label: 'Code & AI' },
        { type: 'topic', label: 'GitHub', to: 'github' },
        { type: 'topic', label: 'Selected work', to: 'work' },
        { type: 'wave', f: 5 },
        { type: 'fact', text: 'SPA Delhi' }
      ]
    },

    notes: {
      article: [
        'Passive walls in Shimla',
        'Designing an inclusive school at 2,200 meters in Shimla meant heat loss mattered more than sculptural bravado. Winter classrooms open at 8:30 AM when outside air still hovers near freezing.',
        'Instead of wrapping concrete in oversized mechanical heating, I layered a high-mass internal thermal core behind insulated cavity masonry and timber-framed south sunspaces. Low winter sun charges the floor slab before morning assembly.',
        'Splitting the campus into stepped ASD, BVI and Locomotor blocks along existing contours kept cut-and-fill low while shielding play courts from north-east ridge winds. Tactile lime plaster and acoustic timber baffles doubled as thermal and sensory buffers.',
        'On the central hall roof, a pyRevit script sorted diagrid panels into four repeating quad families so local fabricators could cut glazing without custom moulds for every bay.'
      ],
      blocks: [
        { type: 'title', text: 'Passive walls' },
        { type: 'photo', src: 'plates/about-topo.svg', alt: 'Himalayan contour topography and north compass' },
        { type: 'fact', text: '2,200 m' },
        { type: 'topic', label: 'Louver Profile', to: 'wave' },
        { type: 'wave', f: 5 },
        { type: 'topic', label: 'Next note', to: 'spring' },
        { type: 'fact', text: 'Shimla · Sem 5' },
        { type: 'fact', text: '01 / 02' },
        { type: 'topic', label: 'Projects', to: 'work' }
      ]
    },

    spring: {
      article: [
        'Automating high-rise codes',
        'Every Indian metro high-rise studio hits the same bottleneck in week four: changing podium depth by two meters silently breaks NBC fire-tender turning radii, refuge area ratios, FAR caps or basement ramp gradients.',
        'Rather than recalculating spreadsheets after every jury critique, I wrote Stackup—a browser workbench combining a live Three.js massing model with 17 parametric NBC and DCR compliance simulators.',
        'Each slider checks ground coverage, core-to-floorplate efficiency, two-level basement parking circulation, lift wait intervals and structural bay grids in real time. Non-compliant moves flag immediately before they calcify in Revit.',
        'Automating code math didn’t make the tower formulaic; it freed studio hours for street edges, sky-court daylight and structural expression.'
      ],
      blocks: [
        { type: 'title', text: 'High-rise codes' },
        { type: 'photo', src: 'plates/stackup-tower.svg', alt: 'Stackup parametric diagrid high-rise tower' },
        { type: 'external', label: 'Stackup Live ↗', href: 'https://lobhasjaywant-png.github.io/MIX-USED-BUILDINGS-HIGH-RISE-/' },
        { type: 'topic', label: 'Damping Study', to: 'skate' },
        { type: 'code', text: 'NBC · DCR · 17' },
        { type: 'topic', label: 'First note', to: 'notes' },
        { type: 'fact', text: '02 / 02' },
        { type: 'topic', label: 'Projects', to: 'work' },
        { type: 'wave', f: 5 }
      ]
    },

    github: {
      article: [
        'Open-source architectural tools and browser workbenches I build alongside studio coursework.',
        'Stackup High-Rise Workbench|A Three.js and 17-simulator web platform testing Indian NBC/DCR high-rise massing, cores and two-level basements live in the browser.',
        'B.Arch 5th Sem PYQ Visualiser|Interactive animated web study guide covering 6 architecture subjects and 243 exam questions, built to turn dense theory and building bylaws into clear visual explainers.',
        'Explore the live public repositories here, or flip to Selected work for the full project stories.'
      ],
      blocks: [
        { type: 'title', text: 'Open source' },
        { type: 'external', label: 'Stackup Live ↗', href: 'https://lobhasjaywant-png.github.io/MIX-USED-BUILDINGS-HIGH-RISE-/' },
        { type: 'wave', f: 5 },
        { type: 'external', label: 'GitHub Profile ↗', href: 'https://github.com/lobhasjaywant-png' },
        { type: 'topic', label: 'My stack', to: 'stack' },
        { type: 'topic', label: 'Projects', to: 'work' },
        { type: 'fact', text: 'Three.js + BIM' },
        { type: 'photo', src: 'plates/stackup-tower.svg', alt: 'Stackup isometric diagrid tower' },
        { type: 'fact', text: 'Open tools' }
      ],
      configured: {
        article: [
          'The three public repositories I updated most recently on GitHub.',
          'Each link opens the live repository directly, including Stackup’s Three.js high-rise workbench, spatial experiments and SPA New Delhi visual study tools.',
          'For interactive sketches inside this monograph, flip to Bay Rhythm, Louver Profile or Damping Study—or read the two technical notes on Shimla passive walls and NBC high-rise automation.'
        ],
        blocks: [
          { type: 'title', text: 'GitHub' },
          { type: 'repos' },
          { type: 'external', label: 'Stackup Live ↗', href: 'https://lobhasjaywant-png.github.io/MIX-USED-BUILDINGS-HIGH-RISE-/' },
          { type: 'topic', label: 'My stack', to: 'stack' },
          { type: 'topic', label: 'Selected work', to: 'work' },
          { type: 'topic', label: 'Say hello', to: 'hello' },
          { type: 'fact', text: 'Open tools' },
          { type: 'photo', src: 'plates/stackup-tower.svg', alt: 'Stackup isometric tower' },
          { type: 'fact', text: 'New Delhi' }
        ]
      }
    },

    years: {
      article: [
        'B.Arch at the School of Planning and Architecture, New Delhi (2024–2029) — currently in Year 3 with a 9+ CGPA.',
        'Sem 5–6 · Systems & High-Rise|Contoured Inclusive School in Shimla (Revit BIM, passive cold-climate envelope, pyRevit diagrid roof) and Stackup Mixed-Use High-Rise + B2 with a 17-simulator Three.js workbench.',
        'Sem 3–4 · Public & Parametric|Odisha Art & Cultural Campus structured around shaded civic courtyards, plus The Unbox 2026 Hampi Pavilion in parametric bamboo ribs.',
        'Sem 1–2 · Foundations & Heritage|On-site 1:50 measured drawings of Bhopal’s Gohar Mahal Diwan-i-Aam, hand drafting, physical contour models and material craft.'
      ],
      blocks: [
        { type: 'title', text: '24—29' },
        { type: 'photo', src: 'plates/about-topo.svg', alt: 'SPA New Delhi topographic compass plate' },
        { type: 'fact', text: '9+ CGPA' },
        { type: 'topic', label: 'Selected work', to: 'work' },
        { type: 'photo', src: 'plates/stackup-tower.svg', alt: 'Stackup high-rise tower isometric' },
        { type: 'topic', label: 'Say hello', to: 'hello' },
        { type: 'fact', text: 'New Delhi, IN' },
        { type: 'topic', label: 'My stack', to: 'stack' },
        { type: 'wave', f: 5 }
      ]
    },

    off: {
      article: [
        'Making things by hand keeps my computational work honest about gravity, wall thickness and material resistance.',
        'Pottery on the wheel|Centering wet stoneware teaches concentric symmetry and taper faster than any spline tool. Pull a wall two millimeters too thin and it collapses immediately—useful feedback when drawing thin concrete shells.',
        '3D-printed models & shells|I slice Rhino topography and ribbed pavilion canopies down to 0.2 mm layers to test shadow angles and joinery clearances physically before finalizing studio sheets.',
        'FL Studio sound sketches|Late-night rhythm loops and synth textures give me a parallel way to think about proportion, cadence and structural intervals—the same thinking behind Bay Rhythm.'
      ],
      blocks: [
        { type: 'title', text: 'Making lab' },
        { type: 'photo', src: 'plates/making-lab.svg', alt: 'Ceramic pottery rings and 3D-printed parametric ribs on terracotta' },
        { type: 'fact', text: 'Clay · PLA · Sound' },
        { type: 'topic', label: 'Bay Rhythm', to: 'tape' },
        { type: 'wave', f: 5 },
        { type: 'topic', label: 'About me', to: 'about' },
        { type: 'photo', src: 'plates/gohar-mahal.svg', alt: 'Gohar Mahal 1:50 measured drawing' },
        { type: 'fact', text: 'Wheel + FDM' },
        { type: 'photo', src: 'plates/about-topo.svg', alt: 'Topographic contours plate' }
      ]
    },

    hello: {
      article: [
        'Open to architectural internships, computational design collaborations and studio roles across India and international practices.',
        'If your practice works across BIM delivery, climate-responsive public architecture, parametric facades or custom design tooling, I’d love to share my full drawing dossier and Revit/Rhino samples.',
        'Include your studio city, preferred term or timeline, and the kinds of projects on the boards—whether in New Delhi, Mumbai, Bengaluru or abroad.',
        'I work between New Delhi and Mumbai/Thane and respond promptly with curated sheets tailored to your studio’s focus.'
      ],
      blocks: [
        { type: 'title', text: 'Say hello' },
        { type: 'field', kind: 'email' },
        { type: 'field', kind: 'message' },
        { type: 'submit' },
        { type: 'status' },
        { type: 'photo', src: 'plates/about-topo.svg', alt: 'SPA New Delhi topographic compass plate' },
        { type: 'fact', text: 'India & Global' },
        { type: 'photo', src: 'plates/making-lab.svg', alt: 'Making lab craft plate' },
        { type: 'wave', f: 5 }
      ]
    }
  }
};
