# Builder rules (every builder follows these)

Project: anotherlibrary, an open source (MIT) component library and website generator, in /home/claude/anotherlibrary (Node >= 20, no git). Several builders work in
parallel on different files. Read docs/ARCHITECTURE.md fully first, then your brief.

1. **Own only your files.** Never edit anything else (especially site/css/ui.css, tokens.css, index.css, base.css, site/config.mjs, src/layouts/families.mjs, registry.mjs,
   package.json outside your brief). Need a change elsewhere? One line in your final report. If a build fails in a file you do not own, someone is mid-edit: wait a minute,
   retry, never edit it.
2. **Budget is tight (a usage limit can stop everyone at any moment).** Plan before you write, then write each file in ONE call. At most ~35 tool calls in total, at most
   2 full builds, at most 6 screenshots. Do not re-read big files or recap. Save to disk early: unsaved work is lost.
3. **Build and look.** Never build into assets/: `node tools/build.mjs --out .tmp/<you>`, then `node tools/smoke.mjs --root .tmp/<you> [--http] --routes <routes> --widths 390,1280 --shots <dir>`.
   Scratch files go in /tmp/claude-0/-home-claude/b8ad27a3-9ca1-5534-95d0-a1688e563b39/scratchpad/<you>/. Open screenshots with the Read tool and judge them honestly:
   minimal, calm spacing, responsive, distinctive, never generic AI slop (no gradient blobs, glow, sparkle, emoji). Fix what is weak, then stop.
4. **House rules.** The website has ONE light theme (dark exists only inside component previews and the code panel). No emoji. No real brands, people, logos or testimonials
   (invent neutral names). The only public links are the four in site/config.mjs; never write a personal email address, token or private data anywhere. No class or id token
   (split on - and _) may equal ad, ads, promo, popup, cookie, consent or sponsor. Icons: Lucide names as string literals, then `node tools/icons.mjs` (idempotent).
   Everything works from file:// and http with no runtime network.
5. **Final reply: at most 100 words**: files written, what works, what is missing or risky.
