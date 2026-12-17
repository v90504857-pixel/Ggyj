# The Bell: render on GitHub

1. Create a new GitHub repository and upload everything in this folder (keep the `.github` folder).
2. Open the repo -> **Actions** -> "Render "The Bell" video" -> **Run workflow**.
3. When it finishes (about 20-40 min), download `the_bell_mp4` from the run page. Inside is `the_bell.mp4` (1080x1920, 30 fps, voice untouched + sound effects).

What it does: installs the project, runs the logic/framing/stability gates, renders all 1592 frames, mixes the SFX under your untouched ElevenLabs voice, and muxes the MP4.
Locally: `npm install`, then `VIDEO=03_bell npm run studio` to preview.

Files you may edit: `src/videos/03_bell/` (`stage.ts` poses, `takes.ts` camera, `sfx.ts` sound cues, `set.tsx` props). Voice: `public/bell/voice.wav` (decoded from your MP3, `voice.mp3` is the original).
Audio note: the voice had no pauses longer than 0.15 s, so nothing was trimmed; it is exactly 53.05 s.
Shots: 19 beats of about 1.5-3.8 s (average ~2.8 s), cut on the spoken words. v2: seven custom sets (underground coffin + rope, attic, snowy village, porch, parlour, garden, dawn grave) and the buried husband, like the reference.
