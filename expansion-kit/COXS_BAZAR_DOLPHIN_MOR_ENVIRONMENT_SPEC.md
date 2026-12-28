# COX'S LAND — Cox's Bazar / Dolphin Mor Environment Implementation Specification

Status: detailed design brief saved to expansion branch; NOT yet built or tested in the playable game.
Target: aimantaha101-gif/COXS_LAND
Branch: expansion/vehicles-building-world-kit
Priority: high — recognizable real-world location identity.

## 1. Visual target
Create a playable, deserted survival-game version of the Cox's Bazar town-beach district. It must read as Cox's Bazar, not a generic tropical resort. Use real reference photographs, street-level videos, aerial/satellite context, and verified landmarks to guide proportions, road alignment, facade shapes, signage placement, beach furniture, tree lines, skyline and sightlines. Build original game-ready 3D assets; do not paste random photos onto building surfaces as a substitute for geometry. Use original or properly licensed textures/models. Reference photos are for observation and reconstruction; do not copy third-party logos/trade dress without permission.

## 2. Connected district layout
Build one continuous playable district linking:
- Dolphin Mor / Kolatoli Square (main junction and shark/marine-animal sculpture landmark)
- Kolatoli Road and hotel/restaurant strip
- Kolatoli Beach / beach access
- Sugandha Point and beach-market access
- Laboni Point and beach entrance / souvenir-market edge
- Jhau Bon / casuarina coastal grove and walking corridors
- Beachfront promenade / open sand / sea-facing skyline

Keep the sea on the correct seaward side and town buildings inland. Use a coherent coastal strip and connect inland roads logically. Compress distances for gameplay only if visual direction, road connections, shoreline continuity and sightlines remain consistent.

## 3. Dolphin Mor landmark and road junction
- Reconstruct circular junction geometry, curbs, splitter islands, road entry angles, lane widths, pedestrian edges, road markings, streetlights, utility poles and overhead cable clutter.
- Include a recognizable central marine-animal sculpture/fountain based on current Dolphin Square references, visible from approach roads.
- Add the nearby police box/checkpoint as a small recognizable roadside structure with bilingual sign: "পুলিশ বক্স" / "POLICE BOX". No active police NPCs are required in the deserted scenario.
- Add bus-terminal / welcome-to-Cox's-Bazar gateway signage only where supported by real approach-road references.
- Junction must be navigable; collision and curb height must be correct.

## 4. Buildings, restaurants and hotels
Create a recognizable cluster of Cox's Bazar-style mid-rise hotels, restaurants, shops, convention/market blocks and mixed-use buildings. Match selected reference buildings' floor count, height silhouette, width/depth, spacing, balcony rhythm, window sizes, facade projections, rooftop parapets/water tanks, paint colors, sun-fading, salt-air staining, AC outdoor units, awnings, shutters, grills, shopfronts, signage boards, entrance steps, parking setbacks and sidewalk relationships.

Important reference businesses/landmarks to research and model as environmental references in their correct areas:
- Shalik Restaurant & Convention Hall — Dolphin Mor.
- Poushee Hotel & Restaurant — World Beach Resort / Dolphin Mor area.
- Palongki Restaurant — World Beach Resort / Kolatoli-Dolphin Circle area.
- Nearby hotels, resorts, cafes, souvenir shops and beach-market stalls.
Use generic/original in-game branding if exact trademark reproduction is not cleared. Preserve bilingual local signage density and visual rhythm; avoid generic English-only resort architecture.

## 5. Deserted-world gameplay state (not horror)
- No civilians, active staff, diners, shopkeepers, traffic or functioning business interiors.
- Exterior buildings remain structurally intact and recognizable. Most shutters/doors are closed or quiet; selected doors are enterable for looting.
- Interiors are empty of furniture, decorative clutter, food displays and people. Keep floorplans readable and lightweight.
- Place loot at believable selected locations: hotel reception/store rooms, restaurant kitchens/storage, market stalls, roadside shops, police box, bus/vehicle stops, service rooms and garages. Use controlled spawn points and rarity tiers.
- Some windows can be dark, dusty or partly open; do not use broken glass/decay everywhere.

