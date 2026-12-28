# COX'S LAND — Grass & Ground Vegetation Asset Specification

Status: saved design specification; NOT yet integrated into the playable game.
Target repository: aimantaha101-gif/COXS_LAND
Target branch: expansion/vehicles-building-world-kit

## Purpose
Build a rich, botanically varied ground-vegetation library for the tropical Bangladesh/Cox's Bazar-inspired island. These are intended as actual in-game vegetation assets to be implemented and placed in the world, not merely mood-board inspiration. Do not begin placement until the user approves the visual reference collection.

## Collection targets
- Coastal/sandy/saline zones: 8 core design slots.
- Roadsides, homes, yards, fields and open clearings: 18 core design slots.
- Jungle, shaded forest floor, wet forest and mangrove margins: 25 core design slots.
- Additional groundcover/creeping plant variants: up to 9 slots.
- Approximate total target: 60 design slots. Species overlap between biomes is intentional; this is a target for visual variety, not a claim of 60 unique botanical species.

## A. Coastal vegetation — 8 core slots
1. Spinifex littoreus — sprawling, wind-shaped beach/dune grass clumps.
2. Cynodon dactylon — low dense grass patches.
3. Paspalum vaginatum — salt-tolerant coastal turf.
4. Paspalum scrobiculatum — small clumped grass.
5. Cyperus bulbosus — small coastal sedge.
6. Cyperus maritimus — sandy coastal sedge.
7. Ischaemum muticum — taller coastal grass.
8. Porteresia coarctata — salt-marsh wild-rice-like grass.

Additional coastal groundcovers:
- Ipomoea pes-caprae — beach morning glory; creeping runners, broad leaves and purple flowers.
- Canavalia rosea — creeping beach vine with broad leaves.
These are extra groundcover types, not part of the eight core grass slots.

Placement: dune edges, sandy open patches, saline mud margins and beach transition zones. Keep vegetation density irregular; leave visible sand, driftwood, stones and bare patches. Do not cover the entire beach in green.

## B. Ordinary roadside, home, yard and open-area grasses — 18 core slots
1. Cynodon dactylon — short, dense lawn-like patches.
2. Eleusine indica — small upright roadside clumps.
3. Dactyloctenium aegyptium — distinctive finger-like seed heads.
4. Digitaria ciliaris — spreading narrow-leaf grass.
5. Imperata cylindrica — taller narrow-bladed clumps.
6. Saccharum spontaneum — tall kans grass with white feathery plumes.
7. Chrysopogon aciculatus — short, firm ground-hugging grass.
8. Eragrostis unioloides — delicate fine seed heads.
9. Sporobolus diander — fine open seed sprays.
10. Setaria pumila — soft brush-like seed heads.
11. Panicum repens — spreading dense grass.
12. Paspalum conjugatum — broader leaves and paired seed spikes.
13. Axonopus compressus — low dense lawn/yard grass.
14. Echinochloa colona — wild field grass.
15. Urochloa mutica — taller spreading grass.
16. Oplismenus compositus — shade-tolerant low grass.
17. Cyperus rotundus — sedge-like clumps.
18. Kyllinga brevifolia — short sedge with small rounded flower heads.

Placement:
- Home yards: mostly low Cynodon/Axonopus patches, with sparse mixed weeds at edges.
- Roadsides: mixed Eleusine, Digitaria, Dactyloctenium, Setaria, Imperata and occasional Kans.
- Open fields: mixed heights and species, irregular density, visible soil and bare patches.
Avoid identical repeated clumps and avoid a uniform green carpet.

