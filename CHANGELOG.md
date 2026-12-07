# Changelog

## 0.5.0 (2026-12-07)

- `useLoadProgress()` is exported: the current track's download progress, 0–100.
- The waveform slider is `aria-disabled` until the track's length is known, since there's nothing to seek in yet. It stays focusable.
- A title that isn't plain text (a link, or text with markup) now names the player's region, through `aria-labelledby` on the rendered title.
- Forced colors mode (Windows High Contrast): the waveform draws in system colours, buttons get borders, and the current track is marked by a filled button and an underlined title, not by colour alone.
- `wavesurfer.js` peer range is now `^8.0.3`, the version the seek handling is written against.
- `package.json` lists `engines`, `repository`, `homepage` and `bugs`.

## 0.4.1 (2026-10-24)

- Sends a seek again when WebKit lands it back at the end.

## 0.4.0 (2026-10-24)

- `animate: "playing"` for backgrounds that move only during playback.

## 0.3.0 (2026-10-24)

- `maxHeight` prop, which scrolls the track list.

## 0.2.1 (2026-10-20)

- Keeps a seek to the end held when another seek follows at once.

## 0.2.0 (2026-10-20)

- `preload` and `streaming` props, and End stops at the end of the track instead of moving on.
- Peaks generator: the `surfbort peaks` command and `surfbort/peaks`.

## 0.1.0 (2026-10-20)

- First release.