## 6. Beach seating and public furniture
Include the familiar Cox's Bazar beach furniture:
- beach sun loungers / reclining chairs that a person can lie on (শোয়ার মতো বিচ চেয়ার / সান লাউঞ্জার);
- simple long public benches facing the sea, plus smaller paired benches near access paths;
- shaded beach seating, umbrellas/canopies and small beach-side rest shelters where supported by references;
- occasional lifeguard/lookout tower, flag poles, bins, bollards, low railings and beach access steps/ramps.
Vary furniture density by point. Place loungers on sand in believable rows/clusters, not paved roads. In the deserted state they are empty and slightly weathered, not broken/ruined.

## 7. Roads and abandoned vehicles
- Main town roads and key connecting roads must be paved asphalt/concrete, with realistic width, curbs, drains, patched repairs, faded lane markings, zebra crossings and junction paint.
- Smaller access lanes may vary, but Dolphin Mor / Kolatoli main roads should visibly be paved.
- Add abandoned/parked static vehicles along road edges and parking bays: buses, minibuses, cars, jeeps, microbuses, CNG/auto-rickshaws and motorbikes. Survival-game environmental storytelling: empty, dusty, sun-faded, lightly weathered; some with flat tires or open doors, but not all wrecked or burnt.
- Vehicles must not block all road width or create unfair navigation bottlenecks. Some may be loot/search points; others scenery. Use cheap collision proxies and LODs.
- No moving traffic or occupants in the deserted version.

## 8. Signage system — critical priority
Build a reusable signboard system with Bengali and English text, locally appropriate fonts/line breaks, hotel/restaurant/shop fascia boards, vertical hotel signs, rooftop signs, road direction signs, beach-point signs, parking signs, police-box signs, bus-stop signs, lifeguard signs and warning boards.
Match each chosen reference sign's color, shape, proportions, lettering hierarchy, mounting height, orientation and material (painted metal, acrylic, flex/banner, reflective road sign), including weathering/illumination. Avoid random gibberish text. Use proper Bangla font atlases/SDF or textures so Bengali renders correctly. Keep signs legible at gameplay distance with mipmaps and sensible dimensions.
Illustrative strings (verify exact wording and placement from photos): "ডলফিন মোড় / DOLPHIN MOR", "কলাতলী / KOLATOLI", "সুগন্ধা পয়েন্ট / SUGANDHA POINT", "লাবণী পয়েন্ট / LABONI POINT", "পুলিশ বক্স / POLICE BOX", "সমুদ্র সৈকত / SEA BEACH", "পার্কিং / PARKING".

## 9. Cox's Bazar sky, clouds, weather and beach atmosphere
Implement a real-time procedural sky/scenario rather than a static skybox only:
- layered volumetric-looking procedural 2D/3D clouds or shader-based layers; large soft tropical cumulus clouds, thin high clouds, distant haze and cloud shadows moving slowly with wind;
- cloud density/color responds to day/night, sun direction, sunrise/sunset, storm state and weather;
- visible sun disc and bright coastal sky; warm golden-hour/sunset gradient; blue-hour transition; cooler moonlit night;
- sea-horizon haze, atmospheric perspective, distant coastline and consistent sun reflection on water;
- cheap moving cloud-shadow effect across beach/roads/vegetation using animated texture or shader mask; avoid expensive volumetric ray marching;
- weather presets: clear humid coastal day, scattered cumulus, hazy afternoon, dramatic sunset clouds, overcast/rain, cyclone/storm cloud cover.
Use procedural shaders/materials and reusable textures. Keep Android performance in mind.

## 10. Beach and sea context
Wide sandy shore with dry/wet sand transition, tidal waterline, shallow surf, foam bands and layered waves. From beach and offshore viewpoints, preserve correct skyline silhouette: town buildings, hotel strip, Jhau tree line, beach width and distant inland green ridge in correct relative order. Beach furniture, stalls, access points and lifeguard structures must align to shore and not float or intersect the waterline.

## 11. Jhau Bon / casuarina grove
Create Casuarina equisetifolia rows/clusters with needle-like foliage, rough dark trunks, wind-bent crowns, filtered dappled light and sandy root zones. Make a recognizable coastal corridor with walking paths, benches and gaps opening toward the beach. Use varied ages/heights and natural irregular spacing, not a perfect grid. Add fallen needles, cones, roots and sparse coastal undergrowth. Wind direction should affect treetops, grasses, flags and beach canopies consistently.