## C. Jungle and forest-floor grasses, sedges and ferns — 25 core slots
1. Leersia hexandra — wet-ground grass.
2. Oplismenus compositus — shade-loving forest-floor grass.
3. Centotheca lappacea — delicate forest grass.
4. Ottochloa nodosa — spreading woodland grass.
5. Lophatherum gracile — broad, graceful narrow blades.
6. Cyrtococcum oxyphyllum — shade-grown forest grass.
7. Eragrostis unioloides — fine seed-head grass.
8. Sporobolus diander — fine open seed sprays.
9. Panicum repens — dense spreading grass.
10. Paspalum conjugatum — broad-leaved forest-edge grass.
11. Imperata cylindrica — taller grass patches in clearings.
12. Saccharum spontaneum — tall plume grass in open wet margins.
13. Setaria pumila — brush-like seed heads.
14. Digitaria ciliaris — spreading small grass.
15. Ischaemum rugosum — moist-ground grass.
16. Cyperus spp. — varied sedge clumps.
17. Fimbristylis spp. — fine-leaved wetland sedges.
18. Schoenoplectus spp. — taller wetland sedges.
19. Eleocharis spp. — thin-stemmed marsh plants.
20. Carex spp. — dense low sedges.
21. Acrostichum aureum — large golden/mangrove fern (tiger fern), especially mangrove margins.
22. Dicranopteris linearis — branching ground-cover fern.
23. Nephrolepis spp. — bushy sword ferns.
24. Pteris vittata — medium-sized pinnate fern.
25. Diplazium spp. — larger forest fern.

Placement:
- Deep jungle shade: Oplismenus, Centotheca, Ottochloa, Lophatherum, Cyrtococcum and ferns.
- Damp stream/canal edges: Leersia, Cyperus, Fimbristylis, Schoenoplectus and Eleocharis.
- Mangrove margins: Acrostichum aureum and suitable salt/wet-tolerant species.
- Clearings and trails: Imperata, Setaria, Digitaria and mixed grasses.
Keep forest floor layered with leaf litter, exposed soil, roots, twigs, stones, moss-like ground cover and gaps. Do not make every forest patch equally dense.

## D. Extra groundcover variants — up to 9 slots
Include creeping vines and low ground-cover forms, beginning with:
- Ipomoea pes-caprae.
- Canavalia rosea.
The remaining slots may be selected after reviewing suitable Bangladesh/tropical reference photographs. Do not invent botanical names or label an unverified species as native. It is acceptable to use distinct visual variants of verified species when species-level certainty is unavailable.

## Required visual and technical quality for every asset
- Each plant type must have a recognizably distinct silhouette and leaf/blade/stem structure; do not create the library by only scaling or recoloring one generic grass mesh.
- Include natural color variation within a species, while preserving plausible botanical appearance.
- Create multiple size, age, clump-density and orientation variants where appropriate.
- Add flowers, seed heads, runners, roots or distinctive structures when characteristic.
- Use wind animation with subtle, varied motion; roots/base should remain grounded and avoid rubbery movement.
- Provide close-range detailed mesh/materials and suitable distance LODs/billboards where appropriate.
- Use shared materials/atlases and instanced rendering; cull by distance and biome.
- Preserve stable Android frame pacing. Do not silently lower the game's High graphics setting or remove existing features to make vegetation fit; profile and optimize.
- Respect terrain height, slope, wetness, salinity and biome masks. Place individual clumps irregularly with controlled density and exclusion zones for roads, paths, buildings, bridge decks, water channels and gameplay interaction areas.
- For wet areas, distinguish emergent plants from submerged plants; do not place terrestrial clumps floating above water.
- Support future interaction hooks if required (e.g. cuttable grass/fiber harvesting), but do not invent a new gameplay system without integrating with existing systems.

## Asset sourcing and rights
Reference photographs are for identifying botanical form, leaf shape, height, density and natural habitat. They are not permission to copy a paid model or its textures. Use original procedural meshes or assets with clear licenses that allow the intended game use. Record source and license for every imported asset. Do not import huge high-poly assets without mobile LOD/optimization.

## Workflow / acceptance gates
1. Prepare a visual reference board for each species/type, grouped by coastal, ordinary/open-area and jungle/forest categories.
2. User reviews and approves the visual appearance before final asset production/placement.
3. Produce/import original or license-cleared 3D assets and their LODs/materials.
4. Integrate into the current COX'S LAND workspace and existing terrain/biome rendering; do not replace the current island or overwrite protected main branch.
5. Validate visually in the actual game: close-up and distant views, different biomes, day/night, wind, wet areas, and High graphics performance.
6. Report actual results; do not claim implementation or performance success until verified.

## Important
This file is a saved design specification only. It does not mean the 3D assets have already been downloaded, created, committed, or placed in the playable world.