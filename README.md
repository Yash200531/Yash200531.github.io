# Yash — Portfolio

Animated personal portfolio: full-screen background video loop (`assets/bg.mp4`, generated locally, ~240 KB), canvas particle network, scroll reveals, typing roles, animated counters, 3D-tilt cards and a skills marquee. Pure static HTML/CSS/JS — no frameworks, no build step, no paid services.

## Run locally
```
cd portfolio
python3 -m http.server 8000
# open http://localhost:8000
```

## Publish free on GitHub Pages (user site)
1. Create a public repo named exactly `Yash200531.github.io` (GitHub username + `.github.io`).
2. Push this folder's contents to its default branch.
3. Site goes live at https://yash200531.github.io within a minute or two.

A custom domain can be attached later via a `CNAME` file — no code changes needed.

## Notes
- Respects `prefers-reduced-motion` (video/canvas/animations off) and `Save-Data`.
- Background video: 10s seamless-style loop, dark orange/teal field with drifting dots; `bg-poster.jpg` is the fallback frame.
- Content: intCP (flagship), AgenticHoney-Pot, CyberSentryAI, open-source work, ManimGL freelance with Blue3Brown, hackathon wins and certifications.