## 12. Suggested modular TypeScript/Three.js boundaries
Adapt to the actual project architecture and reuse existing systems; these are suggested responsibilities, not permission to duplicate render loops, clocks or world roots:
- coxBazarDistrictLayout.ts — connected POI and road layout, transform/scale configuration.
- dolphinMorLandmark.ts — roundabout, sculpture/fountain, police box and approach signs.
- coastalBuildingCatalog.ts — building archetypes, dimensions, facade palettes, floor counts and signage anchors.
- signageCatalog.ts / signageRenderer.ts — bilingual sign definitions and rendering.
- beachFurnitureCatalog.ts — loungers, benches, umbrellas, shelters, bins, flags and lifeguard tower.
- abandonedVehicleCatalog.ts — static buses/cars/jeeps/CNG/motorbikes, damage/weather variants and loot flags.
- coxBazarSky.ts — time-of-day, clouds, haze, cloud-shadow and weather presets.
- jhauGrove.ts — casuarina placement, path openings, ground litter and wind animation.
- districtLootSpawns.ts — authored indoor/outdoor loot spawn anchors.

## 13. Mobile performance constraints
Android-first: instancing for repeated loungers, benches, poles, signs, windows, AC units, street props, trees and vehicles; LOD for buildings/cars/trees; occlusion/distance culling; shared materials/atlases; compressed textures; pooled effects. Avoid expensive real-time GI, full volumetric cloud ray marching, SSR, planar water reflections or per-object dynamic shadows across the whole city. Use baked/vertex lighting, shader approximations, selective shadows and impostors. Maintain existing High quality setting; profile before lowering quality. Never silently replace protected player movement or island terrain systems.

## 14. Initial reference links — verify before asset creation
- Wikimedia Commons — Kolatoli / Dolphin Square photo collection: https://commons.wikimedia.org/wiki/Category:Kolatoli
- Dolphin Square, Cox's Bazar 02 (CC BY-SA 4.0; attribute author Owais Al Qarni if reusing the image itself): https://commons.wikimedia.org/wiki/File:Dolphin_Square,_Cox's_Bazar_02.jpg
- Dolphin Square 05 (street junction / shark sculpture): https://commons.wikimedia.org/wiki/File:Dolphin_Square,_Cox's_Bazar_05.jpg
- Cox's Bazar town street / shop signs (2019): https://commons.wikimedia.org/wiki/File:City_of_Cox's_Bazar_in_2019.38.jpg
- Sugandha Point town/beach view: https://commons.wikimedia.org/wiki/File:Cox's_bazar_town_view_at_sugondha_point.jpg
- Kolatoli beach skyline / beach furniture: https://www.sampanresort.com/about-us/blog/marine-drive-vs-kolatoli-vs-inani
- Dolphin Mor to Kalatali Road route: https://www.albatrossresort.com/find-our-hotel
- Location relationship brochure (Dolphin More, Kolatoli, Sugandha, Laboni): https://www.edenbaybd.com/brochure/Eden_Bay_Brochure.pdf
- Street-level route video (Kolatoli to Laboni via Dolphin Mor): https://www.youtube.com/watch?v=DNWIP6BUDmU

## 15. Implementation order
1. Inspect current scene, camera scale, terrain, road and asset systems once.
2. Build district blockout and validate coastline/road/POI orientation.
3. Add Dolphin Mor landmark, paved roads, police box and key road signs.
4. Add building silhouettes/facade archetypes, then selected recognizable exteriors.
5. Add beach furniture, Jhau grove, static abandoned vehicles and roadside props.
6. Add procedural clouds/sky and coastal lighting/weather integration.
7. Add empty enterable interiors and loot spawn anchors.
8. Optimize with instancing/LOD/atlases and test Android performance.
9. Run one final typecheck/build and report actual results. Never claim unimplemented assets, imported photos, tests or FPS results.

