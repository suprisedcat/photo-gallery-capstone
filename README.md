# Project 02 — My Photo Gallery

> **🛠️ Stack for this lesson** — Expo SDK 54 / React Native 0.79 + React Navigation + AsyncStorage + `expo-image-picker` · runs in Expo Go on a real phone.
> 📥 Template: [/learn/m1/template/project-02-photo-gallery](/learn/m1/template/project-02-photo-gallery)

The Project 01 journal grows up: real camera capture, real navigation (bottom tabs + stacks), and real persistence so photos and albums survive an app reload. The screens, the navigation graph, the `PhotoStorage` wrapper, and the `PhotoCard` are wired up. You'll fill in the camera flow, the storage hooks, the album CRUD, and the navigation hand-off between Camera → Gallery.

**Time:** ~5 hours · **Combines:** Activities 04 (camera), 05 (navigation), 06 (storage)

---

## What You'll Build

| # | TODO | File |
|---|------|------|
| 1 | `PhotoStorage.savePhotos` and `PhotoStorage.saveAlbums` — JSON-encode and write under fixed keys | `utils/PhotoStorage.js` |
| 2 | Camera flow — request permission, launch camera, launch library, then navigate back to Gallery with the new URI as a route param | `screens/CameraScreen.js` |
| 3 | Gallery — load saved photos on mount; on receiving a `route.params.newPhoto`, append it and persist; long-press shows a delete confirmation | `screens/GalleryScreen.js` |
| 4 | Albums — load on mount, create with name validation + `Date.now()` id, delete with confirmation, persist on every change | `screens/AlbumsScreen.js` |

Camera capture only works on a real device. Library selection works on a simulator too, so you can iterate fast there.

## Run It

```bash
npm install --legacy-peer-deps
npx expo start
```

Scan the QR code with **Expo Go** on a phone that's on the same Wi-Fi as your computer.

## Verify

Your project is done when, on a real device:

- [ ] The bottom tab bar shows Gallery / Camera / Albums.
- [ ] Tapping Camera and granting permission opens the camera; capturing a photo returns to Gallery with the new image at the front of the grid.
- [ ] Tapping "Choose from Library" inserts the chosen image into Gallery the same way.
- [ ] Killing the app (app-switcher) and reopening it preserves the photos in Gallery.
- [ ] On the Albums tab, creating a new album with a non-empty name appends a row that persists across reload.
- [ ] Deleting a photo or an album shows a confirm dialog and persists the deletion.
- [ ] Tapping a photo in Gallery pushes the Detail screen showing the full image.

## Stretch

Pick one and write what you tried in your reflection:
- Add an "Album cover" picker — when creating an album, prompt the user to pick a photo, store its URI as `coverPhoto`, and render it on the album row.
- Add `expo-sharing` so a photo's Detail screen has a Share button.
- Add a search input above the Gallery grid that filters by date or caption.

## 🪞 Reflect on Your Work

Answer in 2-3 sentences each, in this README under your TODO commits. Your tutor reads these as part of grading.

1. **What did you learn that you didn't know before?** Name the most surprising thing — a bug you hit, a syntax quirk, a way the simulator and real device differ.
2. **How did you collaborate with AI?** If you used Claude / ChatGPT / Cursor / Copilot, what part of the work did *you* contribute — the prompt, the verification, the design decision, the bug-fix? If you didn't use AI, what was the hardest thing to figure out alone?
3. **How do you know your code works?** Describe one specific thing you did to confirm — a test you ran, a screenshot you took, a behavior you watched on the device.

> AI is a great collaborator. Owning your thinking, verifying the output, and explaining your design choices is what *learning* looks like in this course.

## Submit

When the Verify checklist is green, head to **[/learn/m1/certification](/learn/m1/certification)** and submit your project link. Include a short clip showing: capture → photo lands in Gallery → kill app → reopen → photo still there.

<!-- claude-template-fix: readme-v3 -->
