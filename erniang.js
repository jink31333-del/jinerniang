// 锦二娘：人物动作、气泡、史书。不依赖酒馆，换个网页也能用。
const ANIM = { idle: [0, 2], blink: [2, 1], walk: [3, 8], walkl: [11, 8], look: [19, 4], flap: [23, 4], cover: [27, 3], wave: [30, 2], hug: [32, 3], sit: [35, 3], sleep: [38, 2], read: [40, 6], cake: [46, 12], lift: [58, 2], write: [60, 10] };
const MANIM = {idle: [0, 2], blink: [2, 1], walk: [3, 8], walkl: [11, 8], look: [19, 4], wave: [23, 2], cover: [25, 3], lift: [28, 2], sit: [30, 3], bear: [33, 4], doll: [37, 6], ham: [43, 4], phone: [47, 4], book: [51, 5]}, MROW = 7;
const FW = 96, OW = 128, FH = 176, COL = 8, ROW = 9, EMO = ['?', '!', 'h', 'z', 'n'];
const DEF = { modern: true, lounge: 'sofa', show: true, wait: true, idle: true, walk: true, size: 0, night: null, read: {}, at: null };

const CSS = `
:host{all:initial;--paper:#fbfcfa;--ink:#1d2430;--soft:#5b6675;--line:#d9dfdf;--wash:#eef3f0;--cover:#1f3a5f;--oncover:#f3f7fb;--red:#b03343;--jade:#2f6f69}
:host([data-night]){--paper:#141c28;--ink:#e6eaf0;--soft:#9daaba;--line:#2c3848;--wash:#1b2635;--cover:#0d1a2c;--oncover:#e6eef8;--red:#f08a90;--jade:#7ab8aa}
*{box-sizing:border-box;min-width:0}[hidden]{display:none!important}
button,input{font:inherit;color:inherit}button{cursor:pointer}
:focus-visible{outline:2px solid var(--jade);outline-offset:2px}
.p{position:fixed;left:0;top:0;z-index:8990;pointer-events:none;will-change:transform}
.s,.doll i{image-rendering:pixelated;background-repeat:no-repeat}.s{position:absolute;inset:0}
.sh{position:absolute;left:18%;right:18%;bottom:-1.5%;height:5%;border-radius:50%;background:radial-gradient(closest-side,rgba(20,24,18,.32),transparent)}
.up .sh{opacity:.3;transform:translateY(70%) scale(.7)}
.h{position:absolute;left:26%;right:26%;bottom:0;border:0;background:none;pointer-events:auto;touch-action:none;cursor:grab;padding:0}
.e{position:absolute;image-rendering:pixelated;background-repeat:no-repeat;animation:pop .3s}
@keyframes pop{from{transform:translateY(6px);opacity:0}}
.b{position:fixed;z-index:8991;max-width:min(290px,calc(100vw - 16px));padding:11px 14px;border:1.5px solid #4d6b5c;border-radius:12px;background:#fbfdf9;color:#26352d;font:15px/1.6 "PingFang SC","Microsoft YaHei",system-ui,sans-serif;text-align:left;box-shadow:0 4px 14px rgba(20,30,25,.16)}
.b::after{content:"";position:absolute;left:var(--t);bottom:-7px;width:11px;height:11px;background:inherit;border:solid #4d6b5c;border-width:0 1.5px 1.5px 0;transform:rotate(45deg)}
.b.nt::after{display:none}.b small{display:block;margin-top:3px;font-size:13px;color:#2f6f69}.b .k{display:inline-block;margin:7px 6px 0 0;padding:2px 10px;border:1.5px solid #4d6b5c;border-radius:10px;font-size:13px;color:#2f6f69;cursor:pointer}.b .k[aria-pressed=true]{background:#2f6f69;color:#fbfdf9}
.back{position:fixed;inset:0;z-index:99990;background:rgba(10,16,26,.5);display:grid;place-items:center;font:16px/1.75 "PingFang SC","Microsoft YaHei",system-ui,sans-serif;color:var(--ink)}
.win{width:min(1000px,96vw);height:min(700px,94vh);height:min(700px,94dvh);display:grid;grid-template:auto minmax(0,1fr)/88px minmax(0,1fr);background:var(--paper);border-radius:6px;overflow:hidden;box-shadow:0 18px 60px rgba(0,0,0,.4)}
.top{grid-column:1/-1;display:flex;align-items:center;gap:8px;padding:8px 10px 8px 18px;background:var(--cover);color:var(--oncover)}
.top b{font:600 20px/1.2 "Songti SC","Noto Serif SC","STSong",serif;margin-right:auto;white-space:nowrap}
.top input{width:min(230px,44vw);height:40px;padding:0 12px;border:1px solid rgba(255,255,255,.35);border-radius:4px;background:rgba(255,255,255,.12);color:inherit;font-size:16px}
.top input::placeholder{color:inherit;opacity:.72}
.top button{flex:none;width:44px;height:44px;border:0;background:none;font-size:14px;border-radius:4px}.top button:hover{background:rgba(255,255,255,.14)}
.dyn{overflow:auto;background:var(--wash);border-right:1px solid var(--line);display:flex;flex-direction:column}
.dyn button{flex:none;min-height:46px;border:0;background:none;font:600 16px/1.2 "Songti SC","Noto Serif SC","STSong",serif;padding:6px 8px}
.dyn button.no{color:var(--soft);font-weight:400;opacity:.75}.dyn button[aria-current=true]{background:var(--red);color:var(--paper)}
.pg{overflow:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch}
.in{padding:0 30px 40px;max-width:820px}.in:has(.vwrap){max-width:none}
.hero{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:end;gap:18px;padding-top:16px;border-bottom:2px solid var(--ink)}
.hero h2{margin:0;font:600 84px/1 "Songti SC","Noto Serif SC","STSong",serif;color:var(--red)}
.hero h2.lg4{font-size:clamp(44px,13vw,84px);white-space:nowrap}
.hero p{margin:10px 0 14px;color:var(--soft);font-size:14px}.hero .yr{font-size:18px;color:var(--ink);margin:8px 0 0;font-variant-numeric:tabular-nums}
.doll{border:0;background:none;padding:0;display:block;line-height:0}.doll i{display:block}
.cap{text-align:center}.cap .doll{margin:auto}.cap span{display:block;font-size:13px;color:var(--soft);padding:4px 0}
.suits{display:grid;gap:14px;margin-top:10px}.suits>div{display:grid;grid-template-columns:auto minmax(0,1fr);gap:16px;align-items:center;border-bottom:1px solid var(--line);padding-bottom:10px}.suits p{margin:0;font-size:15px}
.pg{position:relative}.tabs{display:flex;gap:2px;margin:10px 0 4px;overflow-x:auto;scrollbar-width:none}.tabs button{flex:none}
.par{padding-top:14px}.yc{display:flex;justify-content:space-between;align-items:center;gap:10px}.yc button{min-height:44px;padding:0 14px;border:1px solid var(--line);border-radius:3px;background:none}.yy{font:600 34px/1.2 "Songti SC","Noto Serif SC","STSong",serif;color:var(--red)}.par input{width:100%;height:44px;margin:4px 0;accent-color:var(--red)}.pf{display:flex;gap:8px;margin:10px 0 4px}.pin{flex:1;min-width:0;height:44px;padding:0 12px;border:1px solid var(--line);border-radius:3px;font-size:16px;background:none;color:inherit}.pf button{min-height:44px;padding:0 16px;border:1px solid var(--red);border-radius:3px;background:none;color:var(--red)}
.pl{margin:10px 0 4px;font-size:13px;color:var(--soft)}
.pc{display:flex;gap:8px;overflow-x:auto;padding:2px 0 8px;scroll-snap-type:x proximity}.pc button{flex:none;display:flex;flex-direction:column;align-items:flex-start;max-width:170px;min-height:52px;padding:6px 10px;border:1px solid var(--line);border-radius:3px;background:none;text-align:left;scroll-snap-align:start}.pc button b{color:var(--red);font-weight:600;font-size:14px}.pc button span{font-size:14px;line-height:1.35;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:150px}.pc button[aria-pressed=true]{border-color:var(--red);background:var(--wash)}
.pe,.pt{margin-top:14px;border-top:2px solid var(--red);padding-top:8px}.pe h4,.pt h4{margin:0 0 4px;font:600 18px/1.4 "Songti SC","Noto Serif SC","STSong",serif}
.pe .lk{display:block;width:100%;min-height:44px;text-align:left;border:0;border-bottom:1px solid var(--line);background:none;padding:8px 0;color:var(--jade)}.pe .q0{color:var(--soft);font-size:14px}
.pr{display:grid;grid-template-columns:3.2em minmax(0,1fr);gap:2px 10px;padding:8px 0;border-bottom:1px solid var(--line)}.pr b{font:600 17px/1.5 "Songti SC","Noto Serif SC","STSong",serif}.pr small{grid-column:2;color:var(--soft);font-size:14px}.pr.hot b{color:var(--red)}
.po{margin:10px 0 0;color:var(--soft);font-size:14px}
.zr{margin-top:10px}.zr summary{min-height:40px;line-height:40px;color:var(--red);cursor:pointer}.zr p{display:flex;justify-content:space-between;gap:10px;margin:0;padding:4px 0;border-bottom:1px dashed var(--line);font-size:15px}.zr p small{color:var(--soft);white-space:nowrap}
.zj{border-bottom:1px dashed var(--line)}.zj summary{display:flex;justify-content:space-between;gap:10px;min-height:38px;align-items:center;cursor:pointer;font-size:15px;color:var(--jade)}.zj summary small{color:var(--soft);white-space:nowrap}.zj p{margin:2px 0 10px;font-size:15px;border:0;display:block;padding:0}
.zl{margin-top:8px}.zl>small{color:var(--soft)}.zl .lk{display:block;width:100%;min-height:40px;text-align:left;border:0;border-bottom:1px solid var(--line);background:none;padding:6px 0;color:var(--jade)}
.st{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:0 24px;margin-top:14px}.st section{border-top:2px solid var(--red);padding:10px 0 18px}.st section.off{border-color:var(--line);color:var(--soft)}.st h4{margin:0 0 4px;font:600 21px/1.35 "Songti SC","Noto Serif SC","STSong",serif}.st p{margin:0}.st .nh{color:var(--soft);font-size:15px;margin-bottom:6px}.st .q0{color:var(--soft);font-size:14px}.st .lk{display:block;width:100%;min-height:44px;text-align:left;border:0;border-bottom:1px solid var(--line);background:none;padding:8px 0;color:var(--jade)}.jump{display:flex;flex-wrap:wrap;gap:8px;padding:12px 0 14px;border-bottom:1px solid var(--line)}.jump button{min-height:40px;padding:0 12px;border:1px solid var(--line);border-radius:3px;background:none;font-size:15px}.it{padding:16px 0;border-bottom:1px solid var(--line)}.it.hl{background:var(--wash);box-shadow:0 0 0 10px var(--wash)}.it h4{margin:0 0 6px;font:600 19px/1.35 "Songti SC","Noto Serif SC","STSong",serif}.it h4 small{margin-left:10px;font:14px system-ui,"PingFang SC",sans-serif;color:var(--red)}.it p{margin:0}.it p+p:not(.qt):not(.dn){margin-top:10px}.tx p{margin:0 0 12px;max-width:40em}.tx h3{color:var(--red);margin:20px 0 6px}.it .qt{margin-top:8px;font:16px/1.7 "Songti SC","Noto Serif SC","STSong",serif;color:var(--jade)}.it .qt small{display:block;font:13px/1.5 system-ui,"PingFang SC",sans-serif;color:var(--soft)}.it .dn{margin-top:8px;font-size:14px;color:var(--soft)}.it .dn b{color:var(--red)}
.tabs button{min-height:44px;padding:0 16px;border:0;border-bottom:3px solid transparent;background:none}
.tabs button[aria-pressed=true]{border-color:var(--red);font-weight:600}.tabs span{margin-left:auto;align-self:center;font-size:14px;color:var(--soft)}
h3{margin:24px 0 4px;font:600 19px/1.4 "Songti SC","Noto Serif SC","STSong",serif}
.row{display:grid;grid-template-columns:86px minmax(0,1fr) auto;gap:12px;width:100%;min-height:46px;align-items:center;padding:6px 4px;border:0;border-bottom:1px solid var(--line);background:none;text-align:left}
.row:hover{background:var(--wash)}.row .y{color:var(--red);font-variant-numeric:tabular-nums}.row em{font-style:normal;font-size:13px;color:var(--soft)}
.row small{display:block;font-size:14px;color:var(--soft);line-height:1.5}
mark{background:none;color:var(--red);font-weight:600}
ruby{ruby-position:over}.zy{white-space:nowrap}.zc{position:relative;display:inline-block}.zc i{position:absolute;left:50%;bottom:100%;transform:translateX(-50%);margin-bottom:-.15em;font-size:.58em;font-style:normal;line-height:1;color:var(--soft);font-weight:400;letter-spacing:0;white-space:nowrap;font-family:system-ui,sans-serif;text-decoration:none;pointer-events:none}.win{position:relative}.pn{all:unset;cursor:pointer;color:var(--jade);text-decoration:underline dotted;text-decoration-color:var(--jade);text-decoration-thickness:1.5px;text-underline-offset:4px}.pn:hover{color:var(--jade)}.pn:focus-visible{outline:2px solid var(--jade)}
.pop{position:absolute;z-index:9;background:var(--paper);color:var(--ink);border:1px solid var(--line);border-top:3px solid var(--jade);border-radius:4px;box-shadow:0 8px 24px rgba(0,0,0,.18);padding:12px 14px 8px;font-size:15px;line-height:1.65}
.pop h5{margin:0 0 4px;font:600 18px/1.35 "Songti SC","Noto Serif SC","STSong",serif}.pop h5 small{margin-left:8px;font:13px system-ui,"PingFang SC",sans-serif;color:var(--red)}.pop p{margin:0}
.pb{display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin-top:8px}.pb span{flex:1;font-size:13px;color:var(--soft)}.pb button{min-height:40px;padding:0 12px;border:1px solid var(--line);border-radius:3px;background:none;color:var(--jade)}.pb .px{color:var(--soft)}
.kings{display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:0 28px;margin-top:12px}.kings button{display:grid;grid-template-columns:5.5em 6em 1fr auto;gap:6px;align-items:center;width:100%;min-height:46px;padding:8px 0;border:0;border-bottom:1px solid var(--line);background:none;text-align:left;font-size:15px}.kings button:hover{background:var(--wash)}.kings b{font-weight:600}.kings span:nth-child(3){color:var(--soft);font-size:14px}.kings i{font-style:normal;color:var(--red)}
.rz{position:absolute;right:0;bottom:0;z-index:40;width:22px;height:22px;cursor:nwse-resize;touch-action:none;background:linear-gradient(135deg,transparent 50%,var(--line) 50%,var(--line) 58%,transparent 58%,transparent 70%,var(--line) 70%,var(--line) 78%,transparent 78%)}.top{cursor:move;touch-action:none;user-select:none}.top input,.top button{cursor:auto}.win.fw{max-width:none;max-height:none;border-radius:6px}.vtop{display:flex;flex-wrap:wrap;align-items:center;gap:6px 12px}.vtop .note{flex:1 1 260px;margin:0}.vtt{display:none}.vfs{min-height:36px;padding:0 14px;border:1px solid var(--jade);border-radius:4px;background:var(--paper);color:var(--jade);font:600 14px system-ui,sans-serif;cursor:pointer;white-space:nowrap}.vfull{position:fixed;inset:0;z-index:30;display:flex;flex-direction:column;padding:8px 10px 10px;background:var(--paper)}.vfull .vtop .note{display:none}.vfull .vtt{display:block;flex:1;font:600 18px/1.3 "Songti SC","Noto Serif SC","STSong",serif;color:var(--ink)}.vfull .vbox{flex:1;max-height:none;margin-top:8px}.vhd{position:sticky;top:0;z-index:6;margin:10px 0 0;overflow-x:auto;overflow-y:hidden;border:1px solid var(--line);border-bottom:0;background:var(--paper);scrollbar-width:thin}.vbox{overflow-x:auto;overflow-y:hidden;border:1px solid var(--line);border-top:0;scrollbar-width:none}.vbox::-webkit-scrollbar{display:none}.vg{display:grid;column-gap:0;min-width:min-content;position:relative}.vh{position:relative;z-index:4;display:flex;flex-direction:column;align-items:flex-start;gap:0;min-height:0;margin:0;padding:8px 6px 8px 12px;border:0;border-bottom:3px solid var(--c);background:var(--paper);text-align:left;font:inherit;cursor:pointer}.vh b{font:600 16px/1.3 "Songti SC","Noto Serif SC","STSong",serif;color:var(--c)}.vh i{font-style:normal;font-size:12px;color:var(--soft)}.vh.on{background:var(--wash)}.v0{position:sticky;left:0;z-index:5;background:var(--paper);border-bottom:3px solid var(--line)}.vy{position:sticky;left:0;z-index:2;padding:2px 4px 0 0;background:var(--paper);font-size:11px;line-height:1.2;color:var(--soft);text-align:right;font-variant-numeric:tabular-nums;border-top:1px dotted var(--line)}.vl{position:relative;pointer-events:none}.vl:before{content:'';position:absolute;left:13px;top:0;bottom:0;width:2px;background:var(--c);opacity:.55}.vb{position:relative;z-index:1;display:flex;flex-direction:column;align-items:flex-start;justify-content:flex-start;min-height:0;margin:0 4px 0 6px;padding:4px 6px 4px 20px;overflow:hidden;border:0;border-top:1px solid var(--line);border-radius:0;background:none;text-align:left;font:inherit;cursor:pointer}.vb:before{content:'';position:absolute;left:3px;top:8px;width:10px;height:10px;border-radius:50%;background:var(--c);box-shadow:0 0 0 2px var(--paper)}.vb.ct:before{display:none}.vb b{font-size:14px;line-height:1.35;color:var(--ink)}.vb em{font-style:normal;font-size:12px;line-height:1.3;color:var(--c);white-space:nowrap;max-width:100%;overflow:hidden;text-overflow:ellipsis}.vp .pn2{font:400 14px/1.4 system-ui,sans-serif;color:var(--soft)}.vb small{font-size:11px;white-space:nowrap;color:var(--soft);font-variant-numeric:tabular-nums}.vb b{max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.vb:hover{background:var(--wash)}.vb.on{background:var(--wash);box-shadow:inset 3px 0 0 var(--c)}.vb.on b{color:var(--c)}.vp{position:sticky;left:0;z-index:3;width:min(100%,640px);max-width:calc(100vw - 40px);box-sizing:border-box;margin:6px 0;padding:10px 14px 12px;border:1px solid var(--line);border-left:4px solid var(--c);border-radius:4px;background:var(--paper);box-shadow:0 4px 14px rgba(0,0,0,.08)}.vp.in{max-height:0;overflow:hidden;transition:max-height .4s ease}.vp h4{display:flex;flex-wrap:wrap;align-items:center;gap:4px;margin:0 0 8px;font:600 17px/1.4 "Songti SC","Noto Serif SC","STSong",serif}.vp h4 .y{font:400 13px/1.4 system-ui,sans-serif;color:var(--c)}.vp h5{margin:12px 0 2px;color:var(--c);font-size:14px}.vp p{margin:0 0 8px}.vp .vn{color:var(--soft);font-size:14px}.vx{margin-left:auto;min-height:32px;padding:0 10px;border:1px solid var(--line);border-radius:3px;background:none;font:13px system-ui,sans-serif;color:var(--jade);cursor:pointer}.vp .nd:before{display:none}.gantt{overflow-x:auto;margin:10px 0 0;border:1px solid var(--line);background:var(--paper)}.gi{position:relative}.ga,.gr{display:flex;border-bottom:1px solid var(--line)}.gl{position:sticky;left:0;z-index:2;flex:none;width:72px;padding:6px;background:var(--wash);border-right:1px solid var(--line);font:600 14px/1.3 "Songti SC","Noto Serif SC","STSong",serif;color:var(--ink)}.ga .gl{background:var(--wash)}.gt{position:relative;flex:none;height:50px}.ga .gt{height:26px;overflow:hidden}.ga .gt span{position:absolute;top:5px;font-size:12px;color:var(--red);white-space:nowrap;font-variant-numeric:tabular-nums}.gb{position:absolute;top:4px;height:42px;min-height:0;padding:3px 5px;overflow:hidden;border:1px solid var(--line);border-left:3px solid var(--jade);border-radius:3px;background:var(--wash);text-align:left;font:inherit;cursor:pointer}.gb.g0{border-left-color:var(--red)}.gb:hover{background:var(--paper);border-color:var(--jade)}.gb b{display:block;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;font-size:13px;line-height:1.35;color:var(--ink)}.gb small{display:block;overflow:hidden;white-space:nowrap;font-size:11px;color:var(--soft);font-variant-numeric:tabular-nums}.lanes{overflow-x:auto;margin:10px 0 0;border:1px solid var(--line)}.lanes table{border-collapse:separate;border-spacing:0;font-size:14px;line-height:1.45}.lanes th,.lanes td{min-width:7.5em;max-width:10em;padding:8px;border-bottom:1px solid var(--line);border-right:1px solid var(--line);vertical-align:top;text-align:left;background:var(--paper)}.lanes th{position:sticky;top:0;background:var(--wash);font-weight:600;white-space:nowrap}.lanes .l0{position:sticky;left:0;z-index:1;min-width:7em;background:var(--wash);box-shadow:2px 0 0 var(--line)}.lanes th.l0{z-index:2;color:var(--red)}.lanes td.evc{min-width:9em;max-width:12em}.lanes td.evc .lk{display:block;width:100%;height:auto;min-height:0;margin:0 0 6px;padding:0;border:0;background:none;font:inherit;color:var(--jade);text-align:left;cursor:pointer}.lanes .y{display:block;color:var(--red);font-size:12px;font-variant-numeric:tabular-nums}.lanes .nm{font-weight:600}.lanes .cr{margin-bottom:8px}.lanes .cr.ct .nm,.lanes .cr.ct .y{color:var(--soft);font-weight:400}.lanes .no{color:var(--line)}.lanes td.none{background:var(--paper)}.rk{position:relative;display:grid;grid-template-columns:minmax(0,1fr) auto;gap:2px 10px;width:100%;margin:14px 0 2px;padding:8px 0 6px;border:0;border-bottom:2px solid var(--ink);background:none;text-align:left;cursor:pointer}.rk:before{content:'';position:absolute;left:-33px;top:12px;width:16px;height:16px;border-radius:50%;background:var(--ink);border:3px solid var(--paper);box-sizing:border-box}.rk .y{grid-column:1;color:var(--red);font-size:13px;font-variant-numeric:tabular-nums}.rk b{grid-column:1;font:600 18px/1.35 "Songti SC","Noto Serif SC","STSong",serif}.rk i{grid-column:2;grid-row:1/3;align-self:center;font-style:normal;font-size:13px;color:var(--jade)}.rk:hover{background:var(--wash)}.sm{position:relative;display:grid;grid-template-columns:88px minmax(0,1fr);gap:10px;padding:6px 0;border-bottom:1px solid var(--line);font-size:15px;color:var(--soft)}.sm:before{content:'';position:absolute;left:-28px;top:14px;width:5px;height:5px;border-radius:50%;background:var(--soft)}.sm .y{color:var(--soft);font-variant-numeric:tabular-nums}.sm p{margin:0}.sm.nh2 span:last-child{color:var(--ink)}.tl{position:relative;margin:16px 0 0 7px;padding-left:24px;border-left:2px solid var(--red)}.tl .end{position:relative;padding:2px 0 12px}.tl .end.last{padding:16px 0 2px}.tl .end:before{content:'';position:absolute;left:-33px;top:4px;width:16px;height:16px;border-radius:50%;background:var(--red)}.tl .end .y{display:block;color:var(--red);font-size:14px;font-variant-numeric:tabular-nums}.tl .end b{font:600 19px/1.4 "Songti SC","Noto Serif SC","STSong",serif}.tl .era{position:relative;margin:20px 0 4px;font:600 17px/1.3 "Songti SC","Noto Serif SC","STSong",serif;color:var(--red)}.tl .era:before{content:'';position:absolute;left:-30px;top:5px;width:9px;height:9px;background:var(--paper);border:2px solid var(--red);transform:rotate(45deg)}.nd{position:relative;border-bottom:1px solid var(--line)}.nd:before{content:'';position:absolute;left:-30px;top:19px;width:8px;height:8px;border-radius:50%;background:var(--paper);border:2px solid var(--red)}.nd.rd:before{background:var(--red)}.nh{display:grid;grid-template-columns:88px minmax(0,1fr) auto;gap:10px;width:100%;min-height:48px;align-items:center;padding:6px 0;border:0;background:none;text-align:left}.nh:hover{background:var(--wash)}.nh .y{color:var(--red);font-variant-numeric:tabular-nums}.nh i{font-style:normal;color:var(--soft);transition:transform .2s}.nd.open .nh i{transform:rotate(90deg)}.nd.open .nh span:nth-child(2){font-weight:600}.nb{padding:0 0 16px}.nd:not(.open)>.nb{display:none}.nb .rel{margin-top:6px}.nb h4{margin:12px 0 4px;color:var(--red);font-size:15px}.nb p{margin:0 0 8px;max-width:40em}.nb blockquote{margin:12px 0 0;font-size:16px}.nb .op{min-height:40px;margin-top:12px;padding:0 14px;border:1px solid var(--line);border-radius:3px;background:none;color:var(--jade)}.kh{border-bottom:2px solid var(--ink);padding-bottom:10px}.kh .y{color:var(--red)}.kh h2{margin:2px 0 0;font:600 28px/1.3 "Songti SC","Noto Serif SC","STSong",serif}.kh p{margin:4px 0 0;color:var(--soft)}
.ev{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:14px;align-items:end;border-bottom:2px solid var(--ink)}
.ev h2{margin:2px 0 12px;font:600 30px/1.25 "Songti SC","Noto Serif SC","STSong",serif;text-wrap:balance}.ev .y{color:var(--red);font-size:20px;font-variant-numeric:tabular-nums}
.bk{min-height:44px;border:0;background:none;padding:0;color:var(--jade)}
blockquote{margin:22px 0 0;padding:16px 18px;background:var(--cover);color:var(--oncover);border-radius:4px;font:18px/1.8 "Songti SC","Noto Serif SC","STSong",serif}blockquote footer{font:14px/1.6 system-ui,"PingFang SC","Microsoft YaHei",sans-serif;opacity:.85;margin-top:6px}
.doubt{margin:16px 0 0;padding:12px 16px;border:1px dashed var(--soft);border-radius:4px;font-size:15px}.doubt b{color:var(--red)}
.rel{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px}.rel button,.nx button,.set button{min-height:44px;padding:6px 14px;border:1px solid var(--line);border-radius:4px;background:none;text-align:left}.rel button:hover,.nx button:hover{border-color:var(--jade)}
.nx{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:26px}.nx button:last-child{text-align:right}
.set{display:grid;gap:4px;max-width:480px}.set label,.set .ln{display:flex;align-items:center;justify-content:space-between;min-height:50px;border-bottom:1px solid var(--line)}.set input{width:22px;height:22px;accent-color:var(--jade)}.set .ln div{display:flex;gap:6px}.set button[aria-pressed=true]{background:var(--jade);color:var(--paper)}
.note{color:var(--soft);font-size:14px;margin-top:22px}
@media(max-width:700px){.back{place-items:end stretch}.win{width:100%;height:94vh;height:94dvh;border-radius:12px 12px 0 0;grid-template:auto auto minmax(0,1fr)/minmax(0,1fr)}
.top{padding:6px 6px 6px 14px;gap:4px}.top b{font-size:18px}.top input{flex:1;width:auto}.top button{width:42px}
.dyn{flex-direction:row;border-right:0;border-bottom:1px solid var(--line)}.dyn button{min-height:44px;padding:6px 14px}
.in{padding:0 18px calc(34px + env(safe-area-inset-bottom,0px))}.hero h2{font-size:68px}.ev h2{font-size:25px}.row{grid-template-columns:76px minmax(0,1fr) auto}.tabs button{padding:0 13px}}
@media(prefers-reduced-motion:reduce){.e{animation:none}}`;