## 16. Acceptance checklist
- From the sea, town/beach skyline and Jhau tree line are recognizable and spatially coherent.
- From Dolphin Mor, junction sculpture, police box, paved roads, building heights, signboard density and road geometry read like the real area.
- Kolatoli, Sugandha and Laboni beach segments feel distinct but connected.
- Beach loungers/reclining chairs and sea-facing benches are present in believable positions.
- Buildings match facade structure/color/signboard placement based on selected references.
- Bangla text renders correctly and is legible; no gibberish signs.
- Static abandoned buses/cars/CNGs appear at road edges without blocking traversal.
- Interiors are empty but selected buildings are enterable and have sensible loot spawns.
- Clouds, sun, haze, sunset and storm states update over time and synchronize with the existing match clock.
- Mobile performance is measured; no silent downgrade of High quality or regression to protected movement/island systems.


## 17. Inland mountain jungle and high-value army camp sector
The inland side opposite the busy Cox's Bazar town/beach strip must be a dense, elevated jungle-and-hill biome. It is not a small decorative hill patch:
- Build several connected mountain ridges with visible elevation changes, steep faces, saddles, ravines, rocky outcrops, exposed red-brown soil, erosion channels and forest-covered slopes.
- The mountain skyline should be visible from town/beach and the sea-facing view, with atmospheric depth. Keep the distant ridge silhouette coherent with the Cox's Bazar coastal setting; do not add snow peaks here.
- Cover most slopes with dense tropical/subtropical forest: tall broadleaf canopy, bamboo clusters, palms only where ecologically appropriate, ferns, vines, shrubs, roots, leaf litter, mossy shaded rocks and sparse clearings. Forest density must increase away from the developed town strip.
- Create narrow winding mountain access roads with paved or worn asphalt sections, dirt/gravel shoulders, drainage cuts, retaining walls, switchbacks, steep gradients and safe vehicle turning radii. Roads must be physically drivable and connect the town-side road network to the camp gate.
- Include small footpaths, stream gullies and natural rock ledges. Use LOD/instancing and preserve mobile performance.

### Army camp on the mountain
Place a large, high-ground, fenced military-style camp on a mountain shoulder/ridge, not at beach level:
- Main gate and bilingual warning/identity boards, perimeter fence, guard/watch towers, barracks, command office, armory, supply warehouse, medical room, fuel store, vehicle bay, radio mast, generator and training/open yard.
- Terrain must support the compound with a leveled terrace, retaining walls and a road approach. Buildings must be enterable in later gameplay integration; keep interior shells empty and loot-ready.
- Add controlled high-value loot distribution: rare weapons/equipment in the armory, ammunition and tools in the warehouse, medical supplies in the medical room, fuel/repair items in the vehicle bay. Do not put all rare loot in one crate.
- Add objective hooks for disabling the alarm, unlocking the armory, securing the depot and extracting supplies. Camp loot should be valuable enough to attract rival teams but balanced by its elevation, visibility and approach risk.
- Guard AI and combat integration are future gameplay tasks; do not populate the visual blockout with fake active NPCs or claim AI is implemented.
- The camp should be visible as a recognizable landmark from some distant viewpoints, but partly concealed by trees from low approach angles.

## 18. Loot-density geography
The Cox's Bazar developed/tourist district is the high-density scavenging zone:
- Hotels, restaurants, markets, shops, storage rooms, bus/vehicle stops, police box, garages and beach-side kiosks have more frequent common-to-rare loot anchors than ordinary forest.
- The army camp is a separate high-risk, high-value loot zone with specialized loot categories and a controlled rarity budget.
- The deep jungle and ordinary hills have lower-density survival loot: fruit, wood, stone, herbs, water access and occasional small caches, not the same weapon density as the city/camp.
- Author spawn points per room/building with clear loot category, tier, respawn policy (normally no respawn during one match), visibility and interaction radius. Prevent loot from floating, clipping, or appearing inside inaccessible geometry.
- Preserve match fairness: randomize within authored spawn anchors and rarity caps; do not guarantee top-tier weapons to every team.


