export const styles=`
body:has(.film){overflow:hidden;overscroll-behavior:none}
body:has(.film) header{display:none}
main.film{
 --margin:clamp(24px,3.8vw,82px);--paper:#f5f5f1;--ink:#222724;
 display:block;position:relative;isolation:isolate;overflow:hidden;
 width:100%;height:100dvh;background:radial-gradient(ellipse at 68% 40%,#fff 0%,#f6f6f2 54%,#edeee9 100%);
 color:var(--ink);touch-action:none;user-select:none
}
.film [hidden]{display:none!important}
.film-world,.film-world canvas,.film-line{position:absolute;inset:0;width:100%;height:100%;display:block}
.film-world{cursor:grab}
.film-world:active{cursor:grabbing}
.film-world:after{content:'';position:absolute;inset:0;pointer-events:none;
 background:linear-gradient(to right,#f3f4ef 0%,#f3f4efed 21%,#f3f4ef00 38%),linear-gradient(to top,#f3f4ef 0%,#f3f4efea 10%,#f3f4ef00 21%)}
.film-top,.film-nav,.film-index,.film-hint,.film-controls,.film-parts,.film-nav a{display:flex;align-items:center}
.film-top,.film-bottom{position:absolute;left:var(--margin);right:var(--margin)}
.film-top{top:clamp(16px,3.7vh,46px);gap:22px}
.film-name{border-left:1px solid #cdd1cb;padding-left:22px;font-size:16px;font-weight:520;letter-spacing:-.03em}
.film-nav{margin-left:auto;gap:9px}
.film-nav button,.film-nav a,.film-camera{color:inherit;text-decoration:none;background:#fffffff2;border:1px solid #2435211b;box-shadow:0 2px 6px #32311a08;border-radius:22px}
.film-nav button,.film-nav a{font-size:14px;gap:9px;padding:0 17px;font-weight:540;height:43px;justify-content:center}
.film-nav button:not(:has(span)){padding:0;width:43px}
.film-nav button:hover,.film-nav a:hover,.film-controls button:hover,.film-camera button:hover{background:#e2e5df}
.film-copy{position:absolute;pointer-events:none;left:var(--margin);top:29%;width:26.8%;max-width:455px}
.film-index{font-weight:620;font-size:clamp(12px,.96vw,16px);text-transform:uppercase;letter-spacing:.08em;gap:13px;color:#686e65}
.film-index b{color:#c84b1a;font-weight:720;letter-spacing:.04em}
.film-index em{height:1px;width:28px;background:#a6aaa2}
.film h1{font-size:clamp(33px,3.65vw,78px);font-weight:670;letter-spacing:-.048em;line-height:1.04;margin:21px 0 22px;max-width:100%;text-wrap:balance;overflow-wrap:break-word}
.film-copy p{font-size:clamp(16px,1.3vw,24px);letter-spacing:-.021em;line-height:1.52;color:#535951;margin:0;text-wrap:pretty;max-width:21em}
.film-hint{margin-top:42px;gap:10px;font-size:14px;font-weight:520;color:#343a36}
.film-hint strong{display:none}
.film-hint svg:first-child{width:24px;height:26px;stroke:var(--orange)}
.film-hint svg:last-child{width:16px}
.film-line,.film-pin{pointer-events:none;z-index:1}
.film-line path{stroke:#5f574c;stroke-width:1.2;fill:none}
.film-line circle{fill:#f16524;stroke:white;stroke-width:2}
.film-pin{position:absolute;left:0;top:0;padding:8px 13px;background:#fffffffa;box-shadow:0 1px 5px #34230515,0 4px 22px #30240c0f;border-radius:8px;font-size:14px;letter-spacing:-.02em;font-weight:570}
.film-camera{position:absolute;right:var(--margin);bottom:19%;display:grid;padding:3px;z-index:2}
.film-camera button{width:37px;height:39px;border-radius:50%}
.film-bottom{bottom:clamp(17px,3.6vh,52px);z-index:2}
.film-track{height:32px;position:relative;display:flex;align-items:center}
.film-track input,.film-bars,.film-cursor{width:100%;position:absolute;margin:0}
.film-track input{opacity:0;cursor:pointer;height:100%;touch-action:none}
.film-track:has(input:focus-visible) .film-bars{outline:2px solid #c95124;outline-offset:5px}
.film-bars{display:flex;gap:4px;height:5px}
.film-bars i{border-radius:1.5px;background:linear-gradient(to right,var(--orange) var(--filled),#c5c9c1 var(--filled))}
.film-cursor{width:14px;height:14px;border-radius:50%;background:var(--orange);left:var(--pos);transform:translateX(-50%);box-shadow:0 0 0 2px white}
.film-track output{position:absolute;bottom:100%;transform:translateX(-50%);left:0;width:max-content;max-width:280px;background:#282c29;color:white;border-radius:8px;padding:7px 12px;font-size:13px;pointer-events:none}
.film-controls{gap:7px;margin-top:8px}
.film-controls button{height:42px;min-width:40px;border-radius:24px}
.film-controls [data-film=play]{background:var(--ink);color:white;width:51px;height:51px;flex-shrink:0}
.film-controls [data-film=play]:hover{background:#424943}
.film-controls [data-film=play] svg{width:21px;height:21px}
.film-controls [data-state=play] svg,.film-controls [data-state=pause] svg{fill:currentColor}
.film-controls [data-state=play] svg{margin-left:3px}
.film-controls [data-film=speed]{font-weight:650;min-width:50px}
.film-controls button:disabled{opacity:.32;cursor:default}
.film-clock{color:#747970;word-spacing:3px;font-size:14px;letter-spacing:0;font-variant-numeric:tabular-nums;margin-left:10px}
.film-clock b{color:var(--ink);font-weight:560}
.film-parts{margin:auto;gap:clamp(2px,1.16vw,27px)}
.film-parts button{font-size:clamp(12px,1vw,17px);font-weight:520;padding:0 10px;color:#686d66;gap:7px}
.film-parts button.active{color:#bd4519}
.film-parts .active i{width:6px;height:6px;background:var(--orange);border-radius:50%}
.film-menu time{margin-left:auto;font-size:13px;font-variant-numeric:tabular-nums;color:#747970}
.film-menu a{display:flex;gap:12px;align-items:center;color:inherit;text-decoration:none}
.film-error{position:absolute;top:35%;left:45%;max-width:300px;padding:20px;z-index:2}
.film-error a{display:block;color:#b24c23}
.film-clean .film-top,.film-clean .film-camera{display:none}
@media(max-width:1110px){
 .film-parts{display:none}.film-clock{margin-right:auto}.film-copy{width:28%}
}
@media(max-width:820px) and (orientation:portrait),(max-aspect-ratio:1/1){
 main.film{--margin:5vw;background:linear-gradient(#f5f5f1,#fbfbf9 52%,#f1f2ec)}
 .film-world{inset:28% 0 15%;height:auto}
 .film-world:after{background:linear-gradient(to bottom,#f7f7f4,transparent 9%,transparent 90%,#f3f4ef)}
 .film-top{gap:10px;top:14px}
 .film-nav{gap:6px}.film-nav button,.film-nav a,.film-nav button:not(:has(span)){padding:0;width:37px;height:37px}
 .film-top .logo{font-size:21px;gap:6px}.film-top .logo svg{width:30px}
 .film-name,.film-nav span{display:none}
 .film-copy{top:10%;width:90%;max-width:none}
 .film-index{font-size:11px;gap:10px}
 .film-copy h1{font-size:clamp(26px,6.6vw,45px);margin:10px 0;letter-spacing:-.045em}
 .film-copy p{font-size:clamp(14px,3.65vw,20px);max-width:34em;line-height:1.4}
 .film-hint{margin-top:11px;font-size:13px;gap:6px;color:#bc491a}
 .film-hint strong{display:inline;font-weight:570}
 .film-hint span,.film-hint svg:first-child{display:none}
 .film-hint svg:last-child{transform:rotate(180deg)}
 .film-camera{bottom:14%;display:flex;padding:1px}
 .film-camera button{height:33px;width:34px}
 .film-camera svg{width:16px}
 .film-bottom{bottom:max(13px,env(safe-area-inset-bottom))}
 .film-controls{gap:2px;margin-top:2px}
 .film-controls button{min-width:34px;height:38px}
 .film-controls [data-film=play]{height:43px;width:43px}
 .film-controls [data-film=speed]{min-width:34px}
 .film-clock{font-size:12px;word-spacing:0;margin-left:4px}
 .film-bars{gap:2px;height:4px}
 .film-pin{font-size:12px;padding:5px 8px}
 .film-error{left:10%;top:12%}
}
@media(max-width:370px){.film-controls [data-film=restart]{display:none}}
@media(max-height:700px) and (orientation:portrait){
 .film-camera{bottom:16%}.film-world{inset:33% 0 19%}.film-copy h1{margin:5px 0}.film-hint{margin-top:5px}
}
@media(max-height:540px) and (orientation:landscape){
 .film-top{top:9px}.film-bottom{bottom:6px}.film-copy{top:23%}
 .film-nav span,.film-name,.film-camera,.film-hint,.film-parts{display:none}
 .film-nav button,.film-nav a,.film-nav button:not(:has(span)){height:34px;width:34px;padding:0}
 .film-controls{margin-top:0}.film-controls button,.film-controls [data-film=play]{height:35px;min-width:35px;width:35px}
 .film-clock{margin-right:auto}.film-copy h1{font-size:clamp(20px,3.5vw,31px);margin:7px 0}
 .film-copy p{font-size:13px;line-height:1.34}.film-index{font-size:10px;gap:4px}
 .film-track{height:22px}.film-index em{width:13px}
}
.film-copy{top:23%}
.film-spec:empty{display:none}
.film-spec{display:grid;gap:4px;padding-left:13px;border-left:3px solid var(--orange);margin-top:19px;font-size:clamp(14px,1.08vw,19px)}
.film-spec b{font-weight:620}.film-spec span{color:#454b48}
.film-check{pointer-events:auto;display:grid;justify-items:start;text-align:left;white-space:normal;gap:4px;font-size:clamp(12px,.97vw,16px);color:#545e56;margin-top:22px;line-height:1.4}
.film-check b{color:#af431b;font-weight:650}.film-check:hover b{text-decoration:underline}
.film-hint{margin-top:23px}
.film-nav [data-film=kit]{color:#fff;background:#252b28}
.film-nav [data-film=kit]:hover{background:#46524c}
.kit-menu{width:min(94vw,650px)}
.kit-files{display:flex;gap:8px;flex-wrap:wrap;margin-top:14px}
.kit-files .kit-zip{border:1px solid #d5dad6;padding:9px 13px;border-radius:22px;font-size:14px}
.kit-files a:hover{opacity:.78}
.kit-menu .kit-pdf{display:inline-flex;padding:10px 14px;background:#24302a;color:#fff;border-radius:22px;font-size:14px}.kit-note{padding:14px 16px;background:#fff2e8;border-left:3px solid #d66126;line-height:1.55;font-size:15px}
.kit-menu .kit-links{display:grid;gap:3px;margin-top:12px}
.kit-menu .kit-links a,.kit-menu td button{font-size:14px;color:#a33f19;white-space:normal;text-align:left}
.kit-shots button{width:100%;display:grid;grid-template-columns:24px 1fr auto;justify-items:start;text-align:left;white-space:normal;padding:11px 4px;border-bottom:1px solid #dde1de}
.kit-shots button:hover{background:#fff1e9}.kit-shots b{font-weight:570}.kit-shots small{color:#b6451d}.kit-shots span{font-size:12px;color:#656965}
.kit-menu table{width:100%;text-align:left;font-size:14px}.kit-menu td,.kit-menu th{padding:6px 3px}
.kit-dl{display:flex;gap:7px;flex-wrap:wrap}.kit-dl button{background:#272c28;color:white;padding:10px 15px;border-radius:22px}
@media(min-width:821px) and (max-width:1070px){.film-nav span{display:none}.film-nav button,.film-nav a{padding:0;width:42px}}
@media(max-height:700px){.film-copy{top:18%}.film-check span{display:none}.film-check,.film-hint,.film-spec{margin-top:12px}}
@media(max-width:820px) and (orientation:portrait),(max-aspect-ratio:1/1){
 .film-copy{top:10%}.film-check{margin:0;position:absolute;right:0;top:0;font-size:11px}.film-check span{display:none}
 .film-spec{margin-top:8px;font-size:12px;gap:0;line-height:1.4}
 .film.sample .film-world{inset:34% 0 15%}
 .film-hint{margin-top:8px}
 .kit-shots button{grid-template-columns:22px 1fr;gap:3px}.kit-shots span{grid-column:2}
}
@media(max-width:370px){.film-nav{gap:4px}.film-nav button,.film-nav a,.film-nav button:not(:has(span)){width:31px;height:31px}.film-top .logo{font-size:18px}}
@media(max-height:700px) and (orientation:portrait){.film.sample .film-world{inset:40% 0 19%}.film-spec{font-size:11px;margin-top:4px}}
@media(max-height:540px) and (orientation:landscape){
 .film-copy{top:19%}.film-check{margin-top:5px;font-size:11px}.film-spec{font-size:11px;margin-top:6px}.film-nav button,.film-nav a{width:34px;padding:0}
}
`
