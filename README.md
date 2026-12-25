# Intuitively Guide

The private GitHub repository holds the canonical Intuitively production guides, episode notes, scripts and editable timeline sources. Start with [AGENTS.md](AGENTS.md) or [Studio Home](Intuitively/Studio%20Home.md). Follow [YouTube Delivery](Intuitively/Studio/YouTube%20Delivery.md) when an episode is ready to schedule.

## Cloud studio

Open the [repository's Codespaces launcher](https://codespaces.new/spjyotiranjan/Intuitively-Guide). The workspace installs pinned Remotion dependencies, Chrome Headless Shell, FFmpeg and Inkscape. After setup, run `npm run studio` and open **Remotion Studio** from the **Ports** panel. Keep port 3000 private. The workspace includes a Short and a long-form preview so you can confirm both frame sizes.

Keep each episode's Markdown in [Intuitively/Episodes](Intuitively/Episodes) and its editable Remotion source in `remotion/episodes/<INTU-ID>/`. Commit the note, source, project-relative asset references and dependency changes to GitHub. Store large source clips, working media and rendered deliveries in authorized private storage and record their locations in the episode note. Use `media/` for working copies and `out/` for final render files. Codespace storage is working storage. Push work and transfer media that needs to persist before deleting the workspace.

Use the workspace Remotion project for editorial, captions, mixing and final renders. For delivery, render the approved composition into `out/<INTU-ID>/` and transfer through vidIQ's supported import. Keep credentials in the connected apps or Codespaces secrets. Older notes can reference Windows paths and Resolve files. Import only the materials needed for the episode into accessible cloud storage and record their new locations in its note.