## 19. Current procedural implementation files (initial blockout)
The expansion branch now contains these first-pass source modules:
- src/bangladeshGroundVegetation.ts — instanced grass/sedge/fern/creeper archetypes, biome distribution and shader wind.
- src/saintMartinIslet.ts — Saint Martin-inspired offshore islet with coconut palms, Keya-like coastal plants, thatched huts, jetty and a small boat.
- src/coxBazarCoastalDistrict.ts — paved road, hotel/restaurant facade archetypes, Bengali/English signboards, police box, abandoned static vehicles, benches, reclining loungers, umbrellas, Dolphin Mor marine sculpture, clouds and preview sky cycle.
- src/coxBazarMountainSector.ts — mountain/jungle/road/Army Camp visual blockout.
- src/coxBazarLootZones.ts — urban and camp loot spawn anchors.
- src/game.ts — connects the above modules into the current scene.

These are procedural first-pass assets. They have not yet been visually verified in the game preview, collision-integrated, typechecked or performance-tested. Do not describe them as final quality or exact 1:1 reconstruction until those checks are complete.

## 20. Saint Martin-inspired islet ecology and built form
Use the Saint Martin's Island biological survey and Bangladesh Department of Environment master plan as ecological references:
- Coconut palms around homesteads and cultivated settlement areas.
- Keya / Pandanus as a strong coastal/dune-edge visual identity, with spiky radial leaves and visible fruits.
- Nishinda in sandy patches.
- Shaora / Streblus asper and other locally recorded shrubs/trees in suitable rocky/sandy habitat.
- Small mangrove patches with Keora / Sonneratia apetala and Lumnitzera racemosa only in suitable tidal/wet pockets.
- Modest coastal homestead huts, timber/bamboo structure, raised floor where appropriate, thatched roof, simple footpaths and fishing boat/jetty.
Avoid filling the whole islet with coconut palms only; preserve open sand, rock and natural vegetation pattern. The islet in current code is only a visual blockout until swim/boat traversal and collision make it reachable.

Reference evidence:
- BOBLME (2015), Saint Martin's biological survey report: https://www.boblme.org/documentRepository/BOBLME-2015-Ecology-48.pdf
- Government of Bangladesh, Department of Environment, Strategic Master Plan of Saint Martin's Island (September 2025): https://objectstorage.ap-dcc-gazipur-1.oraclecloud15.com/n/axvjbnqprylg/b/V2Ministry/o/office-moef/2024/12/c872f439de054c2c871e50825786e0d7.pdf

## 21. Bangladesh hillscape reference distinction
Use the different hill regions as visual references, not as a claim that they are geographically adjacent to Cox's Bazar:
- Cox's Bazar inland hills: coastal hill silhouette, tropical/subtropical forest and humid haze; this remains the actual playable hill identity.
- Sitakunda / Chandranath: layered green slopes, forest trails, rock/stream gullies and nearby waterfall inspiration.
- Khagrachhari / Alutila: broad valley viewpoints, layered distant ridges and open sky.
- Sajek: mist bands between distant ridges and cloud-wrapped valley atmosphere; use only for optional weather/atmospheric inspiration.
Do not place an Alutila viewpoint or Sajek-style mountain ridge directly next to Dolphin Mor as if it were the real Cox's Bazar landscape. The actual location layout remains coherent.

Reference sources:
- Sitakunda / Chandranath: https://vromonguide.com/sitakunda-day-tour-plan
- Official Alutila Tourism Center, Khagrachhari: https://alutila.dc-khagrachhari.gov.bd/
- Sajek photo/reporting reference: https://www.prothomalo.com/bangladesh/

## 22. Photo asset ingestion and exact-replica limits
See expansion-kit/COX_BAZAR_IMAGE_REFERENCE_MANIFEST.md for curated photo sources and licensing notes.
- Dolphin Square / Kolatoli reference images include Wikimedia Commons photos by Owais Al Qarni under CC BY-SA 4.0; comply with attribution and share-alike if those actual files are reused.
- Some hotel/restaurant photos and publisher images are reference-only; do not ship them in the game without permission.
- Use a photo as a close-up building texture only if it is a properly licensed texture and the intended flat/photo appearance is desired. For playable close-up architecture, reconstruct geometry and create original materials.
- Exact building replication requires multiple photos of the same facade, front/side angles, signage details and verified location. One image is not enough to promise a 1:1 replica.
