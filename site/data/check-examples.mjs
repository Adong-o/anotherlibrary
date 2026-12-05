// Two small designs for the "Try an example" buttons on the Check page. tests/similar.test.mjs keeps them honest:
// the first has to be recognised as a design we have, the second has to count as new.
export const EXAMPLES = [
  {
    id: 'hero',
    label: 'A hero like one we have',
    name: 'Calm week hero',
    html: `<section class="top">
  <div class="glow" aria-hidden="true"></div>
  <div class="inner">
    <a class="pill" href="/changelog"><span class="dot"></span>New: scheduled reports<svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg></a>
    <h1>Plan the week in one calm view</h1>
    <p class="sub">Tasks, calendar and notes in one place, so nothing slips between your tools.</p>
    <div class="cta">
      <a class="go" href="/signup">Start free<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg></a>
      <a class="alt" href="/demo"><svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="m10 8 6 4-6 4z"/></svg>Watch the demo</a>
    </div>
    <p class="fine">No credit card required. Cancel anytime.</p>
    <div class="shot">
      <div class="frame" role="img" aria-label="The product">
        <div class="chrome"><span></span><span></span><span></span><em>app.example.com/week</em></div>
        <div class="screen">
          <div class="side">
            <div class="logo"><span></span>Brand</div>
            <div class="item"><svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true"><rect width="7" height="9" x="3" y="3"/><rect width="7" height="5" x="14" y="3"/></svg>Week</div>
            <div class="item"><svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 3v16h18"/></svg>Tasks</div>
            <div class="item"><svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="7" r="4"/></svg>People</div>
            <div class="item"><svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4h16v16H4z"/></svg>Inbox</div>
            <div class="item"><svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="3"/></svg>Settings</div>
          </div>
          <div class="main">
            <div class="title">This week<span class="tag">Mon to Sun</span></div>
            <div class="stats">
              <div class="stat"><span>Done</span><b>24</b><i>+6</i></div>
              <div class="stat"><span>Focus</span><b>18h</b><i>+2h</i></div>
              <div class="stat"><span>Late</span><b>2</b><i>-3</i></div>
            </div>
            <svg width="600" height="90" viewBox="0 0 600 90" aria-hidden="true"><path d="M0 70 L100 50 L200 60 L300 30 L400 40 L500 20 L600 25"/></svg>
            <div class="person"><span class="face">AY</span><div><b>Amina Yusuf</b><small>Head of Product</small></div><span class="tag">Active</span></div>
            <div class="person"><span class="face">DM</span><div><b>Daniel Mwangi</b><small>Engineering Lead</small></div><span class="tag">Invited</span></div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>`,
    css: `.top { position: relative; overflow: clip; padding: clamp(3rem, 8vw, 6rem) 1rem 0; text-align: center; }
.glow { position: absolute; inset: 0; background: radial-gradient(60% 50% at 50% 0, #fde4d8, transparent); }
.inner { position: relative; display: grid; justify-items: center; gap: 1.25rem; max-width: 62rem; margin: auto; }
.pill { display: inline-flex; gap: .5rem; align-items: center; padding: .3rem .8rem; border-radius: 99px; background: #fff; border: 1px solid #eadfd6; font-size: .85rem; }
.dot { width: .5rem; height: .5rem; border-radius: 50%; background: #d63a0a; }
h1 { max-width: 18ch; margin: 0; font-size: clamp(2.2rem, 6vw, 4rem); line-height: 1.05; }
.sub { max-width: 40rem; margin: 0; color: #5b5147; }
.cta { display: flex; flex-wrap: wrap; justify-content: center; gap: .75rem; }
.go, .alt { display: inline-flex; gap: .5rem; align-items: center; padding: .8rem 1.3rem; border-radius: 10px; font-weight: 600; }
.go { background: #16120e; color: #fff; }
.alt { border: 1px solid #cfc5b8; }
.fine { margin: 0; font-size: .85rem; color: #766d5e; }
.shot { width: min(100%, 62rem); max-height: clamp(15rem, 40vw, 27rem); overflow: hidden; margin-top: 2rem; -webkit-mask-image: linear-gradient(#000 60%, transparent); mask-image: linear-gradient(#000 60%, transparent); }
.frame { border: 1px solid #ddd2c4; border-bottom: 0; border-radius: 14px 14px 0 0; background: #fff; text-align: left; }
.chrome { display: flex; gap: .4rem; align-items: center; padding: .7rem 1rem; border-bottom: 1px solid #eee; }
.chrome span { width: .6rem; height: .6rem; border-radius: 50%; background: #ddd; }
.chrome em { margin-left: auto; font: 500 .75rem monospace; color: #999; }
.screen { display: grid; grid-template-columns: 11rem 1fr; min-height: 20rem; }
.side { display: grid; gap: .5rem; align-content: start; padding: 1rem; border-right: 1px solid #eee; }
.item { display: flex; gap: .5rem; align-items: center; font-size: .85rem; }
.main { display: grid; gap: 1rem; padding: 1rem; }
.stats { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem; }
.stat { display: grid; padding: .75rem; border-radius: 10px; background: #f3efe8; }
.person { display: flex; gap: .75rem; align-items: center; }
.person small { display: block; color: #8a8174; }
.face { display: grid; place-items: center; width: 2rem; height: 2rem; border-radius: 50%; background: #f3efe8; font-size: .7rem; font-weight: 600; }
.main svg { width: 100%; height: auto; }
.main svg path { fill: none; stroke: #d63a0a; stroke-width: 3; }
a { color: inherit; text-decoration: none; }`,
  },
  {
    id: 'changelog',
    label: 'Something different',
    name: 'Changelog with sticky rail',
    html: `<section class="log">
  <aside class="rail">
    <h2>Changelog</h2>
    <nav aria-label="Versions"><a href="/log/3">3.0</a><a href="/log/2">2.4</a><a href="/log/1">2.3</a></nav>
    <a class="rss" href="/rss.xml">Subscribe by RSS</a>
  </aside>
  <ol class="entries">
    <li class="entry"><time datetime="2026-11-12">12 Nov</time><h3>Faster search</h3><p>Results now arrive as you type.</p><ul><li>Fuzzy matching</li><li>Keyboard shortcuts</li></ul></li>
    <li class="entry"><time datetime="2026-11-02">2 Nov</time><h3>Teams</h3><p>Invite people and share projects.</p><ul><li>Roles</li><li>Audit log</li></ul></li>
    <li class="entry"><time datetime="2026-10-20">20 Oct</time><h3>Exports</h3><p>Download everything as CSV or JSON.</p><ul><li>CSV</li><li>JSON</li></ul></li>
  </ol>
</section>`,
    css: `.log { display: grid; grid-template-columns: 1fr; gap: 2rem; padding: 3rem 1rem; max-width: 60rem; margin: auto; }
@media (min-width: 48em) { .log { grid-template-columns: 12rem 1fr; } .rail { position: sticky; top: 2rem; align-self: start; } }
.rail { display: grid; gap: .75rem; }
.rail nav { display: grid; gap: .25rem; }
.entries { list-style: none; margin: 0; padding: 0; border-left: 2px solid #ddd2c4; }
.entry { position: relative; padding: 0 0 2rem 1.5rem; }
.entry::before { content: ""; position: absolute; left: -7px; top: .4rem; width: 12px; height: 12px; border-radius: 50%; background: #d63a0a; }
.entry time { font: 500 .8rem monospace; color: #766d5e; }`,
  },
];
