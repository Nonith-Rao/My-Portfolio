// Ordered galleries. Paths are relative to the portfolio page.
window.studioWork = [
  {
    id: 'svgforge',
    title: 'SvgForge',
    category: 'AI design tool',
    role: 'Founder, product designer and engineer',
    description: 'I built SvgForge to turn a layered design into five ad sizes. Designers can adjust a single layout and send the whole set to Figma.',
    story: [
      {
        title: 'What moves when the frame changes?',
        text: 'A headline that fits beside a product in a banner can crowd it out in a story. I built the editor around individual layers so a designer can move the headline in one size and leave the others alone.'
      },
      {
        title: 'From a file to five frames',
        text: 'I connected Claude, the render engine and my Figma plugin through an MCP server. The engine separates layers with U²-Net and extends the background. Claude places the layers. I tested SD 1.5 and SDXL for the extra background space.'
      },
      {
        title: 'The model I ended up shipping',
        text: 'I fine-tuned Qwen3-4B with 4-bit LoRA in MLX. A nearest-neighbour model trained on just 67 designer-made ads outperformed it. Its mean error was 0.0555, down from 0.0620 with my original layout rules. I ran automated checks on 341 designs and graded 1,237 renders by eye.'
      }
    ],
    links: [
      { label: 'Visit SvgForge', url: 'https://www.svgforge.in' },
      { label: 'Open the editor', url: 'https://www.svgforge.in/editor' }
    ],
    slides: [
      { src: 'assets/svgforge/sf-story-3.jpg', alt: 'A living room ad laid out in five aspect ratios, from square to landscape.', caption: 'One design in five sizes' },
      { src: 'assets/svgforge/sf-story-2.jpg', alt: 'The editor identifies the headline, tagline, logos, photo and shading in the source ad.', caption: 'Finding the layers' },
      { src: 'assets/svgforge/sf-editor-example.jpg', alt: 'A square ad between the layer list and the inspector, with five formats below.', caption: 'Editing an individual layout' },
      { src: 'assets/svgforge/sf-story-4.jpg', alt: 'The five ad sizes open as separate, named frames on a Figma canvas.', caption: 'Figma handoff' },
      { src: 'assets/svgforge/sf-examples.jpg', alt: 'A dark gallery compares finished ads at their different proportions.', caption: 'Example gallery' },
      { src: 'assets/svgforge/sf-hero.jpg', alt: 'The SvgForge desktop homepage introduces the layout engine with a layered headline.', caption: 'Desktop homepage' },
      { src: 'assets/svgforge/sf-phone-hero.jpg', alt: 'The same headline and upload control arranged on a phone screen.', caption: 'Mobile homepage' },
      { src: 'assets/svgforge/chat/velvet-1080x1080.jpg', alt: 'Velvet Vanilla ad with a headline, five product claims and a protein jar on a mint background.', caption: 'Velvet Vanilla · 1080 × 1080' },
      { src: 'assets/svgforge/chat/velvet-1200x1200.jpg', alt: 'A larger square layout with all five product statistics in one row.', caption: 'Velvet Vanilla · 1200 × 1200' },
      { src: 'assets/svgforge/chat/velvet-1200x1500.jpg', alt: 'Portrait ad with extra space between the product details and the jar.', caption: 'Velvet Vanilla · 1200 × 1500' },
      { src: 'assets/svgforge/chat/velvet-1080x1920.jpg', alt: 'Five statistics wrap into two rows above the jar to fit the narrow story format.', caption: 'Velvet Vanilla · 1080 × 1920' },
      { src: 'assets/svgforge/chat/velvet-1200x628.jpg', alt: 'Landscape ad with the headline and product facts to the left of the jar.', caption: 'Velvet Vanilla · 1200 × 628' }
    ]
  },
  {
    id: 'moss',
    title: 'MOSS',
    category: 'Web and e-commerce',
    role: 'Web and visual designer',
    description: 'I designed the MOSS website and Amazon Brand Store, including five product pages for earbuds, neckbands and cables.',
    story: [
      {
        title: 'A closer look at the earbuds',
        text: 'I opened the website with a pair of earbuds against a warm circle of light. Further down, I paired close-ups with short notes on playback time, water resistance and pairing.'
      },
      {
        title: 'Comparing the range',
        text: 'On Amazon, I gave every product page the same rhythm. A large product shot introduces the model, a row of icons explains the specs and a final image shows it in use.'
      }
    ],
    links: [
      { label: 'Visit MOSS', url: 'https://gomoss.co' },
      { label: 'Figma file', url: 'https://www.figma.com/design/CqC7FoldO2GV7TDWKq0AL8/Untitled?node-id=0-1' },
      { label: 'Campaign prototype', url: 'https://www.figma.com/proto/CqC7FoldO2GV7TDWKq0AL8/Untitled?node-id=2001-309&scaling=contain' }
    ],
    slides: [
      { src: 'assets/web/fc-moss-site.jpg', preview: 'assets/studio/fc-moss-site.webp', alt: 'Two earbuds float in front of an orange glow on the MOSS homepage.', caption: 'MOSS website' },
      { src: 'assets/web/moss-bento/moss-tiny-huge.jpg', alt: 'Close-up of an earbud being worn, with the line “Looks tiny. Sounds huge.”', caption: 'Website · Fit' },
      { src: 'assets/web/moss-bento/moss-product.jpg', alt: 'Two dark earbuds hover above an open charging case on pale blue.', caption: 'Website · Product detail' },
      { src: 'assets/web/moss-bento/moss-35hr.jpg', alt: 'An athlete wearing an earbud beside a 35-hour playback callout.', caption: 'Website · Playback' },
      { src: 'assets/web/moss-bento/moss-bluetooth.jpg', alt: 'Bluetooth 6.0 pairing information on a dark green tile.', caption: 'Website · Pairing' },
      { src: 'assets/web/moss-bento/moss-ipx5.jpg', alt: 'A hand lifts a wet earbud above its case to illustrate IPX5 water resistance.', caption: 'Website · Water resistance' },
      { src: 'assets/web/moss-bento/moss-compatibility.jpg', alt: 'A text tile explains iOS and Android compatibility.', caption: 'Website · Compatibility' },
      { src: 'assets/web/moss-home-hero.jpg', alt: 'Open earbud cases on a rocky surface introduce the MOSS Amazon store.', caption: 'Amazon · Storefront' },
      { src: 'assets/web/moss-home-earpods.jpg', alt: 'A range of pastel charging cases beside the Earpods category title.', caption: 'Amazon · Earpods' },
      { src: 'assets/web/moss-home-compare.jpg', alt: 'Echo Endura and Echo Whisper cases side by side with their key specifications.', caption: 'Amazon · Model comparison' },
      { src: 'assets/web/moss-tile-endura.jpg', alt: 'Three Echo Endura colour options arranged on rocks.', caption: 'Echo Endura · Colours' },
      { src: 'assets/web/moss-endura-1.jpg', alt: 'An open black and orange Echo Endura case in a vaulted stone hall.', caption: 'Echo Endura · Introduction' },
      { src: 'assets/web/moss-endura-2.jpg', alt: 'Echo Endura driver size, playback, microphone and Bluetooth icons.', caption: 'Echo Endura · Features' },
      { src: 'assets/web/moss-endura-3.jpg', alt: 'A listener in profile with a green waveform behind him.', caption: 'Echo Endura · In use' },
      { src: 'assets/web/moss-lume-1.jpg', alt: 'The dark Echo Lume case in a stone courtyard.', caption: 'Echo Lume · Introduction' },
      { src: 'assets/web/moss-lume-2.jpg', alt: 'White Echo Lume earbuds beside four product highlights.', caption: 'Echo Lume · Features' },
      { src: 'assets/web/moss-lume-3.jpg', alt: 'A close view of a listener wearing the compact earbuds.', caption: 'Echo Lume · In use' },
      { src: 'assets/web/moss-tile-whisper.jpg', alt: 'Echo Whisper cases in blue, lilac and pink.', caption: 'Echo Whisper · Colours' },
      { src: 'assets/web/moss-whisper-1.jpg', alt: 'A blue Echo Whisper charging case against dark stone arches.', caption: 'Echo Whisper · Introduction' },
      { src: 'assets/web/moss-whisper-2.jpg', alt: 'Echo Whisper specifications beside its lilac case.', caption: 'Echo Whisper · Features' },
      { src: 'assets/web/moss-whisper-3.jpg', alt: 'A listener wearing Echo Whisper earbuds against a green sound wave.', caption: 'Echo Whisper · In use' },
      { src: 'assets/web/moss-stride-1.jpg', alt: 'The Echo Stride neckband on a stone ledge in warm light.', caption: 'Echo Stride · Introduction' },
      { src: 'assets/web/moss-stride-2.jpg', alt: 'The neckband and earpieces laid out beside a row of specification icons.', caption: 'Echo Stride · Features' },
      { src: 'assets/web/moss-stride-3.jpg', alt: 'A listener wearing the neckband outdoors against a green waveform.', caption: 'Echo Stride · In use' },
      { src: 'assets/web/moss-cable-1.jpg', alt: 'A black coiled MOSS cable on a dark green surface.', caption: 'Cable · Introduction' },
      { src: 'assets/web/moss-cable-2.jpg', alt: 'Cable length, protective casing, data transfer and charging details.', caption: 'Cable · Features' },
      { src: 'assets/web/moss-cable-3.jpg', alt: 'The coiled cable centred between two halves of the campaign line.', caption: 'Cable · Campaign banner' },
      { src: 'assets/web/moss-lineup.jpg', alt: 'A group of earbud cases with the line “Crafted for Sound, Tuned for You.”', caption: 'Amazon · Full range' }
    ]
  },
  {
    id: 'dailymonk',
    title: 'DailyMonk',
    category: 'Web campaigns',
    role: 'Visual and web designer',
    description: 'I designed desktop and mobile banners for a plant-protein brand, from homepage launches and festive offers to a series of illustrated nutrition articles.',
    story: [
      {
        title: 'One question per banner',
        text: 'The article titles gave me a starting point for each composition. Three bowls of powder introduce a comparison of protein sources. A child at the breakfast table introduces a question about daily protein intake.'
      },
      {
        title: 'Working across screen sizes',
        text: 'I kept the warm palette and rounded type across the series, then repositioned the headline and product for the space available on each screen.'
      }
    ],
    links: [
      { label: 'Visit DailyMonk', url: 'https://dailymonk.in' },
      { label: 'Figma file', url: 'https://www.figma.com/design/hhtqZhSOByDy0tcofX4Kd8/Untitled' },
      { label: 'Banner prototype', url: 'https://www.figma.com/proto/hhtqZhSOByDy0tcofX4Kd8/Untitled?node-id=2001-2245&scaling=contain' }
    ],
    slides: [
      { src: 'assets/web/dm-6.jpg', preview: 'assets/studio/dm-6.webp', alt: 'A jar of DailyMonk plant protein, bananas and a shake beside a headline on superfoods.', caption: 'The power of superfoods' },
      { src: 'assets/web/fc-dailymonk-figma.jpg', alt: 'Figma canvas showing a product page, home banners and mobile designs.', caption: 'Desktop and mobile layouts' },
      { src: 'assets/web/dm-1.jpg', alt: 'A lab report checklist on a sheet of paper beside a jar and glass.', caption: 'Reading a lab report' },
      { src: 'assets/web/dm-2.jpg', alt: 'DailyMonk jars with stevia leaves and monk fruit on a pale counter.', caption: 'Stevia and monk fruit' },
      { src: 'assets/web/dm-3.jpg', alt: 'A child at the breakfast table beside a question about protein intake.', caption: 'Protein for children' },
      { src: 'assets/web/dm-4.jpg', alt: 'Three bowls of protein powder and ingredients on a warm brown background.', caption: 'Plant protein and whey' },
      { src: 'assets/web/dm-5.jpg', alt: 'A bowl and a wooden scoop of plant protein surrounded by ingredients.', caption: 'A beginner’s guide to protein powders' },
      { src: 'assets/web/dm-7.jpg', alt: 'A parent and child holding a glass of protein shake together.', caption: 'A guide for parents' },
      { src: 'assets/web/dm-8.jpg', alt: 'Bowls of grains and pulses frame a headline about dietary fibre.', caption: 'Fibre in protein powder' }
    ]
  },
  {
    id: 'icos',
    title: 'iCosmétiques',
    category: 'Amazon Brand Store',
    role: 'Visual designer',
    description: 'I designed a five-section Amazon storefront for a dermatology-led haircare brand.',
    story: [
      {
        title: 'From the lab to the bathroom shelf',
        text: 'I opened with the products and the founder’s credentials, then introduced the ingredients and the brand’s 28-day results. The last panel turns the product lineup into a three-step routine.'
      },
      {
        title: 'A consistent reading order',
        text: 'I used the same white background, red accents and generous spacing for everything from ingredient photography to a close-up sequence of hair strands.'
      }
    ],
    links: [],
    slides: [
      { src: 'assets/web/icos-1-hero.jpg', preview: 'assets/studio/icos-1-hero.webp', alt: 'White haircare bottles with red labels beside a headline about dermatology research.', caption: 'Brand introduction' },
      { src: 'assets/web/icos-2-proof.jpg', alt: 'Founder credentials, two products and three research callouts.', caption: 'Research background' },
      { src: 'assets/web/icos-3-ingredients.jpg', preview: 'assets/studio/icos-3-ingredients.webp', alt: 'Product bottles framed by ingredient photographs and formulation notes.', caption: 'Key ingredients' },
      { src: 'assets/web/icos-4-results.jpg', alt: 'The brand’s day-by-day sequence of hair strand images from day one to day 28.', caption: 'The brand’s 28-day comparison' },
      { src: 'assets/web/icos-5-routine.jpg', preview: 'assets/studio/icos-5-routine.webp', alt: 'Three numbered photographs demonstrate the haircare routine.', caption: 'Three steps at home' }
    ]
  },
  {
    id: 'visuals',
    title: 'Posters and motion',
    category: 'Campaign design',
    role: 'Graphic and motion designer',
    description: 'Concert posters, campus campaigns and animated event artwork for audiences in India and the US.',
    story: [
      {
        title: 'Getting the first glance',
        text: 'For Club Daily, I made the lettering part of a cluster of glossy shapes. For Vidya Vox, I built the composition around a photo of the performer and repeated the year behind her.'
      },
      {
        title: 'Giving a poster a timeline',
        text: 'For Hacktoberfest, I worked in yellow and black with an astronaut as the focal point. The gallery pairs the still poster with its motion version.'
      }
    ],
    links: [],
    slides: [
      { src: 'assets/web/gd-poster1.jpg', preview: 'assets/studio/gd-poster1.webp', alt: 'Puffy white lettering over saturated blue, green and yellow shapes for a Club Daily event with Xonic.', caption: 'Club Daily · Xonic' },
      { src: 'assets/web/gd-poster3.jpg', preview: 'assets/studio/gd-poster3.webp', alt: 'Vidya Vox onstage against layers of pink New Year lettering.', caption: 'Vidya Vox · New Year’s Eve 2025 at UDC Dallas' },
      { src: 'assets/poster4.jpg', preview: 'assets/studio/poster-previews/poster4.webp', alt: 'Yellow and black Hacktoberfest poster with an astronaut and QR code.', caption: 'Hacktoberfest · Poster' },
      { src: 'assets/motion-graphics.mp4', alt: 'Animated edition of the Hacktoberfest event poster.', caption: 'Hacktoberfest · Motion', video: true },
      { src: 'assets/poster2.jpg', preview: 'assets/studio/poster-previews/poster2.webp', alt: 'A figure approaches a glowing doorway under a recruitment headline.', caption: 'Google Developer Groups · Recruitment' },
      { src: 'assets/web/gd-banner1.jpg', preview: 'assets/studio/poster-previews/gd-banner1.webp', alt: 'A silver robot holds a sword on a banner for a two-day workshop and codeathon.', caption: 'Avinya · Pravaah 2.0' },
      { src: 'assets/web/gd-banner2.jpg', preview: 'assets/studio/poster-previews/gd-banner2.webp', alt: 'Metallic blue bands surround a Workshop Expo headline on black.', caption: 'Workshop Expo · Invisible Web' },
      { src: 'assets/web/gd-flyer.png', preview: 'assets/studio/poster-previews/gd-flyer.webp', alt: 'A vertical white and yellow flyer framed by metallic balloon lettering.', caption: 'Campaign flyer' }
    ]
  },
  {
    id: 'vectors',
    title: 'Vector illustrations',
    category: 'Illustration',
    role: 'Illustrator',
    description: 'A collection of illustrated landscapes, festival greetings and campus posters.',
    story: [
      {
        title: 'Drawing with light',
        text: 'In the night scene, I used a yellow tram and a coral moon to break up the dark trees. For Maha Shivaratri, I placed the figure directly in front of the moon so its silhouette carries the composition.'
      }
    ],
    links: [],
    slides: [
      { src: 'assets/vector5.jpg', preview: 'assets/studio/vector5.webp', alt: 'A yellow tram beneath a coral moon rising behind dark evergreen trees.', caption: 'Night tram' },
      { src: 'assets/vector4.jpg', alt: 'A seated silhouette and trident framed by a full moon above turquoise mountain mist.', caption: 'Maha Shivaratri' },
      { src: 'assets/vector3.jpg', preview: 'assets/studio/vector3.webp', alt: 'Cloud lettering above green hills and a signpost on a student developer group poster.', caption: 'GDGC · Campus poster' },
      { src: 'assets/vector1.jpg', alt: 'A Christmas tree, gifts and a glowing fireplace beside a snowy window.', caption: 'Avinya · Christmas' },
      { src: 'assets/vector2.jpg', alt: 'Three crosses on layered hills beneath a soft golden sunrise.', caption: 'Easter' }
    ]
  }
];
