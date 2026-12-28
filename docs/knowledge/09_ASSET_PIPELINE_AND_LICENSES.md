# COX'S LAND — Asset Pipeline and Licensing

## Purpose
Keep models, textures, audio and animations consistent, lightweight, traceable and legally usable.

## Asset source priority
1. Original assets created specifically for COX'S LAND.
2. Assets with a clear licence that permits the intended use and distribution.
3. AI-generated assets only when the tool's terms, ownership/use rights and export conditions are checked.

Never rip assets from commercial games or use files with unclear provenance. Do not upload paid/private asset packs to a public repository unless redistribution is explicitly permitted.

## Required asset record
Maintain an `ASSET_LICENSES.md` manifest. Every external asset record must include:
- Asset ID and display name.
- Asset type (model, texture, audio, animation, font, etc.).
- Creator or publisher.
- Exact source URL.
- Licence name and licence URL.
- Attribution text, if required.
- Whether modification is allowed.
- Intended in-game use.
- Local project path and file format.
- Date checked and reviewer.
- Notes on restrictions or proof of purchase/permission (never commit private receipts or secrets).

If any required field is unknown, mark the asset UNVERIFIED and do not ship it.

## Model import checklist
- Confirm licence and source before download/integration.
- Confirm units, scale, pivot/origin and forward axis.
- Inspect polygon count, material count and texture dimensions.
- Remove hidden geometry and unused materials where safe.
- Check normals, UVs, transparency and texture compression.
- Confirm mobile-friendly file size and loading behavior.
- For rigged characters, inspect skeleton, animation clips, root motion and foot contact.
- Keep a fallback placeholder until the imported asset passes runtime checks.

## Asset style acceptance
- Match the Visual Art Bible.
- Use consistent scale and material response.
- Avoid excessive small details that disappear on phones.
- Avoid large textures when a smaller compressed texture is visually sufficient.
- Reuse material instances and geometry where practical.
- Check the asset under the actual game lighting, not only in a model viewer.

## AI-generated asset workflow
Before using an AI-generated model, image, texture, sound or animation:
1. Identify the exact generation service and its current terms.
2. Check commercial-use and redistribution conditions.
3. Confirm the exported format works with the current Three.js pipeline.
4. Inspect topology, UVs, rigging and animation rather than assuming they are production-ready.
5. Record the tool, prompt/reference provenance where appropriate, date and licence/terms checked.
6. Do not replace project assets in bulk without owner review.

## Repository hygiene
- Do not commit API keys, account tokens, private asset links or paid pack archives.
- Keep large binary assets out of Git unless their size and licence are appropriate.
- Use Git LFS or an approved external asset workflow only after owner approval.
- Preserve original source files when licence terms require them.
