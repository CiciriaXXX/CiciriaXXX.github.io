import images from './treeDesignImages.json';

const p = (text) => ({ type: 'paragraph', text });

const primaryArtwork = (key, title, meta, alt) => ({
  ...images[key],
  title,
  meta,
  alt,
});

const otherArtwork = (key, alt) => ({
  ...images[key],
  alt,
});

const beat = (id, mediaKey, title, text, alt) => ({
  id,
  title,
  text,
  media: { ...images[mediaKey], alt },
});

export const treeDesign = {
  id: 'design',
  title: 'Design',
  lang: 'en',
  children: [
    {
      id: 'background',
      title: 'Background',
      lang: 'en',
      blocks: [
        {
          type: 'technical-intro',
          layout: 'artist-portrait',
          media: {
            type: 'figure',
            ...images['artist-portrait'],
            alt: 'Photograph of ceramic artist Peng Rongxin holding a paintbrush and smiling in front of a large unfinished banyan-tree porcelain plaque painting.',
          },
          blocks: [
            p('This project is inspired by my grandfather, **Peng Rongxin (1944–2019)**, and his porcelain paintings. After graduating from Jingdezhen Ceramic Institute (now Jingdezhen Ceramic University), he spent his career in Jingdezhen, Jiangxi, creating ceramic art. He was named one of the first Masters of Arts and Crafts of Jingdezhen, and his large porcelain plaque painting “Ruijin, the Former Red Capital” is **displayed in the Great Hall of the People in Beijing**.'),
            p('Jingdezhen has over a thousand years of porcelain-making history, and its traditional handcraft techniques are recognized as **China’s National Intangible Cultural Heritage**. My grandfather specialized in **porcelain plaque paintings**, where mineral pigments are painted directly onto flat porcelain slabs or vessels and fired multiple times at high temperatures. Firing large flat plaques without warping or cracking takes years of skill, yet once the pigments fuse into the glaze, the colors stay permanent and do not fade, **combining traditional Chinese brushwork with the sheen and white space of porcelain**. He worked across several techniques, including xin fencai (soft, bright overglaze enamels) and doucai (underglaze blue-and-white outlines filled with overglaze color), and ancient banyan trees became his signature subject.'),
          ],
        },
        {
          type: 'porcelain-artwork-strip',
          label: 'Horizontal gallery of other porcelain works by Peng Rongxin',
          primaryLabel: 'Primary Reference Works',
          secondaryLabel: 'Other Works by My Grandfather',
          primary: [
            primaryArtwork(
              'art-tree',
              'A Great Big Tree',
              'Xin fencai porcelain plaque · 2008',
              'Peng Rongxin’s 2008 xin fencai porcelain plaque painting A Great Big Tree, showing an ancient banyan tree, grassy bank, pond, and white geese.',
            ),
            primaryArtwork(
              'art-peony',
              'Quiet Grace, Subtle Fragrance',
              'Doucai porcelain vase · 2009',
              'Peng Rongxin’s 2009 doucai porcelain vase Quiet Grace, Subtle Fragrance, depicting red and white peonies with blue-and-white leaves.',
            ),
            primaryArtwork(
              'art-summer',
              'Summer of 2004',
              'Fencai porcelain jar · 2004',
              'Peng Rongxin’s 2004 fencai porcelain jar Summer of 2004, depicting a lively gathering of people beneath a large tree.',
            ),
          ],
          secondary: [
            otherArtwork('other-banyan-plaque', 'Porcelain plaque painting by Peng Rongxin showing an ancient banyan tree, pond, lily pads, and geese.'),
            otherArtwork('other-glaze-vase', 'High-temperature color-glaze porcelain vase by Peng Rongxin depicting a waterfall and mountain pavilion.'),
            otherArtwork('other-blue-vase', 'Blue-and-white porcelain landscape vase by Peng Rongxin depicting misty cliffs and pine trees.'),
            otherArtwork('other-autumn-jar', 'Porcelain jar by Peng Rongxin depicting a boat on an autumn river with red foliage.'),
            otherArtwork('other-greatwall-vase', 'Porcelain vase by Peng Rongxin depicting the Great Wall winding across autumn mountains.'),
            otherArtwork('other-plate', 'Painted porcelain plate by Peng Rongxin depicting a young woman feeding lambs.'),
            otherArtwork('art-morning-2003', 'Xin fencai porcelain plaque painting by Peng Rongxin showing a wooden boat resting in morning mist.'),
            otherArtwork('art-spring-2006', 'Xin fencai porcelain plaque painting by Peng Rongxin showing green banyan branches and water buffalo.'),
            otherArtwork('art-hill-2008', 'Xin fencai porcelain plaque painting by Peng Rongxin showing a green hill rising above mist.'),
            otherArtwork('art-autumn-2009', 'Xin fencai porcelain plaque painting by Peng Rongxin showing autumn cliffs and mountain streams.'),
            otherArtwork('art-morning-song-2009', 'Xin fencai porcelain plaque painting by Peng Rongxin showing an arching banyan tree beside water.'),
            otherArtwork('art-river-2010', 'Xin fencai porcelain plaque painting by Peng Rongxin showing pine trees along a misty riverbank.'),
          ],
        },
      ],
    },
    {
      id: 'design-approach',
      title: 'Design Approach',
      lang: 'en',
      blocks: [
        p('This project **started as a single 3D rendering study** based on “A Great Big Tree,” and I later expanded it into a first-person exploration game in memory of my grandfather. When choosing a narrative perspective, I opted for a **calm, gallery-retrospective framing** that follows his life as an artist, rather than diving directly into private family memories. On one hand, his porcelain paintings depict **imagined, poetic landscapes rather than everyday domestic spaces**, so placing literal household anecdotes inside this painted world would have felt out of place. On the other hand, **keeping a quiet distance**—honoring him through his artwork and lifelong dedication to painting—felt like a steadier way for me to remember him, saving the personal reveal for the final line: “To me, he was my beloved grandfather.” Throughout the game, the **banyan tree** serves as the central motif, echoing his signature painted subject while symbolizing the steady shelter he gave our family.'),
        p('To keep players focused on the painted scenes and narration pacing, the game deliberately uses **light, low-pressure interactions with no fail states**—feeling like a slow walk through a living exhibition. Each of the six interactive chapters pairs a scene metaphor with a stage of his life and career:'),
        {
          type: 'narrative-arc',
          items: [
            beat(
              'sketches',
              'beat-sketches',
              'Gathering Sketches',
              'Upon entering the painted world, players search the hillside and tree roots for scattered early sketches to fill a sketchbook—echoing **his boyhood love of drawing** in Wanzai, Jiangxi, where he filled notebooks with streets, passersby, and streams.',
              'Open in-game sketchbook displaying two collected early ink sketches of street scenes and train passengers.',
            ),
            beat(
              'mist-ox',
              'beat-mist-ox',
              'Following the Ox Through Mist',
              'At first, thick mist pushes the player back, representing early uncertainty. Once the sketches are collected, an ox from the painting guides the player through the fog—reflecting how **he left home at fourteen to study painting** at Jingdezhen Ceramic Institute.',
              'First-person view following a painted ox walking straight into dense white mist.',
            ),
            beat(
              'peonies',
              'beat-peonies',
              'Blooming Peonies',
              'Beyond the mist lies a puzzle inspired by his doucai vase “Quiet Grace, Subtle Fragrance.” Clicking to make every peony bud bloom mirrors **his first career achievements** designing porcelain decals at a factory and becoming a senior arts and crafts master.',
              'Completed peony puzzle showing red, pink, and pale white peonies blooming on blue-and-white stems.',
            ),
            beat(
              'fragments',
              'beat-fragments',
              'Piecing Fragments Together',
              'Back in the main scene, shattered sketch fragments lie on the grass—symbolizing how his steady life suddenly broke apart when **his state-run factory closed in the 1990s**. **Reassembling the pieces** reflects how he turned to private kilns, learned to paint directly on porcelain, and rebuilt his path.',
              'In-game sketchbook view showing broken porcelain plate design fragments being reassembled.',
            ),
            beat(
              'gathering',
              'beat-gathering',
              'Lighting Figures Beneath the Tree',
              'Blending “A Great Big Tree” with “Summer of 2004,” players light up twelve figures beneath the banyan tree in color order while musical layers gradually build—shifting from quiet solitude to a lively gathering, symbolizing **his late-career revival in his sixties** and the warm life he provided for his family.',
              'Wide shot of all twelve figures gathered under the banyan tree with a swan on the reflective pond in the foreground.',
            ),
            beat(
              'handshake',
              'beat-gallery-handshake',
              'A Handshake in Light',
              'After pulling back to take in the gathering under the tree, the scene returns to the exhibition hall, where a white silhouette of my grandfather appears before “A Great Big Tree” and extends a hand. **Shaking his hand offers a quiet farewell** before the credits scroll through his life’s work.',
              'Exhibition gallery scene with a luminous white silhouette of the artist standing before the framed A Great Big Tree painting.',
            ),
          ],
        },
      ],
    },
  ],
};