export async function start(o) {
  const D = document, S = o.settings, save = o.save, subs = [];
  for (const k in DEF) if (S[k] === undefined) S[k] = DEF[k] && typeof DEF[k] === 'object' ? {} : DEF[k];
  const prior = D.getElementById('jinerniang'); if (prior) prior.remove();
  const host = D.createElement('div'); host.id = 'jinerniang'; const R = host.attachShadow({ mode: 'open' });
  const el = (t, c, x, kids) => { const e = D.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; if (kids) e.append(...kids.filter(Boolean)); if (t === 'button') e.type = 'button'; return e; };
  const btn = (c, x, f, kids) => { const b = el('button', c, x, kids); b.addEventListener('click', f); return b; };
  const rnd = (a, b) => a + Math.random() * (b - a), pick = a => a[Math.floor(Math.random() * a.length)];
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches, phone = () => innerWidth <= 720;

  // —— 史料
  const list = await o.json('index.json'), books = {};
  const load = async id => { const d = list.find(q => q.id === id); if (!d || !d.file) return null; return books[id] || (books[id] = await o.json(d.file)); };
  for (const d of list) if (d.file) await load(d.id);
  const every = () => list.filter(d => books[d.id]).flatMap(d => books[d.id].events.map(e => ({ d: d.id, e })));
  // 念出来的话全取自正文：先报年份和事名，再一句句往下讲
  const lines = e => { const o = [`${e.y}年，${e.t}。`]; for (const c of (e.a + e.b + e.c).replace(/\n/g, '').match(/[^。？！]+[。？！]+[”’]?/g) || []) { const l = o[o.length - 1]; if (o.length > 1 && l.length + c.length < 46) o[o.length - 1] = l + c; else o.push(c); } return o; };
  const find = (d, id) => books[d] && books[d].events.find(e => e.id === id);
  // —— 人名：书里出现的人名划线，点开看小传。本册的人优先，庙号这类短称只在本册里认
  let PP = [], NO = []; try { const q = await o.json('ppl.json'); PP = q.p; NO = q.no; } catch (_) {}
  let ZY = null, ZRE = null; if (S.zy == null) S.zy = true;
  try { ZY = await o.json('zy.json'); const ks = Object.keys(ZY.t).sort((p, q) => q.length - p.length); ZRE = new RegExp((ks.length ? ks.join('|') + '|' : '') + '[' + Object.keys(ZY.c).join('') + ']', 'g'); } catch (_) {}
  const rb = (x, py) => { const r = el('span', 'zy'), p = py.split(' '); [...x].forEach((c, i) => { const q = el('span', 'zc', c); if (p[i]) q.append(el('i', '', p[i])); r.append(q); }); return r; };
  const zy = (t, seen) => { if (!ZRE || !S.zy || !t) return [t]; const out = []; let i = 0;
    for (const x of t.matchAll(ZRE)) { const k = x[0]; if (seen.has(k)) continue; seen.add(k); out.push(t.slice(i, x.index), rb(k, ZY.t[k] || ZY.c[k])); i = x.index + k.length; }
    out.push(t.slice(i)); return out; };
  const zyAll = a => { const seen = new Set(), r = []; for (const x of a) { if (typeof x === 'string') r.push(...zy(x, seen)); else { if (x && x.classList && x.classList.contains('pn')) { const l = zy(x.textContent, seen); if (l.length > 1) { x.textContent = ''; x.append(...l.filter(Boolean)); } } r.push(x); } } return r; };
  const RX = {};
  // 别册的人只在年代相近的册里认（相隔不过一百五十年），免得秦册里的“齐王建”认成五代的王建
  const byr = id => { const b = list.find(q => q.id === id); const n = ((b && b.years) || '').match(/前?\d+/g) || []; return n.map(s => s[0] === '前' ? -s.slice(1) : +s); };
  const near = (a, b) => { if (a === b) return true; const x = byr(a), y = byr(b); if (!x.length || !y.length) return false; return Math.max(x[0], y[0]) - Math.min(x[x.length - 1], y[y.length - 1]) <= 150; };
  const pmap = id => { if (RX[id]) return RX[id]; const m = new Map();
    const put = (k, e) => { if (k.length < 2) return; const q = m.get(k), G = q && q.g;
      if (e[7]) { if (G) { if (G[0][4] === e[4]) G.push(e); else if (e[4] === id) m.set(k, { g: [e] }); } else if (!q || q[4] !== id || e[4] === id) m.set(k, { g: [e] }); return; }      // 同名称呼：存成一组，按年份挑
      if (G) { if (G[0][4] !== id && e[4] === id) m.set(k, e); return; }
      if (!q || (q[4] !== id && e[4] === id)) m.set(k, e); };
    for (const e of PP) { if (!near(id, e[4])) continue; if (!e[6] || e[4] === id) put(e[0], e); for (const a of e[1]) if (a[0] !== '@') put(a, e); else if (e[4] === id) put(a.slice(1), e); }
    const ks = [...m.keys()].sort((a, b) => b.length - a.length).map(k => k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
    return RX[id] = { m, re: ks.length ? new RegExp(ks.join('|'), 'g') : null }; };
  const ent = (id, ty, i) => PP.filter(e => e[4] === id && e[5].some(r => r[0] === ty && r[1] === i));
  // 同名的后妃（窦太后、许皇后……）按眼下这段文字的年代挑人：有页面年份用页面年份，没有就看这段里别的人名的生卒年；都看不出来就不加链接，免得指错人
  let CY = null;
  const yrs = s => { const n = (s || '').match(/前?\d+/g); return n ? n.map(v => v[0] === '前' ? -v.slice(1) : +v) : []; };
  const ctxY = (t, m, re) => { const a = []; for (const x of t.matchAll(re)) { const v = m.get(x[0]); if (v && !v.g) { const y = yrs(v[2]); if (y.length) a.push((y[0] + y[y.length - 1]) / 2); } } if (!a.length) return null; a.sort((p, q) => p - q); return a[a.length >> 1]; };
  const choose = (w, t, m, re) => { if (!w || !w.g) return w; const v = w.g; let y = CY; if (y == null) y = ctxY(t, m, re); if (y == null) return null; let best = null, bd = 1e9; for (const e of v) { const [a, b] = e[7]; const dd = y < a ? a - y : y > b ? y - b : 0; if (dd < bd) { bd = dd; best = e; } } return bd <= 45 ? best : null; };
  const tp = (t, id, self) => { const { m, re } = pmap(id); if (!re || !t) return zyAll([t]); const out = [], seen = new Set(self || []); let i = 0;
    for (const x of t.matchAll(re)) { const e = choose(m.get(x[0]), t, m, re); if (!e) continue; if (seen.has(e) || NO.some(s => { const k = s.indexOf(x[0]); return k >= 0 && t.substr(x.index - k, s.length) === s; })) continue; seen.add(e); out.push(t.slice(i, x.index), pn(x[0], e, id)); i = x.index + x[0].length; }
    out.push(t.slice(i)); return zyAll(out); };
  const P = (t, id, self, c) => el('p', c || '', null, tp(t, id, self));
  let pop = null;
  const unpop = () => { if (pop) { pop.remove(); pop = null; } };
  function pn(x, e, id) { const b = btn('pn', x, ev => { ev.stopPropagation(); showPop(b, e); }); return b; }
  function showPop(a, e) {
    unpop(); const win = a.closest('.win'); if (!win) return;
    const nm = (list.find(q => q.id === e[4]) || {}).name || '';
    const go = e[5].map(([ty, i]) => ty === 'k' ? btn('', '看生平', () => { unpop(); king(e[4], i, pg.scrollTop); })
      : btn('', '看人物', () => { unpop(); dynasty(e[4], 'ren'); const q = pg.querySelector(`[data-i="${i}"]`); if (q) { pg.scrollTop = q.offsetTop - 12; q.classList.add('hl'); } }));
    pop = el('div', 'pop', null, [el('h5', '', null, [e[0], e[2] && el('small', '', e[2])].filter(Boolean)), el('p', '', null, zyAll([e[3]])),
      el('div', 'pb', null, [el('span', '', nm), ...go, btn('px', '收起', unpop)])]);
    pop.setAttribute('role', 'dialog'); pop.setAttribute('aria-label', e[0]); win.append(pop);
    const W = win.getBoundingClientRect(), r = a.getBoundingClientRect(), pw = Math.min(340, W.width - 24); pop.style.width = pw + 'px';
    pop.style.left = Math.max(12, Math.min(r.left - W.left, W.width - pw - 12)) + 'px';
    const ph = pop.offsetHeight, below = r.bottom - W.top + 6;
    pop.style.top = (below + ph < W.height - 8 ? below : Math.max(8, r.top - W.top - ph - 6)) + 'px';
  }

  // —— 人
  const box = el('div', 'p'), sp = el('div', 's'), em = el('div', 'e'), hit = el('button', 'h'), bub = el('button', 'b');
  em.hidden = bub.hidden = true; hit.setAttribute('aria-label', '锦二娘，点她翻开史书或选待机，按住可以拎起来');
  sp.style.backgroundImage = `url("${o.img('erniang.png')}")`; em.style.backgroundImage = `url("${o.img('emote.png')}")`;
  box.append(el('div', 'sh'), sp, em, hit);
  const st = el('style', '', CSS); R.append(st, box, bub); D.body.append(host);
  let z = 1, w = 0, h = 0, x = null, y = null, low = false, name = 'idle', fi = 0, ft = 0, tok = 0, hold = false, waiting = false, drag = null, back = null;
  const crisp = k => { const d = devicePixelRatio || 1; return Math.max(1, Math.round(k * d)) / d; };
  const ground = () => { let g = innerHeight; for (const q of o.ground || []) { const e = D.querySelector(q), r = e && e.getBoundingClientRect(); if (r && r.height && r.top > innerHeight * .3 && r.top <= innerHeight) { g = r.top; break; } } return Math.max(h * .5, g - 2); };
  const put = (nx, ny) => { x = Math.min(Math.max(nx, -w * .18), Math.max(0, innerWidth - w * .82)); y = Math.min(Math.max(ny, Math.min(h * .84, innerHeight)), innerHeight); box.style.transform = `translate3d(${Math.round(x)}px,${Math.round(y - h)}px,0)`; place(); };
  let tome = null;     // 正翻着哪一朝的书
  const draw = () => {
    const mod = S.modern && !waiting && !tome && MANIM[name], t = tome && /^(read|hug)$/.test(name) ? tome : mod ? 'modern.png' : 'erniang.png';
    if (sp.dataset.t !== t) { sp.dataset.t = t; sp.style.backgroundImage = `url("${o.img(t)}")`; }
    if (t !== 'erniang.png' && t !== 'modern.png') { sp.style.backgroundSize = `${w * 7}px ${h}px`; sp.style.backgroundPosition = `${-(name === 'hug' ? 6 : fi % 6) * w}px 0`; return; }
    const [a, n] = (mod ? MANIM : ANIM)[name] || ANIM.idle, k = a + fi % n; sp.style.backgroundSize = `${w * COL}px ${h * (mod ? MROW : ROW)}px`; sp.style.backgroundPosition = `${-(k % COL) * w}px ${-Math.floor(k / COL) * h}px`; };
  function size() {
    const cx = x == null ? null : x + w / 2; z = crisp(S.size || (phone() ? 1 : 1.5)); w = OW * z; h = FH * z;
    box.style.width = w + 'px'; box.style.height = h + 'px'; 
    em.style.width = 18 * z + 'px'; em.style.height = 19.5 * z + 'px'; em.style.backgroundSize = `${90 * z}px ${19.5 * z}px`; draw(); if (cx != null) put(cx - w / 2, y);
  }
  function pose(n, f = 0) { clearTimeout(ft); name = n; fi = f; low = /sit|sleep|read|cake|write|bear|doll|phone|book|ham/.test(n); hit.style.height = (low ? 68 : 90) + '%'; em.style.left = w * .59 + 'px'; em.style.top = (low ? h * .2 : -h * .02) + 'px'; draw(); place(); }
  function loop(n, seq, ms) { pose(n, seq[0]); let i = 0; const go = () => { i = (i + 1) % seq.length; fi = seq[i]; draw(); ft = setTimeout(go, ms); }; ft = setTimeout(go, ms); }
  const mood = k => { const i = EMO.indexOf(k); em.hidden = i < 0; if (i >= 0) em.style.backgroundPosition = `${-i * 18 * z}px 0`; };

  // —— 气泡
  let bt = 0, link = null, last = Date.now();
  function place() { if (bub.hidden || x == null) return; const bw = bub.offsetWidth, bh = bub.offsetHeight, cx = x + w / 2, l = Math.min(Math.max(8, cx - bw / 2), Math.max(8, innerWidth - bw - 8)), head = y - h * (low ? .72 : .95), up = head - bh - 12 > 4; bub.style.left = Math.round(l) + 'px'; bub.style.top = Math.round(up ? head - bh - 10 : 6) + 'px'; bub.classList.toggle('nt', !up); bub.style.setProperty('--t', Math.round(Math.min(bw - 22, Math.max(14, cx - l - 6))) + 'px'); }
  const hush = () => { clearTimeout(bt); bub.hidden = true; hold = false; };
  function talk(text, to, ms) { clearTimeout(bt); if (box.hidden || !S.show) { bub.hidden = true; return ms || 3000; } link = to || null; bub.textContent = text; if (to) bub.append(el('small', '', '翻到：' + find(to[0], to[1]).t)); bub.hidden = false; mood(null); place(); last = Date.now(); const t = ms || 3200 + text.length * 170; const bye = () => { if (hold) bt = setTimeout(bye, 1500); else bub.hidden = true; }; bt = setTimeout(bye, t); return t; }
  bub.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') hold = true; }); bub.addEventListener('pointerleave', () => { hold = false; });
  let mlink = null;
  function menu(l) {      // 点一下：问你要她做什么，换装也在这里；她正在讲的那一段也能直接翻过去
    if (box.hidden) return; clearTimeout(bt); link = null; mlink = l || null; const M_ = S.modern;
    bub.textContent = M_ ? pick(['锦小姐在。找我做什么？', '嗯？锦小姐听着呢。', '叫我锦小姐就好。要我干嘛？']) : pick(['二娘在。要翻书，还是换身衣裳？', '找二娘何事？']);
    const br = el('div'), items = (mlink ? [['here', '翻到刚才讲的']] : []).concat([['book', '翻史书'], ['dress', M_ ? '换成古装二娘' : '换成锦小姐']].concat(M_ ? [['stand', '站着陪你'], ['sofa', '窝沙发上']] : []));
    for (const [k, t] of items) { const b = el('span', 'k', t); b.dataset.act = k; b.setAttribute('role', 'button'); if (k === 'stand' || k === 'sofa') b.setAttribute('aria-pressed', String(S.lounge === k)); br.append(b); }
    bub.append(br); bub.hidden = false; mood(null); place(); last = Date.now(); bt = setTimeout(function bye() { if (hold) return bt = setTimeout(bye, 800); bub.hidden = true; }, 7000);
  }
  bub.addEventListener('click', e => { const a = e.target.closest && e.target.closest('[data-act]'); if (a) { const k = a.dataset.act; hush(); if (k === 'here' && mlink) return open(mlink[0], mlink[1]); if (k === 'book') return open(); if (k === 'dress') { S.modern = !S.modern; save(); poke = Date.now(); return run(async () => { pose('cover', 0); await nap(250); pose('blink'); await nap(250); talk(S.modern ? '换好了，现在是锦小姐。' : '换回来了，二娘在此。'); if (S.modern) return; loop('wave', [0, 1], 230); await nap(1200); await rest(1500); }); } S.lounge = k; save(); poke = Date.now(); run(async () => { if (k === 'sofa') { pose('sit'); await nap(700); talk(pick(['那我去沙发上窝着了。', '沙发最舒服。'])); await nap(1500); return; } else { pose('blink'); await nap(300); talk(pick(['好，就站这儿陪你。', '站着就站着。'])); } await rest(1500); }); return; } const l = link; hush(); if (l) open(l[0], l[1]); });
  // 抽一件：先抽没看过的，抽完一轮再洗牌
  let bag = [];
  const next = () => { if (!bag.length) { const a = every(), f = a.filter(q => !S.read[q.d + '/' + q.e.id]); bag = (f.length ? f : a).sort(() => Math.random() - .5); } return bag.pop(); };

  // —— 一串能打断的动作
  const STOP = {}, off = () => host.style.display === 'none';
  const nap = ms => new Promise((ok, no) => { const t = tok; setTimeout(() => t === tok ? ok() : no(STOP), ms); });
  function run(f) { const t = ++tok; mood(null); Promise.resolve().then(f).then(() => { if (t === tok) run(life); }, e => { if (e !== STOP) { console.error('[锦二娘]', e); setTimeout(() => { if (t === tok) run(life); }, 3000); } }); }
  const once = async (n, seq, ms) => { for (const f of seq) { pose(n, f); await nap(ms); } };
  async function rest(ms) { const end = Date.now() + ms; while (Date.now() < end) { pose('idle', 0); await nap(rnd(700, 1050)); pose('idle', 1); await nap(rnd(700, 950)); const r = Math.random(); if (r < .3) { pose('blink'); await nap(130); } else if (r < .45) { pose('look', pick([0, 1])); await nap(rnd(700, 1200)); } } pose('idle'); }
  function walk(tx) { return new Promise((ok, no) => { const t = tok, g = ground(); tx = Math.min(Math.max(tx, 0), Math.max(0, innerWidth - w)); const sx = x, sy = y, d = Math.hypot(tx - sx, g - sy); if (d < 4) return ok(); const sec = d / (32 * z + 16); let t0 = 0; loop(tx < sx ? 'walkl' : 'walk', [0, 1, 2, 3, 4, 5, 6, 7], 122); const step = n => { if (t !== tok) return no(STOP); t0 = t0 || n; const p = Math.min(1, (n - t0) / 1000 / sec); put(sx + (tx - sx) * p, sy + (g - sy) * p); p < 1 ? requestAnimationFrame(step) : (pose('idle'), ok()); }; requestAnimationFrame(step); }); }
  let poke = Date.now(); const gap = () => rnd(9e4, 2e5); let talkGap = 25e3;
  async function life() {
    if (S.modern && !back) return lounge();
    await rest(rnd(2000, 5000));
    if (S.idle && !back && !D.hidden && bub.hidden && Date.now() - last > talkGap && Date.now() - poke > 4000) { const q = next(); if (q) { talk(lines(q.e).slice(0, 2).join(''), [q.d, q.e.id]); talkGap = gap(); await rest(3000); } }
    const M_ = S.modern;
    if (M_ && !back) return lounge();
    if (Date.now() - poke > 24e4 && !back) { if (M_) { pose('sit', 2); await nap(800); loop('ham', [0, 1, 2, 3, 2, 1], 520); } else { pose('sit'); await nap(1000); loop('sleep', [0, 1], 1300); } mood('z'); while (Date.now() - poke > 24e4) await nap(800); mood(null); return; }
    if (Math.abs(y - ground()) > 6) return walk(x);
    const c = pick(M_ ? ['walk', 'walk', 'walk', 'bear', 'doll', 'phone', 'book', 'ham'] : ['walk', 'walk', 'walk', 'flap', 'sit', 'cake', 'cover', 'write', 'write']);
    if (c === 'bear') { pose('sit'); await nap(600); for (let n = 0; n < rnd(4, 7); n++) { pose('bear', 0); await nap(rnd(1400, 2400)); pose('bear', pick([1, 1, 2, 3])); await nap(rnd(300, 1600)); } pose('sit'); await nap(700); return; }
    if (c === 'doll') { pose('sit'); await nap(500); for (const [f, ms] of [[0, 1500], [1, 1200], [2, 700], [3, 1400], [4, 700], [5, 1300], [0, 1300], [1, 900], [2, 700], [3, 1800]]) { pose('doll', f); await nap(ms); } mood('h'); pose('sit'); await nap(1200); mood(null); return; }
    if (c === 'phone') { pose('sit'); await nap(500); for (let n = 0; n < rnd(6, 10); n++) { const f = pick([0, 1, 0, 1, 3, 2]); pose('phone', f); await nap(f === 2 ? 1200 : rnd(300, 700)); } pose('sit'); await nap(600); return; }
    if (c === 'book') { pose('sit'); await nap(500); for (let n = 0; n < rnd(3, 5); n++) { pose('book', 0); await nap(rnd(1500, 2500)); pose('book', 1); await nap(rnd(1200, 2000)); pose('book', 2); await nap(380); pose('book', pick([0, 3, 4])); await nap(700); } pose('sit'); await nap(700); return; }
    if (c === 'ham') { pose('sit', 2); await nap(700); loop('ham', [0, 1, 2, 3, 2, 1], 520); mood('z'); await nap(rnd(9000, 16000)); mood(null); pose('sit'); await nap(900); return; }
    if (c === 'walk') { if (!S.walk || calm) return; const m = Math.max(0, innerWidth - w); let tx = x + pick([-1, 1]) * rnd(w * .4, w * 1.9); if (tx < 0 || tx > m) tx = x < m / 2 ? rnd(m / 2, m) : rnd(0, m / 2); return walk(tx); }
    if (c === 'flap') { for (let i = 0; i < 4; i++) await once('flap', [0, 1, 2, 3], 130); return; }
    if (c === 'write') {      // 坐到案前，摊开简册，拔笔写几行，收笔合卷
      put(Math.min(Math.max(x, 0), Math.max(0, innerWidth - w)), y);      // 书案宽，先挪到整张桌子都在屏幕里
      pose('sit'); await nap(600); pose('write', 8); await nap(700); pose('write', 9); await nap(700); pose('write', 0); await nap(500);
      for (let n = 0; n < 3; n++) { for (const f of [1, 2, 1, 2, 3, 4, 3, 4, 5, 4, 5]) { pose('write', f); await nap(rnd(190, 320)); } pose('write', n % 2 ? 7 : 2); await nap(n % 2 ? 160 : rnd(500, 1000)); }
      pose('write', 6); await nap(1300); pose('write', 0); await nap(500); pose('write', 9); await nap(500); pose('write', 8); await nap(900); pose('sit'); await nap(900); return; }
    if (c === 'cover') { pose('cover', 0); await nap(1500); pose('cover', 1); await nap(150); pose('cover', 2); await nap(1200); return; }
    if (c === 'cake') { for (const [f, ms] of [[0, 1100], [1, 260], [2, 420], [3, 900], [4, 700], [5, 260], [6, 420], [7, 900], [8, 700], [9, 260], [10, 500], [11, 1200]]) { pose('cake', f); await nap(ms); } mood('n'); pose('sit'); await nap(1300); mood(null); return; }
    loop('sit', [0, 2, 0, 2, 1], 850); await nap(rnd(5000, 9000));
  }
  const SOFA = new Set(['sit', 'bear', 'doll', 'phone', 'book', 'ham']);
  async function settle() { const t = tok; for (;;) { if (t !== tok) throw STOP; const g = ground(), d = g - y; if (Math.abs(d) < 1) { put(x, g); return; } put(x, y + Math.sign(d) * Math.min(Math.abs(d), 4 + Math.abs(d) * .18)); await nap(16); } }
  // —— 锦小姐的待机：站着就站着；窝沙发就在沙发上睡觉、玩人偶、看手机、看书、抱小熊，时不时碎碎念
  const MUR = { phone: ['这条视频怎么又刷到了。', '嗯……再看五分钟。', '谁发的消息？哦，广告。', '外卖还有二十分钟。'], book: ['这一段写得真好。', '原来是这样……', '书比手机好看，偶尔。', '锦小姐今天也很有学问。'], doll: ['你站这儿，你坐那儿。', '这个小人偶跟我好像。', '给你们换个位置。'], bear: ['小熊借我抱一会儿。', '软乎乎的。'], ham: ['困了……眯一会儿。', '别吵锦小姐睡觉。'], stand: ['锦小姐站岗中。', '今天也要好好的。', '嗯……发会儿呆。', '腿有点酸了。'] };
  const mur = k => { if (bub.hidden && Math.random() < .45) talk(pick(MUR[k])); };
  async function lounge() {
    if (S.idle && bub.hidden && Date.now() - last > talkGap && Date.now() - poke > 4000 && Math.random() < .5) { const q = next(); if (q) { talk(lines(q.e).slice(0, 2).join(''), [q.d, q.e.id]); talkGap = gap(); } }
    if (S.lounge === 'stand') { await rest(rnd(5000, 9000)); if (Math.random() < .2) mur('stand'); if (Math.random() < .12) { loop('wave', [0, 1], 260); await nap(1300); } return; }
    if (Math.abs(y - ground()) > 6) return SOFA.has(name) ? settle() : walk(x);
    if (Date.now() - poke > 24e4) { pose('sit', 2); await nap(800); loop('ham', [0, 1, 2, 3, 2, 1], 520); mood('z'); while (Date.now() - poke > 24e4 && S.lounge === 'sofa') await nap(800); mood(null); return; }
    const c = pick(['phone', 'phone', 'book', 'book', 'doll', 'bear', 'ham', 'sit']);
    if (c !== 'sit' && c !== 'ham') mur(c);
    if (c === 'bear') { pose('sit'); await nap(600); for (let n = 0; n < rnd(4, 7); n++) { pose('bear', 0); await nap(rnd(1400, 2400)); pose('bear', pick([1, 1, 2, 3])); await nap(rnd(300, 1600)); } return; }
    if (c === 'doll') { pose('sit'); await nap(500); for (const [f, ms] of [[0, 1500], [1, 1200], [2, 700], [3, 1400], [4, 700], [5, 1300], [0, 1300], [1, 900], [2, 700], [3, 1800]]) { pose('doll', f); await nap(ms); } mood('h'); pose('sit'); await nap(1200); mood(null); return; }
    if (c === 'phone') { pose('sit'); await nap(500); for (let n = 0; n < rnd(8, 14); n++) { const f = pick([0, 1, 0, 1, 3, 2]); pose('phone', f); await nap(f === 2 ? 1200 : rnd(300, 700)); } return; }
    if (c === 'book') { pose('sit'); await nap(500); for (let n = 0; n < rnd(3, 6); n++) { pose('book', 0); await nap(rnd(1500, 2500)); pose('book', 1); await nap(rnd(1200, 2000)); pose('book', 2); await nap(380); pose('book', pick([0, 3, 4])); await nap(700); } return; }
    if (c === 'ham') { if (Math.random() < .5) mur('ham'); pose('sit', 2); await nap(700); loop('ham', [0, 1, 2, 3, 2, 1], 520); mood('z'); await nap(rnd(12000, 22000)); mood(null); pose('sit'); await nap(900); return; }
    loop('sit', [0, 2, 0, 2, 1], 850); await nap(rnd(4000, 8000));
  }
  // —— 等消息：坐下翻书，一句一句讲；被打断就记住讲到哪儿，下回接着讲
  async function tell() {
    if (S.walk && !calm) await walk(x + w / 2 < innerWidth / 2 ? 0 : innerWidth - w);
    const bookOf = d => (list.find(v => v.id === d) || {}).book || null;
    let first = true;
    while (waiting) {
      let q = S.at && find(S.at.d, S.at.id) ? { d: S.at.d, e: find(S.at.d, S.at.id) } : null, i = q ? S.at.i : 0;
      if (!q || i >= lines(q.e).length) { q = next(); i = 0; if (!q) return; }
      let resume = i > 0; const say = lines(q.e), bk = bookOf(q.d);
      if (first || tome !== bk) { tome = bk; pose('hug', 1); await nap(500); pose('read'); await nap(400); first = false; }
      for (; i < say.length; i++) {
        const t = talk((resume ? `接着讲${q.e.t}：` : '') + say[i], [q.d, q.e.id]); resume = false; S.at = { d: q.d, id: q.e.id, i: i + 1 }; save();
        const end = Date.now() + t; while (Date.now() < end || hold) { await nap(1400); if (Math.random() < .35) { await once('read', [1, 2, 3], 130); pose('read'); } }
        await nap(500);
      }
      pose('read', 5); await nap(1300); pose('read'); await nap(1200);
    }
  }
  const idleAgain = () => run(async () => { pose('hug', 0); await nap(500); tome = null; await rest(800); });

  // —— 拎她、点她
  let moved = false;
  hit.addEventListener('pointerdown', e => { if (e.button) return; moved = false; drag = { x: e.clientX, y: e.clientY, l: e.clientX - x, t: e.clientY - y }; try { hit.setPointerCapture(e.pointerId); } catch (_) {} });
  hit.addEventListener('pointermove', e => { if (!drag) return; if (!moved) { if (Math.hypot(e.clientX - drag.x, e.clientY - drag.y) < 7) return; moved = true; hush(); tok++; drag.sofa = S.modern && SOFA.has(name); if (drag.sofa) mood(null); else { loop('lift', [0, 1], 170); mood('!'); } box.classList.add('up'); } put(e.clientX - drag.l, e.clientY - drag.t); });
  const drop = () => { if (!drag) return; const sf = drag.sofa; drag = null; box.classList.remove('up'); if (moved && sf) return run(async () => { const keep = name, kf = fi; await settle(); pose(keep, kf); if (Math.random() < .4) talk(pick(['沙发搬家啦。', '连人带沙发一起搬走？', '慢点慢点，手机要掉了。'])); await nap(1200); }); if (moved) run(async () => { pose('blink'); await nap(220); if (Math.random() < .6) talk(pick(['放我下来……哦，下来了。', S.modern ? '头发压乱了没有？' : '冠歪了没有？', '拎人之前，先说一声嘛。'])); pose('cover', 0); await nap(1200); if (waiting && S.wait) return tell(); await rest(800); }); };
  ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(t => hit.addEventListener(t, drop));
  hit.addEventListener('click', () => { if (moved) { moved = false; return; } const l = !bub.hidden && link; hush(); menu(l); });

  // —— 史书
  const night = () => S.night == null ? (D.documentElement.dataset.theme ? D.documentElement.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme:dark)').matches) : S.night;
  const paint = () => host.toggleAttribute('data-night', night());
  let pg, dyn, inp, cur = null, from = null, timers = [], scroll = 0;
  // 书里的二娘：六帧，站两帧、眨眼、扇子遮脸三帧
  function doll(file, k, turn) {
    const s = crisp(k), W = FW * s, H = FH * s, i = el('i'), b = el('button', 'doll', null, [i]); b.setAttribute('aria-label', '二娘');
    i.style.cssText = `width:${W}px;height:${H}px;background-image:url("${o.img(file)}");background-size:${W * 6}px ${H}px`;
    let f = 0, busy = false; const set = n => { i.style.backgroundPosition = -n * W + 'px 0'; }; set(0);
    if (!calm) timers.push(setInterval(() => { if (busy) return; f ^= 1; set(f); if (Math.random() < .22) setTimeout(() => { if (!busy) { set(2); setTimeout(() => busy || set(f), 130); } }, 300); }, 900));
    b.addEventListener('click', () => { if (busy) return; busy = true; set(3); setTimeout(() => set(5), 500); setTimeout(() => { if (turn) return turn(); busy = false; set(0); }, 1400); });
    return b;
  }
  let wear = {};   // 每朝正穿着第几套
  const suit = (id, era, ev) => { const a = books[id].dresses, P = books[id].par, of = ev && P && P.of && P.of[ev]; if (era) { let i = -1; if (of) for (const s of of.split(' ')) { i = a.findIndex(q => q.side && q.side.includes(s)); if (i >= 0) break; } if (i < 0) i = a.findIndex(q => q.eras.includes(era)); wear[id] = Math.max(0, i); } return a[wear[id] || 0]; };
  function reader(file, k) {
    const s = crisp(k), W = FW * s, H = FH * s, i = el('i'), b = el('button', 'doll', null, [i]); b.setAttribute('aria-label', '二娘翻书');
    i.style.cssText = `width:${W}px;height:${H}px;background-image:url("${o.img(file.replace('.png', '_read.png'))}");background-size:${W * 5}px ${H}px`;
    const set = n => { i.style.backgroundPosition = -n * W + 'px 0'; }; set(0); let on = false;
    const turn = () => { if (on) return; on = true; [1, 2, 3, 0].forEach((f, n) => setTimeout(() => { set(f); if (!f) on = false; }, 150 * n)); };
    if (!calm) { setTimeout(turn, 350); let n = 0; timers.push(setInterval(() => { if (on) return; if (++n % 3 === 0) turn(); else if (Math.random() < .5) { set(4); setTimeout(() => on || set(0), 140); } }, 1500)); }
    b.addEventListener('click', turn); return b;
  }
  const show = (...k) => { unpop(); timers.forEach(clearInterval); timers = []; const d = el('div', 'in', null, k.flat().filter(Boolean)); pg.replaceChildren(d); pg.scrollTop = 0; return d; };
  const strip = () => dyn.replaceChildren(...list.map(d => { const b = btn(d.file ? '' : 'no', d.name, () => { inp.value = ''; dynasty(d.id); }); b.setAttribute('aria-current', String(d.id === (cur || {}).id)); return b; }));
  const seenN = d => books[d].events.filter(e => S.read[d + '/' + e.id]).length;
  const src = a => a.map(q => '《' + q.split('·')[0] + '》' + q.split('·').slice(1).join('·')).join('、');
  const nums = s => (s.match(/前?\d+/g) || []).map(v => v[0] === '前' ? -v.slice(1) : +v);
  const reign = r => { const m = nums(r[2]); return [m[0], m[m.length - 1]]; };
  const espan = (k, e) => { const o = ((k.par || {}).sp || {})[e.id]; if (o) return o; const m = nums(e.y); return [m[0], m[1] == null ? m[0] : m[1]]; };
  function detail(d, e) {
    const b = el('div', 'nb'); [['起因', e.a], ['经过', e.b], ['结果', e.c], ['影响', e.d]].forEach(([a, t]) => b.append(el('h4', '', null, zyAll([a])), ...t.split('\n').map(p => P(p, d))));
    if (e.q) b.append(el('blockquote', '', null, [...zyAll([e.q]), el('footer', '', src(e.s.slice(0, 1)))]));
    if (e.n) b.append(el('div', 'doubt', null, [el('b', '', '存疑与补充　'), e.n]));
    const rel = e.l.map(q => find(d, q)).filter(Boolean);
    if (rel.length) b.append(el('h4', '', '前后牵连'), el('div', 'rel', null, rel.map(q => btn('', `${q.y}　${q.t}`, () => {
      const n = pg.querySelector(`.tl [data-e="${q.id}"]`);
      if (!n) { from = pg.scrollTop; return event(d, q.id); }
      if (!n.classList.contains('open')) n.querySelector('.nh').click();
      n.scrollIntoView({ block: 'start' });
    }))));
    return b;
  }
  function node(d, e) {
    const n = el('div', 'nd' + (S.read[d + '/' + e.id] ? ' rd' : '')); n.dataset.e = e.id;
    n.append(btn('nh', null, () => { if (n.classList.toggle('open')) { if (!n.querySelector('.nb')) n.append(detail(d, e)); S.read[d + '/' + e.id] = 1; save(); n.classList.add('rd'); } }, [el('span', 'y', e.y), el('span', '', e.t), el('i', '', '›')]));
    return n;
  }
  function line(d, k) {
    const t = el('div', 'tl'), Y = k.years.split('–'), E = k.ends || (list.find(q => q.id === d) || {}).ends || [[Y[0], k.name + '开始'], [Y[Y.length - 1], k.name + '结束']];
    t.append(el('div', 'end', null, [el('span', 'y', E[0][0]), el('b', '', E[0][1])]));
    k.eras.forEach(n => { const v = k.events.filter(e => e.era === n); if (!v.length) return; t.append(el('div', 'era', n)); v.forEach(e => t.append(node(d, e))); });
    t.append(el('div', 'end last', null, [el('span', 'y', E[1][0]), el('b', '', E[1][1])])); return t;
  }
  function segs(r) { const o = []; for (const p of String(r[2] || '').split(/[，（(、]/)) { const m = p.match(/^\s*约?(前?\d+)年?(?:\s*–\s*(前?\d+))?/); if (!m) continue; const f = v => v[0] === '前' ? -v.slice(1) : +v; o.push([f(m[1]), m[2] ? f(m[2]) : f(m[1])]); } return o; }
  function timeline(d, k) {
    const B = k.bios || {}, fy = y => y < 0 ? '前' + (-y) : '' + y, of = (k.par || {}).of || {};
    const R = k.rulers.map((r, i) => { const b = B[r[0] + '|' + r[1]] || {}; return { r, i, b, st: b.st || k.name, sg: segs(r), it: [] }; });
    const secs = []; R.forEach(x => { if (!secs.includes(x.st)) secs.push(x.st); });
    const pre = {}, post = {}; const put = (x, y, n) => x ? x.it.push([y, n]) : null;
    const pick = (cand, s) => { let best = null, bs = -1e9; for (const x of cand) for (const [p, q] of x.sg) if (p <= s && s <= q && p > bs) { best = x; bs = p; } if (best) return best;
      for (const x of cand) for (const [p] of x.sg) if (p <= s && p > bs) { best = x; bs = p; } return best; };
    let last = null;
    k.events.forEach((e, ei) => {
      const [s] = espan(k, e), sts = (of[e.id] || '').split(' ').filter(Boolean);
      let cand = R.filter(x => x.sg.length && (!sts.length ? x.st === secs[0] : sts.includes(x.st))); if (!cand.length) cand = R.filter(x => x.sg.length && x.st === secs[0]);
      // 先看年份落在谁的在位期里；落不进去，看哪位君主的生平里点名了这件事；再不行，在两朝之间的空当里找年份最近的一位；比所有君主都早的放最前，比所有都晚的放最后
      let x = null;
      if (s != null) for (const z of cand) for (const [p, q] of z.sg) if (p <= s && s <= q && (!x || p > x.__p)) { x = z; x.__p = p; }
      if (!x) x = R.find(z => (z.b.e || []).includes(e.id)) || null;
      if (!x && s != null && cand.length) {
        const lo = Math.min(...cand.flatMap(z => z.sg.map(g => g[0]))), hi = Math.max(...cand.flatMap(z => z.sg.map(g => g[1])));
        if (s < lo) { (pre[cand[0].st] = pre[cand[0].st] || []).push(e); return; }
        if (s > hi) { (post[cand[0].st] = post[cand[0].st] || []).push(e); return; }
        let bd = 1e9; for (const z of cand) for (const [p, q] of z.sg) { const dd = s < p ? p - s : s - q; if (dd < bd) { bd = dd; x = z; } }
      }
      if (!x) x = last || R[0]; last = x; put(x, s == null ? null : s, node(d, e));
    });
    R.forEach(x => { if (!x.b.x) return; for (const sn of x.b.x.split(/(?<=。)/)) { const m = sn.trim().match(/^(?:公元)?约?(前)?(\d{1,4})年/); if (!m) continue; const y = m[1] ? -m[2] : +m[2]; if (x.sg.length && (y < Math.min(...x.sg.map(g => g[0])) - 1 || y > Math.max(...x.sg.map(g => g[1])))) continue; if (x.it.some(([q, n]) => q === y && n.classList.contains('nd'))) continue; CY = y; put(x, y, el('div', 'sm', null, [el('span', 'y', fy(y) + '年'), P(sn.trim().replace(/^(?:公元)?约?前?\d{1,4}年，?/, ''), d)])); } });
    [...((k.par || {}).states || []), ...(k.nh ? [{ name: secs[0], n: k.nh }] : [])].forEach(s => (s.n || []).forEach(([nm, a]) => { if (/[王公侯]$/.test(nm)) return; const c = R.filter(x => x.st === s.name && x.sg.length); if (!c.length) return; const x = pick(c, a); if (x) put(x, a, el('div', 'sm nh2', null, [el('span', 'y', fy(a) + '年'), el('span', '', '改元' + nm)])); }));
    const Y = k.years.split('–'), E = k.ends || (list.find(q => q.id === d) || {}).ends || [[Y[0], k.name + '开始'], [Y[Y.length - 1], k.name + '结束']];
    const t = el('div', 'tl'); t.append(el('div', 'end', null, [el('span', 'y', E[0][0]), el('b', '', E[0][1])]));
    const jp = secs.length > 1 ? el('div', 'jump', null, secs.map(st => btn('', st, () => { const a = t.querySelector(`[data-st="${st}"]`); if (a) pg.scrollTop = a.offsetTop - 12; }))) : null;
    secs.forEach((st, si) => {
      if (si === 1) t.append(el('div', 'end last', null, [el('span', 'y', E[1][0]), el('b', '', E[1][1])]));
      if (secs.length > 1) { const h = el('div', 'era', st); h.dataset.st = st; t.append(h); }
      (pre[st] || []).forEach(e => t.append(node(d, e)));
      R.filter(x => x.st === st).forEach(x => {
        t.append(btn('rk', null, () => king(d, x.i, pg.scrollTop), [el('span', 'y', x.r[2].split('，')[0]), el('b', '', null, zyAll([x.r[0] + '　' + x.r[1]])), el('i', '', '生平 ›')]));
        x.it.map((v, n) => [v[0] == null ? 1e9 : v[0], n, v[1]]).sort((p, q) => p[0] - q[0] || p[1] - q[1]).forEach(v => t.append(v[2]));
      });
      if ((post[st] || []).length && secs.length > 1) { t.append(el('div', 'era sub', st + '之后')); post[st].forEach(e => t.append(node(d, e))); }
    });
    if (secs.length < 2) { t.append(el('div', 'end last', null, [el('span', 'y', E[1][0]), el('b', '', E[1][1])])); const ps = post[secs[0]] || []; if (ps.length) { t.append(el('div', 'era sub', k.name + '亡后的余波')); ps.forEach(e => t.append(node(d, e))); } }
    return jp ? el('div', '', null, [jp, t]) : t;
  }
  const LB = ['chunqiu', 'zhanguo', 'sanguo', 'jin', 'nbc', 'wudai', 'liaojin'], laneX = {};
  const cut = n => n.replace(/（.*?）/g, '');
  function laneStates(k) { const [L0, L1] = k.par.range; return k.par.states.map(s => ({ name: s.name, r: (s.r || []).filter(x => x[2] >= L0 && x[1] <= L1) })).filter(s => s.r.length); }
  function lanesTL(d, k) {
    const [L0, L1] = k.par.range, S = laneStates(k), fy = y => y < 0 ? '前' + (-y) : '' + y, SC = 4, M = 66;
    const starts = new Set(); S.forEach(s => s.r.forEach(x => starts.add(Math.max(x[1], L0))));
    const bp = [...new Set([...starts, L1 + 1])].sort((p, q) => p - q); if (bp[0] > L0) bp.unshift(L0);
    const X = {}; let acc = 0; bp.forEach((p, i) => { X[p] = acc; if (i < bp.length - 1) acc += Math.max((bp[i + 1] - p) * SC, starts.has(p) ? M : 0); });
    const xs = y => { if (X[y] != null) return X[y]; let i = bp.findIndex(p => p > y); if (i < 1) i = bp.length - 1; const p = bp[i - 1], q = bp[i]; return X[p] + (X[q] - X[p]) * (y - p) / (q - p); };
    const W = acc, box = el('div', 'gantt'), inner = el('div', 'gi'); inner.style.width = W + 76 + 'px';
    const axis = el('div', 'ga', null, [el('div', 'gl', '')]), at = el('div', 'gt'); at.style.width = W + 'px';
    const tk = [...new Set([...S[0].r.map(x => Math.max(x[1], L0)), ...Array.from({ length: Math.floor((L1 - L0) / 10) + 1 }, (_, i) => Math.ceil(L0 / 10) * 10 + i * 10).filter(y => y >= L0 && y <= L1)])].sort((p, q) => p - q);
    let lastX = -99; tk.forEach(y => { const p = xs(y); if (p - lastX < 46) return; lastX = p; const t = el('span', '', fy(y)); t.style.left = p + 'px'; at.append(t); });
    axis.append(at); inner.append(axis);
    S.forEach((s, si) => { const row = el('div', 'gr'), tr = el('div', 'gt'); tr.style.width = W + 'px';
      s.r.forEach((x, ri) => { const a = Math.max(x[1], L0), b = Math.min(x[2], L1), l = xs(a), w = Math.max(xs(b + 1) - l, 6) - 2;
        const nm = cut(x[0]).split(' '), c = btn('gb' + (si ? '' : ' g0'), null, () => { laneX[d] = box.scrollLeft; rulerAt(d, si, ri, { id: d, tab: cur.tab, top: pg.scrollTop }); }, [el('b', '', nm[nm.length > 1 && nm[0].length > 4 ? 1 : 0]), el('small', '', x[1] === x[2] ? fy(x[1]) : fy(x[1]) + '–' + fy(x[2]))]);
        c.title = x[0]; c.style.left = l + 'px'; c.style.width = w + 'px'; tr.append(c); });
      row.append(el('div', 'gl', s.name), tr); inner.append(row); });
    box.append(inner); setTimeout(() => { box.scrollLeft = laneX[d] || 0; });
    return el('div', '', null, [el('p', 'note', `${S.map(s => s.name).join('、')}，每国一条线，从左到右是时间。左右滑动看各个时期，点一位君主，就能看他的生平和在位期间的大事。`), box]);
  }
  const VS = {}, LC = ['#c0394b', '#2f7d74', '#3b62a8', '#a0632a', '#7a52a6', '#2a8aa8', '#6f8a2a', '#b04a86', '#8a7420', '#4f6478', '#c0702e', '#3f8f5a', '#9a4040', '#5a5aa8', '#2f6f69', '#a85a5a', '#567d9a', '#7a6a3a', '#5f8f8f', '#8a4fa0'];
  const sjl = (d, k, st, a, b) => (k.sj || []).map(q => [nums(q.y)[0], q]).filter(([y, q]) => q.st === st && (a == null || (y >= a && y <= b))).sort((p, q) => p[0] - q[0]).map(([y, q]) => el('div', 'sm', null, [el('span', 'y', q.y + '年'), el('div', '', null, [el('b', '', q.t + '　'), ...tp(q.x, d)])]));
  function vlanes(d, k) {
    const st = VS[d] = VS[d] || { r: null, s: null }, box = el('div', 'vbox'), hd = el('div', 'vhd');
    let sy = 0; hd.addEventListener('scroll', () => { if (sy) return; sy = 1; box.scrollLeft = hd.scrollLeft; requestAnimationFrame(() => sy = 0); }, { passive: true }); box.addEventListener('scroll', () => { if (sy) return; sy = 1; hd.scrollLeft = box.scrollLeft; requestAnimationFrame(() => sy = 0); }, { passive: true });
    const wrap = el('div', 'vwrap', null, [el('p', 'note', '每国一条竖线，从上往下是时间，跟着书页往下滑。左右滑动看各国；点一位君主，展开他在位时的生平和大事，再点收起；点顶上的国名，展开这个国家的历史。'), hd, box]);
    const draw = (scrollTo) => {
      const [L0, L1] = k.par.range, S = laneStates(k).map(s => ({ ...s, r: s.r.map((x, i, a) => i && x[1] <= a[i - 1][1] ? Object.assign([x[0], a[i - 1][1] + .5, x[2]], { o: x }) : x) })), fy = y => y < 0 ? '前' + (-y) : '' + y, yr = (a, b) => a === b ? fy(a) : fy(a) + '–' + fy(b), SC = 3, PN = k.pn || {}, M = 72;
      const lo = Math.min(L0, ...S.map(s => s.r[0][1])), starts = new Set(); S.forEach(s => s.r.forEach(x => starts.add(Math.max(x[1], lo))));
      const bp = [...new Set([...starts, L1 + 1])].sort((p, q) => p - q), si = y => { let i = bp.findIndex(p => p > y); return (i < 0 ? bp.length : i) - 1; };
      const H = bp.slice(0, -1).map((p, i) => Math.max((bp[i + 1] - p) * SC, starts.has(p) ? M : 6));
      const of = k.par.of || {}, rows = []; if (st.s != null) rows.push('auto'); const S0 = 1;
      const R0 = st.r ? S[st.r[0]] && S[st.r[0]].r[st.r[1]] : null, R = R0 && R0.o ? R0.o : R0, pEnd = R0 ? Math.max(si(Math.max(R0[1], lo)), si(Math.min((() => { const nx = S[st.r[0]].r[st.r[1] + 1]; return nx && nx[1] <= R0[2] ? nx[1] - 1 : R0[2]; })(), L1))) : -1;
      const line = []; H.forEach((h, i) => { line[i] = rows.length + 1; rows.push(h + 'px'); if (i === pEnd) rows.push('auto'); }); line[H.length] = rows.length + 1;
      const PR = pEnd >= 0 ? line[pEnd] + 1 : 0, g = el('div', 'vg'); g.style.gridTemplateColumns = `48px repeat(${S.length}, minmax(108px, 1fr))`; g.style.gridTemplateRows = rows.join(' ');
      const at = (e, c, r1, r2) => { e.style.gridColumn = c; e.style.gridRow = `${r1} / ${r2}`; g.append(e); return e; };
      const hg = el('div', 'vg'); hg.style.gridTemplateColumns = g.style.gridTemplateColumns; hg.append(el('div', 'vh v0', ''));
      S.forEach((s, i) => { const c = LC[i % LC.length], h = btn('vh' + (st.s === i ? ' on' : ''), null, () => { st.s = st.s === i ? null : i; draw('s'); }, [el('b', '', s.name), el('i', '', st.s === i ? '收起' : '历史')]); h.style.setProperty('--c', c); hg.append(h); });
      let lastY = -1e9; H.forEach((h, i) => { const y = bp[i]; if (!Number.isInteger(y) || (!starts.has(y) && y % 10)) return; if (line[i] - lastY < 1 && false) return; const t = el('div', 'vy', fy(y)); at(t, '1', line[i], line[i] + 1); lastY = line[i]; });
      S.forEach((s, i) => { const c = String(i + 2), col = LC[i % LC.length], a = si(Math.max(s.r[0][1], lo)), b = si(Math.min(s.r[s.r.length - 1][2], L1));
        const vl = at(el('div', 'vl'), c, line[a], line[b + 1]); vl.style.setProperty('--c', col);
        s.r.forEach((x, ri) => { const nx = s.r[ri + 1], ee = Math.max(x[1], nx && nx[1] <= x[2] ? nx[1] - 1 : x[2]), s1 = si(Math.max(x[1], lo)), s2 = Math.max(s1, si(Math.min(ee, L1))), on = st.r && st.r[0] === i && st.r[1] === ri;
          const mk = (r1, r2, cont) => { if (r2 <= r1) return; const nm = cut(x[0]).split(' '), lb = nm.length > 1 && (nm[0].length <= 2 || nm[0].length > 4) ? nm[nm.length - 1] : nm[0], bb = btn('vb' + (on ? ' on' : '') + (cont ? ' ct' : ''), null, () => { st.r = on ? null : [i, ri]; draw(on ? null : 'r'); }, [el('b', '', null, zyAll([lb])), !cont && (PN[(x.o || x)[0]] || (nm.length > 1 && lb === nm[0] ? nm.slice(1).join(' ') : '')) && el('em', '', null, zyAll([PN[(x.o || x)[0]] || nm.slice(1).join(' ')])), el('small', '', cont ? '（续）' : (x.o || x)[3] || yr((x.o || x)[1], x[2]))]); bb.style.setProperty('--c', col); bb.title = x[0]; at(bb, c, r1, r2); };
          if (PR && line[s1] < PR && line[s2 + 1] > PR) { mk(line[s1], PR, 0); mk(PR + 1, line[s2 + 1], 1); } else mk(line[s1], line[s2 + 1], 0); }); });
      if (st.s != null) { const s = S[st.s], z = (k.zh || []).find(q => (q.g || q.t) === s.name), ev = k.events.filter(e => (of[e.id] || '').split(' ').includes(s.name));
        const p = at(el('div', 'vp', null, [el('h4', '', null, [s.name + '的历史 ', btn('vx', '收起', () => { st.s = null; draw(); })]), ...(z ? z.x.split('\n').map(t => P(t, d)) : []), el('p', 'vn', `${s.r.length}位君主：` + s.r.map(x => cut(x[0])).join('、')), ...(() => { const sl = sjl(d, k, s.name); return sl.length ? [el('h5', '', '纪事'), ...sl] : []; })(), ...(ev.length ? [el('h5', '', '书里有关的大事'), ...ev.map(e => node(d, e))] : [])]), '1 / -1', S0, S0 + 1);
        p.style.setProperty('--c', LC[st.s % LC.length]); }
      if (R) { const s = S[st.r[0]], nm = cut(R[0]), ki = k.rulers.findIndex(r => { const n = cut(r[1]).split('、')[0]; return n.length > 1 && nm.includes(n); }), B = ki >= 0 ? (k.bios || {})[k.rulers[ki][0] + '|' + k.rulers[ki][1]] : null, J = (k.jun || []).find(q => q.t === R[0]) || (k.jun || []).find(q => q.t === nm.split(' ')[0]), tx = (B && B.x) || (J && J.x) || '';
        const ev = k.events.filter(e => { const [p, q] = espan(k, e); const sts = (of[e.id] || '').split(' ').filter(Boolean); return p != null && p <= R[2] && (q == null ? p : q) >= R[1] && (sts.length ? sts.includes(s.name) : st.r[0] === 0); });
        const p = at(el('div', 'vp', null, [el('h4', '', null, [el('span', 'y', (R[3] || yr(R[1], R[2])) + '　' + s.name + '　'), ...zyAll([R[0]]), PN[R[0]] && el('span', 'pn2', null, zyAll(['（' + PN[R[0]] + '）'])), btn('vx', '收起', () => { st.r = null; draw(); })]), ...(tx ? tx.split('\n').map(t => P(t, d)) : [el('p', 'vn', '这位君主书里没有单独写生平。')]), ...(() => { const sl = sjl(d, k, s.name, R[1], R[2]); return [...(ev.length ? [el('h5', '', '在位时的大事'), ...ev.map(e => node(d, e))] : []), ...(sl.length ? [el('h5', '', s.name + '国纪事'), ...sl] : []), ...(!ev.length && !sl.length ? [el('p', 'vn', '他在位期间书里还没有' + s.name + '国的记事。')] : [])]; })()]), '1 / -1', PR, PR + 1);
        p.style.setProperty('--c', LC[st.r[0] % LC.length]); }
      const sl = box.scrollLeft; box.replaceChildren(g); hd.replaceChildren(hg); box.scrollLeft = sl; hd.scrollLeft = sl;
      const pn = scrollTo && g.querySelector('.vp'); if (pn) { pn.classList.add('in'); requestAnimationFrame(() => { pn.style.maxHeight = pn.scrollHeight + 40 + 'px'; const t = pn.getBoundingClientRect().top - pg.getBoundingClientRect().top; if (t > pg.clientHeight * .55 || t < 70) pg.scrollTo({ top: pg.scrollTop + t - 90, behavior: 'smooth' }); setTimeout(() => { pn.style.maxHeight = 'none'; }, 450); }); }
    };
    draw(); return wrap;
  }
  function rulerAt(d, si, ri, org) {
    const k = books[d], S = laneStates(k), s = S[si], x = s.r[ri], nm = cut(x[0]);
    const ki = k.rulers.findIndex(r => { const n = cut(r[1]).split('、')[0]; return n.length > 1 && nm.includes(n); });
    if (ki >= 0) return king(d, ki, org.top, org);
    const fy = y => y < 0 ? '前' + (-y) : '' + y, of = k.par.of || {}, J = (k.jun || []).find(q => q.t === nm.split(' ')[0]);
    const ev = k.events.filter(e => { const [p, q] = espan(k, e); const sts = (of[e.id] || '').split(' '); return p != null && p <= x[2] && (q == null ? p : q) >= x[1] && sts.includes(s.name); });
    const t = el('div', 'tl'); ev.forEach(e => t.append(node(d, e))); cur = { id: d, tab: 'ki' }; strip();
    const go = j => btn('', cut(s.r[j][0]), () => rulerAt(d, si, j, org));
    const tn = (SEC.find(z => z[0] === org.tab) || [])[1] || '时间轴';
    show(btn('bk', '← 回到' + tn, () => dynasty(org.id, org.tab, org.top)),
      el('div', 'kh', null, [el('span', 'y', (x[1] === x[2] ? fy(x[1]) : fy(x[1]) + '–' + fy(x[2])) + '　' + s.name), el('h2', '', null, zyAll([x[0]]))]),
      J ? el('div', 'tx', null, J.x.split('\n').map(p => P(p, d))) : el('p', 'note', '这位国君书里没有单独写生平，下面是他在位期间的大事。'),
      el('h3', '', '在位期间的大事'), ev.length ? t : el('p', 'note', '这一时期书里没有关于' + s.name + '的单列大事。'),
      el('div', 'nx', null, [ri ? go(ri - 1) : el('span'), ri < s.r.length - 1 ? go(ri + 1) : el('span')]));
    pg.scrollTop = 0;
  }
  function lanes(d, k) {
    const [L0, L1] = k.par.range, S = k.par.states.map(s => ({ ...s, r: (s.r || []).filter(x => x[2] >= L0 && x[1] <= L1) })), ref = S[0], cols = S.slice(1).filter(s => s.r.length), fy = y => y < 0 ? '前' + (-y) : '' + y, yr = (a, b) => a === b ? fy(a) : fy(a) + '–' + fy(b);
    const head = el('tr', '', null, [el('th', 'l0', ref.name), el('th', 'evc', '这时的大事'), ...cols.map(s => el('th', '', s.name))]);
    const rows = ref.r.map(([n, a, b], ri) => {
      const evs = k.events.filter(e => { const [s] = espan(k, e); return s != null && (ri ? s >= a : true) && (ri < ref.r.length - 1 ? s < ref.r[ri + 1][1] : true); });
      return el('tr', '', null, [
        el('td', 'l0', null, [el('span', 'y', yr(a, b)), el('div', 'nm', null, tp(n, d))]),
        el('td', 'evc', null, evs.length ? evs.map(e => btn('lk', e.t, () => { from = pg.scrollTop; event(d, e.id); })) : [el('span', 'no', '—')]),
        ...cols.map(s => { const v = (s.r || []).filter(x => x[1] <= b && x[2] >= a);
          return el('td', v.length ? '' : 'none', null, v.length ? v.map(x => el('div', 'cr' + (x[1] < a ? ' ct' : ''), null, [el('div', 'nm', null, tp(x[0], d)), el('span', 'y', yr(x[1], x[2]))])) : [el('span', 'no', '—')]); })]);
    });
    return el('div', '', null, [el('p', 'note', `每一行是${ref.name}的一位君主在位的时期，右边各列是同一时期各国在位的君主（灰色的是上一行已经在位的）。左右滑动看各国，点名字看简介。`),
      el('div', 'lanes', null, [el('table', '', null, [el('thead', '', null, [head]), el('tbody', '', null, rows)])])]);
  }
  function king(d, i, top, org) {
    if (!org) org = cur && cur.ev ? { id: cur.id, ev: cur.ev } : { id: (cur && cur.id) || d, tab: (cur && cur.tab) || 'ki', top: top == null ? 0 : top };
    const k = books[d], r = k.rulers[i], b = (k.bios || {})[r[0] + '|' + r[1]] || {}, [a, z] = reign(r); cur = { id: d, tab: 'ki' }; strip(); CY = a != null ? (a + (z == null ? a : z)) / 2 : null;
    const ev = b.e ? b.e.map(x => find(d, x)).filter(Boolean) : k.events.filter(e => { const [p, q] = espan(k, e); return p <= z && q >= a && (!b.st || !k.par || (k.par.of[e.id] || '').split(' ').includes(b.st)); });
    const t = el('div', 'tl'); ev.forEach(e => t.append(node(d, e)));
    const go = j => btn('', k.rulers[j][0] + '　' + k.rulers[j][1], () => king(d, j, top, org));
    const tn = org.ev ? '大事' : ((SEC.find(s => s[0] === org.tab) || [])[1] || '帝王');
    show(btn('bk', '← 回到' + (org.id !== d ? (list.find(q => q.id === org.id) || {}).name + '·' : '') + tn, () => org.ev ? event(org.id, org.ev) : dynasty(org.id, org.tab, org.top)),
      el('div', 'kh', null, [el('span', 'y', r[2]), el('h2', '', null, zyAll([r[0] + '　' + r[1]])), b.life && el('p', '', null, zyAll([b.life]))]),
      b.x ? el('div', 'tx', null, b.x.split('\n').map(p => P(p, d, ent(d, 'k', i)))) : el('p', 'note', '这位的生平还没写，先看看他在位时的大事。'),
      el('h3', '', '在位时的大事'), ev.length ? t : el('p', 'note', '这一时期没有单列的大事。'),
      el('div', 'nx', null, [i ? go(i - 1) : el('span'), i < k.rulers.length - 1 ? go(i + 1) : el('span')]));
  }
  const SEC = [['ev', '时间轴'], ['in', '总述'], ['zh', '诸侯'], ['xing', '兴亡'], ['par', '并列时间轴'], ['ki', '帝王'], ['guan', '官制'], ['gong', '后宫'], ['ren', '人物'], ['dian', '典故'], ['gua', '八卦'], ['fa', '发明']];
  const item = (q, i, d, tab) => { const me = tab === 'ren' ? ent(d, 'r', i) : []; { const y = tab === 'ren' ? yrs(q.m) : []; CY = y.length ? (y[0] + y[y.length - 1]) / 2 : null; } const c = el('article', 'it', null, [el('h4', '', null, [...zyAll([q.t]), q.m && el('small', '', q.m === '？' ? '生卒年不详' : q.m)].filter(Boolean)), ...q.x.split('\n').map(p => P(p, d, me)), q.q && el('p', 'qt', null, [...(q.dup ? [] : zyAll(['“' + q.q + '”'])), el('small', '', src(q.s))]), q.n && el('p', 'dn', null, [el('b', '', '存疑　'), ...zyAll([q.n])])]); c.dataset.i = i; return c; };
  const row = (d, e, sub) => btn('row', null, () => { from = pg.scrollTop; event(d, e.id); }, [el('span', 'y', e.y), el('span', '', null, [el('span', '', e.t), sub]), el('em', '', S.read[d + '/' + e.id] ? '看过' : '')]);
  // 同年：几国并立时，选一个年份，看各国谁在位、年号第几年、正发生什么
  const yr = {};
  function parallel(id, k) {
    const P = k.par, [lo, hi] = P.range, w = el('div', 'par'); yr[id] = yr[id] || P.start;
    const span = e => { const o = (P.sp || {})[e.id]; if (o) return o; const m = e.y.match(/\d+/g).map(Number); return [m[0], m[1] || m[0]]; };
    const nth = n => n === 1 ? '元年' : ['', '一', '二', '三', '四', '五', '六', '七', '八', '九'][Math.floor(n / 10)].replace(/^一$/, '') + (n >= 10 ? '十' : '') + ['', '一', '二', '三', '四', '五', '六', '七', '八', '九'][n % 10] + '年';
    const fy = y => (y < 0 ? '前' + (-y) : y) + '年', bc = lo < 0;
    const num = el('b', 'yy'), rg = el('input'), box = el('div', 'pe'), tbl = el('div', 'pt'), inp = el('input', 'pin');
    rg.type = 'range'; rg.min = lo; rg.max = hi; rg.setAttribute('aria-label', '拖动选年份');
    inp.type = 'number'; inp.inputMode = 'numeric'; inp.placeholder = bc ? '输入年份，如 632' : '输入年份'; inp.setAttribute('aria-label', '输入年份');
    const evs = k.events.filter(e => P.of[e.id]).map(e => [e, ...span(e)]).filter(([, a, b]) => b >= lo && a <= hi).sort((x, z) => x[1] - z[1]);
    const chips = el('div', 'pc', null, evs.map(([e, a]) => { const b = btn('', null, () => go(Math.max(lo, a))); b.append(el('b', '', fy(Math.max(lo, a)).replace('年', '')), el('span', '', e.t)); b.dataset.y = Math.max(lo, a); return b; }));
    const go = y => { yr[id] = y = Math.min(hi, Math.max(lo, y)); num.textContent = fy(y); rg.value = y;
      chips.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(+b.dataset.y === y))); { const c = [...chips.children].find(b => +b.dataset.y >= y) || chips.lastChild; if (c) requestAnimationFrame(() => { chips.scrollLeft = c.offsetLeft - chips.offsetLeft - 8; }); }
      const now = evs.filter(([, a, b]) => a <= y && y <= b).map(([e]) => e);
      box.replaceChildren(el('h4', '', '这一年前后正在发生'), ...(now.length ? now.map(e => btn('lk', e.t, () => { from = pg.scrollTop; event(id, e.id); })) : [el('p', 'q0', '书里没有正好落在这一年的大事，可以点上面的年份跳过去')]));
      const live = s => s.r.some(r => r[1] <= y && y <= r[2]), L = P.states.filter(live), R = P.states.filter(s => !live(s));
      const past = R.filter(s => y > Math.max(...s.r.map(r => r[2]))), yet = R.filter(s => !past.includes(s)), nm = a => a.map(s => s.name).join('、');
      tbl.replaceChildren(el('h4', '', '各国这一年是谁在位'), ...L.map(s => { const on = s.r.filter(r => r[1] <= y && y <= r[2]), nh = s.n.filter(n => n[1] <= y && y <= n[2]).map(n => n[0] + nth(y - n[1] + 1)).join('，改');
          const hot = now.some(e => (P.of[e.id] || '').split(' ').includes(s.name));
          return el('div', hot ? 'pr hot' : 'pr', null, [el('b', '', s.name), el('span', '', on.map(r => r[0]).join('，后为')), nh && el('small', '', nh)].filter(Boolean)); }),
        ...(R.length ? [el('p', 'po', [past.length && '已经灭亡：' + nm(past), yet.length && '还没有出现：' + nm(yet)].filter(Boolean).join('　'))] : [])); };
    rg.addEventListener('input', () => go(+rg.value));
    const jump = () => { const v = parseInt(inp.value, 10); if (!isNaN(v)) go(bc && v > 0 ? -v : v); };
    inp.addEventListener('keydown', ev => { if (ev.key === 'Enter') { jump(); inp.blur(); } });
    w.append(el('div', 'yc', null, [btn('', '◀ 前一年', () => go(yr[id] - 1)), num, btn('', '后一年 ▶', () => go(yr[id] + 1))]),
      el('div', 'pf', null, [inp, btn('', '跳到', jump)]), el('p', 'pl', '按大事跳年份（左右滑动）'), chips, rg, box, tbl);
    go(yr[id]); return w;
  }
  // 诸侯：春秋战国各国的概况，附国君和相关大事
  function lords(id, k) {
    const PA = k.par || { states: [], of: {} }, fy = y => (y < 0 ? '前' + (-y) : y);
    return [el('div', 'jump', null, k.zh.map((q, i) => btn('', q.t, () => { const a = pg.querySelector(`[data-i="${i}"]`); pg.scrollTop = a.offsetTop - 12; }))), ...k.zh.map((q, i) => {
      const c = item(q, i, id, 'zh'), st = PA.states.find(s => s.name === (q.g || q.t)), evs = k.events.filter(e => (PA.of[e.id] || '').split(' ').includes(q.g || q.t));
      if (st) { const d = el('details', 'zr'), J = k.jun || [], key = n => n.split(' ')[0].replace(/（.*?）/g, '');
        d.append(el('summary', '', '历代国君'), ...st.r.map(r => { const yy = el('small', '', r[1] === r[2] ? fy(r[1]) : fy(r[1]) + '–' + fy(r[2])), j = J.find(q => q.t === key(r[0]));
          if (!j) return el('p', '', null, [el('span', '', r[0]), yy]);
          const x = el('details', 'zj'); x.append(el('summary', '', null, [el('span', '', r[0]), yy]), ...j.x.split('\n').map(t => P(t, id, []))); return x; })); c.append(d); }
      if (evs.length) c.append(el('div', 'zl', null, [el('small', '', '书里有关的大事'), ...evs.map(e => btn('lk', e.t, () => { from = pg.scrollTop; event(id, e.id); }))]));
      return c; })];
  }
  function dynasty(id, tab = 'ev', top) {
    CY = null;
    const d = list.find(q => q.id === id), k = books[id]; cur = { id, tab }; strip(); const a = dyn.querySelector('[aria-current=true]'); if (a) dyn.scrollLeft = a.offsetLeft - dyn.clientWidth / 2 + a.offsetWidth / 2;
    if (!k) return show(el('h3', '', `${d.name}（${d.years}）`), el('p', '', '这一册还空着，没写呢。先看看写好的吧。'), el('div', 'rel', null, list.filter(q => books[q.id]).map(q => btn('', q.name, () => dynasty(q.id)))));
    const t = el('div', 'tabs', null, SEC.filter(([v]) => 'ev in ki'.includes(v) || v === 'par' && k.par && !LB.includes(id) || (k[v] || []).length).map(([v, n]) => { const b = btn('', n, () => dynasty(id, v, pg.scrollTop)); b.setAttribute('aria-pressed', String(v === tab)); return b; }));
    const body = tab === 'in' ? k.intro.map(p => P(p, id)).concat(el('h3', '', '二娘的衣裳'), el('div', 'suits', null, k.dresses.map(q => el('div', '', null, [doll(q.img, 1), el('p', '', null, [el('b', '', q.name + '　'), q.note])]))))
      : tab === 'ki' ? [el('div', 'kings', null, k.rulers.map((r, i) => btn('', null, () => king(id, i, pg.scrollTop), [el('b', '', r[0]), el('span', '', r[1]), el('span', '', r[2]), el('i', '', '›')])))]
      : tab === 'par' ? [vlanes(id, k)]
      : tab === 'zh' ? lords(id, k)
      : k[tab] ? [k[tab].length > 6 && el('div', 'jump', null, k[tab].map((q, i) => btn('', q.t, () => { const a = pg.querySelector(`[data-i="${i}"]`); pg.scrollTop = a.offsetTop - 12; }))), ...k[tab].map((q, i) => item(q, i, id, tab))].filter(Boolean)
      : [k.par && LB.includes(id) ? vlanes(id, k) : timeline(id, k)];
    show(el('div', 'hero', null, [el('div', '', null, [el('h2', k.name.length > 3 ? 'lg4' : '', k.name), el('p', 'yr', k.years), el('p', '', `${k.events.length}件大事，看过${seenN(id)}件`)]), el('div', 'cap', null, [tab !== 'ev' ? reader(suit(id).img, phone() ? 1 : 1.25) : doll(suit(id).img, phone() ? 1 : 1.25, () => { wear[id] = ((wear[id] || 0) + 1) % k.dresses.length; dynasty(id, tab, pg.scrollTop); }), el('span', '', suit(id).name + '装' + (tab === 'ev' && k.dresses.length > 1 ? ' · 点她换' : ''))])]), t, body);
    if (top != null) pg.scrollTop = top;
    const on = pg.querySelector('.tabs [aria-pressed=true]'); if (on) on.parentNode.scrollLeft = on.offsetLeft - 60;
  }
  function event(d, id) {
    const e = find(d, id), k = books[d]; if (!e) return dynasty(d); const all = k.events, i = all.indexOf(e); { const y = espan(k, e); CY = y[0] == null ? null : (y[0] + y[1]) / 2; } const ft = cur && cur.id === d ? cur.ev ? cur.ft : cur.tab : 'ev'; cur = { id: d, ev: id, ft }; strip(); S.read[d + '/' + id] = 1; save();
    const go = q => btn('', `${q.y}　${q.t}`, () => event(d, q.id)), top = from;
    const dl = el('div', 'tx'); [['起因', e.a], ['经过', e.b], ['结果', e.c], ['影响', e.d]].forEach(([a, b]) => dl.append(el('h3', '', null, zyAll([a])), ...b.split('\n').map(p => P(p, d))));
    const doubt = e.n && el('div', 'doubt', null, [el('b', '', '存疑与补充　'), e.n]);
    const rel = e.l.map(q => find(d, q)).filter(Boolean);
    show(btn('bk', '← 回到' + (inp.value ? '搜索' : k.name), () => inp.value ? search() : dynasty(d, ft === 'par' ? 'par' : 'ev', top)),
      el('div', 'ev', null, [el('div', '', null, [el('span', 'y', e.y), el('h2', '', null, zyAll([e.t]))]), reader(suit(d, e.era, e.id).img, phone() ? .67 : 1)]),
      dl,
      el('blockquote', '', null, [...zyAll([e.q]), el('footer', '', src(e.s.slice(0, 1)) + (e.s.length > 1 ? '；另参 ' + src(e.s.slice(1)) : ''))]),
      doubt, rel.length && [el('h3', '', '前后牵连'), el('div', 'rel', null, rel.map(go))],
      el('div', 'nx', null, [i ? go(all[i - 1]) : el('span'), i < all.length - 1 ? go(all[i + 1]) : el('span')]));
  }
  function search() {
    const q = inp.value.trim(); if (!q) return dynasty((cur && cur.id) || 'tang'); const ks = q.split(/\s+/), hits = [];
    for (const { d, e } of every()) { const f = [e.t, e.a, e.b, e.c, e.d, e.q, e.n], t = e.y + f.join('\n'); if (!ks.every(k => t.includes(k))) continue; const p = f.slice(1).find(v => v.includes(ks[0])); let s = null; if (p) { const i = p.indexOf(ks[0]), a = Math.max(0, i - 12); s = el('small', '', (a ? '…' : '') + p.slice(a, i)); s.append(el('mark', '', ks[0]), p.slice(i + ks[0].length, i + 26) + '…'); } hits.push([e.t.includes(ks[0]) || e.y.includes(ks[0]) ? 0 : 1, row(d, e, s)]); }
    for (const id in books) { const k = books[id], nm = list.find(q => q.id === id).name; for (const [v, n] of SEC.filter(v => !'ev in ki par'.includes(v[0]))) (k[v] || []).forEach((q, i) => { const t = [q.t, q.m, q.x, q.q, q.n].join('\n'); if (!ks.every(z => t.includes(z))) return; hits.push([q.t.includes(ks[0]) ? 0 : 2, btn('row', null, () => { dynasty(id, v); const a = pg.querySelector(`[data-i="${i}"]`); if (a) { pg.scrollTop = a.offsetTop - 12; a.classList.add('hl'); } }, [el('span', 'y', nm + '·' + n), el('span', '', null, [el('span', '', q.t), el('small', '', q.x.slice(0, 38) + '…')]), el('em')])]); }); }
    cur = { id: (cur || {}).id }; hits.sort((a, b) => a[0] - b[0]);
    show(el('h3', '', hits.length ? `找到${hits.length}件` : '没找着'), hits.length ? hits.map(v => v[1]) : el('p', '', `书里没有“${q}”。换个人名、地名或年份试试。目前写了${list.filter(d => books[d.id]).map(d => d.name).join('、')}。`));
  }
  function settings() {
    const ck = (k, t) => { const i = el('input'); i.type = 'checkbox'; i.checked = S[k]; i.addEventListener('change', () => api.set(k, i.checked)); return el('label', '', t, [i]); };
    const seg = (t, k, a) => el('div', 'ln', t, [el('div', '', null, a.map(([n, v]) => { const b = btn('', n, () => { S[k] = v; save(); size(); paint(); settings(); }); b.setAttribute('aria-pressed', String(S[k] === v)); return b; }))]);
    show(btn('bk', '← 回到书里', () => dynasty((cur && cur.id) || 'tang')), el('div', 'set', null, [ck('show', '让二娘出来走动'), ck('walk', '许她走来走去'), ck('wait', '等消息时讲史'), ck('idle', '平时也念叨'), seg('日常装扮', 'modern', [['锦小姐', true], ['二娘（古装）', false]]), seg('锦小姐待机', 'lounge', [['窝沙发', 'sofa'], ['站着', 'stand']]), seg('个头', 'size', [['自动', 0], ['小', 1], ['中', 1.5], ['大', 2]]), seg('书页', 'night', [['自动', null], ['白天', false], ['夜里', true]]), seg('生僻字注音', 'zy', [['开', true], ['关', false]])]),
      el('p', 'note', '凡标了出处的引文，都逐字对过所列史书的电子本。白话叙述照史书和通行说法写成；没有引文的条目、“存疑”里的后人看法，没有逐条核对原书。'));
  }
  function open(d, id) {
    if (!back) {
      hush(); paint(); inp = el('input'); inp.type = 'search'; inp.placeholder = '搜人名、事件、年份'; inp.setAttribute('aria-label', '搜史书'); let c = 0; inp.addEventListener('input', () => { clearTimeout(c); c = setTimeout(search, 200); });
      const gear = btn('', '设置', settings), x = btn('', '合上', close); dyn = el('nav', 'dyn'); dyn.setAttribute('aria-label', '朝代'); pg = el('div', 'pg');
      const win = el('div', 'win', null, [el('div', 'top', null, [phone() ? null : el('b', '', '二娘的史书'), inp, gear, x]), dyn, pg]); win.setAttribute('role', 'dialog'); win.setAttribute('aria-label', '二娘的史书');
      const tb = win.firstChild, rz = el('div', 'rz'); rz.title = '拖动改变大小'; win.append(rz);
      const place = () => { const w = S.win; if (!w) { win.style.cssText = ''; win.classList.remove('fw'); return; } const vw = innerWidth, vh = innerHeight; w.w = Math.min(Math.max(w.w, 320), vw); w.h = Math.min(Math.max(w.h, 320), vh); w.x = Math.min(Math.max(w.x, 0), vw - Math.min(w.w, 120)); w.y = Math.min(Math.max(w.y, 0), vh - 48); win.classList.add('fw'); Object.assign(win.style, { position: 'fixed', left: w.x + 'px', top: w.y + 'px', width: w.w + 'px', height: w.h + 'px', margin: '0' }); };
      const grab = (e, fn) => { if (e.button > 0) return; const r = win.getBoundingClientRect(); if (!S.win) S.win = { x: r.left, y: r.top, w: r.width, h: r.height }; const o = { ...S.win, px: e.clientX, py: e.clientY }; e.preventDefault();
        const mv = ev => { fn(o, ev.clientX - o.px, ev.clientY - o.py); place(); }, up = () => { removeEventListener('pointermove', mv); removeEventListener('pointerup', up); save(); }; addEventListener('pointermove', mv); addEventListener('pointerup', up); };
      tb.addEventListener('pointerdown', e => { if (e.target.closest('button,input,a')) return; grab(e, (o, dx, dy) => { S.win.x = o.x + dx; S.win.y = o.y + dy; }); });
      rz.addEventListener('pointerdown', e => grab(e, (o, dx, dy) => { S.win.w = o.w + dx; S.win.h = o.h + dy; }));
      tb.addEventListener('dblclick', e => { if (e.target.closest('button,input')) return; S.win = null; save(); place(); });
      tb.title = '按住这里拖动窗口，双击恢复默认大小'; place(); addEventListener('resize', () => S.win && place());
      back = el('div', 'back', null, [win]); back.addEventListener('pointerdown', e => { if (pop && !pop.contains(e.target) && !e.target.closest('.pn')) unpop(); if (e.target === back) close(); }); pg.addEventListener('scroll', () => { if (pop) unpop(); }, { passive: true }); R.append(back); if (off()) host.style.display = '', box.hidden = true;
    }
    id ? event(d, id) : cur && cur.ev ? event(cur.id, cur.ev) : dynasty((cur && cur.id) || 'tang');
  }
  function close() { unpop(); if (!back) return; timers.forEach(clearInterval); timers = []; back.remove(); back = null; if (cur && !cur.ev && !books[cur.id]) cur = null; visible(); }

  // —— 出不出来
  const rival = () => o.yieldTo && D.getElementById(o.yieldTo);
  function visible() { const on = S.show && !rival(); box.hidden = !on; if (!on) hush(); }
  if (o.yieldTo) new MutationObserver(visible).observe(D.body, { childList: true });
  ['keydown', 'keyup', 'keypress', 'touchstart', 'touchmove', 'touchend', 'mousedown', 'mouseup', 'click', 'pointerdown', 'contextmenu'].forEach(t => host.addEventListener(t, e => { if (t === 'keydown' && e.key === 'Escape') close(); e.stopPropagation(); }, { passive: true }));
  ['pointerdown', 'keydown', 'wheel', 'touchstart'].forEach(t => addEventListener(t, e => { poke = Date.now(); if (t === 'keydown' && e.key === 'Escape' && back) close(); }, { passive: true, capture: true }));
  addEventListener('resize', () => { size(); put(x, Math.min(y, ground())); });

  const api = {
    open, close, get: k => S[k], onChange: f => subs.push(f),
    set(k, v) { S[k] = v; save(); visible(); if (k === 'idle' && !v && !waiting) hush(); if (k === 'wait' && !v && waiting) { hush(); idleAgain(); } subs.forEach(f => f(k, v)); },
    waiting(v) { if (v === waiting) return; waiting = v; if (!S.wait || box.hidden) return; hush(); if (v) { if (!drag) run(tell); } else if (!drag) idleAgain(); },
  };
  size(); put(Math.max(0, innerWidth - w * 1.1), ground()); visible(); paint();
  run(async () => { loop('wave', [0, 1], 230); if (!box.hidden) talk(S.modern ? '来了？锦小姐在这儿，点我。' : '来了？点我翻书。'); await nap(1900); await rest(1500); });
  return api;
}
