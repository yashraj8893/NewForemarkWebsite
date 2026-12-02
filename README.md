# Foremark source patch — concepts 5190 and 5192

This is an **apply-ready source patch**, not a standalone preview bundle. Its paths mirror the Foremark React project.

## Apply
1. Back up the existing files if needed.
2. Extract this ZIP into the root of the Foremark project, allowing it to overwrite the listed files.
3. Run `npm run build` to verify the project.

## Included changes
- `src/components/HostingProcessDepthCarousel.tsx` and `.css`: replaces the Hosting process carousel with the selected five-phase 5190 layout, using plain-language copy and no expanded Details panels.
- `src/pages/AssociateProgram.tsx` and `.css`: applies the selected 5192 Field Notes treatment to Why Partner With Us. The file also retains the existing What We Build changes in this workspace.

The patch has already been applied to the local workspace and the production build passed. It has **not** been deployed.
