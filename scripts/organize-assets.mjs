import fs from 'node:fs/promises';
import sharp from 'sharp';

const { images } = JSON.parse(await fs.readFile('docs/image-inventory.json', 'utf8'));
const classifications = [
['Gypsum ceiling installation, green boards and linear cutouts','Photo; high detail','gallery/ceiling-installation'],
['Warm minimal living room, recessed LED perimeter','Reference / possible render; medium','gallery/minimal-living-reference'],
['Completed ceiling with geometric LED lines','Photo; medium, oblique angle','services/geometric-gypsum-ceiling'],
['Ceiling with black linear profiles and spotlights','Reference photo; provenance unverified',''],
['Furnished living room with ceiling and wall treatment; watermark','Reference / probable render; medium',''],
['Arched wall niche during installation, scaffold','Photo; medium','gallery/arched-wall-installation'],
['Arched wall niche before finishing','Photo; good','services/arched-wall-niche'],
['Identical to image 2','Exact duplicate',''],
['Warm living room with cove lighting and timber wall','Reference / probable render; good for mood','hero/warm-living-reference'],
['Gypsum ceiling under construction with AC unit','Photo; medium',''],
['Same ceiling as 10, different angle','Photo; medium; related view',''],
['Ceiling layout with recessed linear channels','Photo; good','gallery/recessed-ceiling-layout'],
['Near duplicate of 10','Photo; near duplicate',''],
['Finished corridor ceiling with linear luminaire','Photo; medium','services/linear-corridor-ceiling'],
['Corridor with spotlights and linear luminaire','Photo; medium','gallery/corridor-lighting'],
['Near duplicate of 14','Photo; near duplicate',''],
['Exterior building site with scaffold','Photo; medium; not painting evidence',''],
['Near duplicate of 15','Photo; near duplicate',''],
['Exterior facade under construction','Photo; good; outside primary focus',''],
['Exterior facade, alternate angle','Photo; medium',''],
['Exposed metal roof and pink board partitions; watermark','Photo; medium; installation',''],
['Metal roof and partition installation; watermark','Photo; medium',''],
['Exterior ladder and scaffolding','Photo; medium; no useful decoration detail',''],
['Suspended tile ceiling and pink partitions','Photo; dim',''],
['Roof and pink boards, same site as 22; watermark','Photo; related view',''],
['Suspended ceiling in corridor during work','Photo; medium',''],
['Pink board corner with joint compound','Photo; medium; preparation, not finished paint',''],
['Suspended corridor ceiling, alternate view','Photo; medium; related view',''],
['Ceiling tiles and unfinished wall joints','Photo; good','gallery/wall-joint-preparation'],
['Suspended ceiling corner and raw joints','Photo; medium',''],
['Long corridor with ceiling tiles and wall preparation','Photo; medium',''],
['Interior ceiling and partitions during installation','Photo; good','gallery/interior-installation'],
];
const outputDirs = ['src/components/layout','src/components/home','src/components/services','src/components/ui','src/data','src/lib','public/images/services','public/images/hero','public/images/gallery','public/fonts'];
for (const dir of outputDirs) await fs.mkdir(dir, { recursive: true });
for (const [i, row] of classifications.entries()) if (row[2]) await sharp(`client-assets/originals/images/${images[i].name}`).rotate().resize({width:1600,withoutEnlargement:true}).webp({quality:85}).toFile(`public/images/${row[2]}.webp`);
const report = `# Client image audit\n\nThe later luxury redesign adds separately generated, labelled AI reference hero images with wide and mobile crops. They are not part of the 32 supplied-photo audit below. Asset paths, generation mode, and prompts are recorded in LUXURY_DESIGN.md and HERO_SLIDESHOW.md. The supplied warm-living reference remains in the services/gallery content.\n\nAll 32 photographs were visually inspected in the numbered contact sheets. Originals are preserved unchanged outside the deployment at \`client-assets/originals/images\`. Selected derivatives are auto-oriented WebP, capped at 1600px without enlargement, and published under \`public/images/{hero,services,gallery}\`. Three reviewed derivatives are intentionally not published and are retained at \`client-assets/unpublished/gallery\`. No ZIP files were present.\n\nPhotographs show physical spaces but do not independently verify authorship, location, or customer ownership. The public gallery labels them as supplied installation photographs, never as independently verified completed projects. Render classification is a visual assessment, not definitive provenance. Reference images are explicitly labeled on the website. No suitable finished painting photograph was found: the painting service uses a CSS color study. No attribution watermark was removed.\n\n| ID | Original | Dimensions | Visual subject | Assessment | Selected placement |\n|---|---|---|---|---|---|\n` + images.map((im,i)=>`| ${im.id} | ${im.name} | ${im.width}×${im.height} | ${classifications[i][0]} | ${classifications[i][1]} | ${classifications[i][2] || 'Archive only'} |`).join('\n') + `\n\n## Duplicates\n\nExact SHA-256 match: 2 and 8. Near duplicates confirmed visually: 10/13, 14/16, 15/18. Related views (not exact duplicates): 10/11, 17/19/20, 21/22/25, 24/26/28/29/30/31/32. Only selected distinct views are published.\n\n## Video\n\nThe supplied MP4 is preserved outside the deployment at \`client-assets/videos/client-source.mp4\`. It has not been visually reviewed and is not published in the gallery or served by the site.\n\n## Reproduce\n\nRun \`node scripts/audit-images.mjs\` then \`node scripts/organize-assets.mjs\`. The audit reads the preserved originals under \`client-assets\`, \`image-inventory.json\` records original dimensions and SHA-256 hashes, and the organizer writes only the selected public derivatives. Similarity detection uses grayscale thumbnail differences as a candidate finder; visual review makes the final classification. The generated hero images and social preview are maintained separately.\n`;
await fs.writeFile('docs/IMAGE_AUDIT.md', report);
console.log('Organized selected assets and recorded all 32 classifications.');
