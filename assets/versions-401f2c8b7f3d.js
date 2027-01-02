"use strict";(()=>{var d=`:host{all:initial;color-scheme:dark;touch-action:pan-y}
*{box-sizing:border-box;touch-action:pan-y}
dialog{
  --accent:#eaff39;
  color:#f6f9fc;background:#101821;border:1px solid #43505c;border-radius:18px;
  margin:auto;padding:0;width:min(550px,94vw);max-width:94vw;
  height:min(650px,92vh);height:min(650px,92dvh);max-height:none;overflow:hidden;
  font:600 14px/1.45 -apple-system,BlinkMacSystemFont,'Apple SD Gothic Neo',Arial,sans-serif;
  box-shadow:0 20px 96px #000a;word-break:keep-all;
}
dialog[open]{display:grid;grid-template-rows:auto auto minmax(0,1fr) auto}
dialog::backdrop{background:#040b14bd;backdrop-filter:blur(5px)}
a,button{color:inherit;text-decoration:none;cursor:pointer;-webkit-tap-highlight-color:transparent}
a:focus-visible,button:focus-visible{outline:2px solid #edff39;outline-offset:-3px}
header,footer,nav,nav a,h2{display:flex;align-items:center}
header,footer{gap:16px;padding:14px 20px}
header{border-bottom:1px solid #303e49}
h1,h2{margin:0;color:white}
h1{font-size:22px;letter-spacing:-.04em}
header span{margin-left:auto;font-size:12px;color:#a8bac9}
header b{color:var(--accent)}
button{width:36px;height:36px;border-radius:50%;background:#24303d;border:0;font:24px Arial}
button:hover{background:#394b5e}
section{padding:16px 20px 18px;background:linear-gradient(114deg,#223142,#14212d)}
h2{gap:12px;font-size:15px}
small{font-size:12px;color:#b8cad9;font-weight:500}
nav{gap:10px;margin-top:10px}
nav a{flex:1;justify-content:center;gap:9px;padding:13px 5px;border-radius:9px;border:1px solid #728396}
nav a:last-child{background:var(--accent);color:#101821;border-color:transparent}
nav a:hover{border-color:white;box-shadow:inset 0 0 0 1px white}
nav i{font:18px Arial}
.list{overflow:auto;overscroll-behavior:contain;scrollbar-color:#526477 #101821;scrollbar-width:thin}
.list a{display:grid;grid-template-columns:86px 1fr auto;align-items:center;gap:10px;min-height:50px;padding:10px 20px;border-bottom:1px solid #273441;color:#d6e1ec;font-size:13px}
b{font:800 14px Arial;font-variant-numeric:tabular-nums}
.list b{color:white}
.list a:hover{background:#213141}
.list [aria-current]{background:#dffc3410;box-shadow:inset 3px 0 var(--accent)}
.list [aria-current] b,.list [aria-current] em,.list a:first-child em{color:var(--accent)}
em{font:600 12px Arial;color:#adbdcb}
footer{justify-content:space-between;color:#aec1d2;font-size:12px;border-top:1px solid #3e4e5c}
footer a{color:#fff;flex-shrink:0;padding:6px 0}
@media(max-width:460px){
  header,footer{gap:8px;padding:10px 12px}
  header span{font-size:11px}
  h1{font-size:19px}h2{gap:7px;font-size:14px}small{font-size:10px}
  section{padding:12px}
  nav a{gap:5px;font-size:12px}nav i{display:none}
  .list a{padding:9px 12px;font-size:12px;grid-template-columns:62px 1fr auto;gap:6px}
  b{font-size:13px}em,footer{font-size:11px}
}
@media(max-height:530px){
  dialog{height:96vh;height:96dvh;width:min(650px,94vw);border-radius:12px}
  header,footer{padding:5px 14px}h1{font-size:18px}
  section{padding:8px 14px;display:flex;align-items:center;gap:10px}
  h2{display:block;font-size:13px}small{display:block;font-size:10px}
  nav{flex:1;margin:0;gap:7px}nav a{padding:9px 4px;gap:6px;font-size:12px}
  .list a{min-height:42px;padding:7px 14px}footer{font-size:11px}
}
`;var r=document.currentScript.dataset.versions.split(","),s=r[0],x=r[r.length-1],y={"0.10.2":"\uCCAB \uACF5\uAC1C\uD310 \xB7 \uCD94\uCC9C \uC8FC\uD589\uC120","0.11.1":"\uBAA8\uBC14\uC77C \uB4DC\uB798\uADF8 \uC870\uD5A5\uACFC \uD398\uB2EC","0.13.0":"\uC0C1\uD558\uC774\uC640 8\uAC1C \uC11C\uD0B7 \uBC30\uACBD","0.13.5":"\uBD80\uBD84 \uD398\uB2EC \uC785\uB825\uACFC \uD134\uC778","0.13.6":"\uC57C\uC2A4\uB9C8\uB9AC\uB098\uC640 \uC2F1\uAC00\uD3EC\uB974 \uC57C\uACBD","0.15.0":"\uC2E0\uADDC \uD0C0\uC774\uC5B4 \uBB3C\uB9AC\uC640 \uD074\uB798\uC2DD \uC120\uD0DD","0.15.1":"\uC8FC\uD589 \uC9C4\uB2E8\uACFC \uD0A4\uBCF4\uB4DC \uC785\uB825","0.16.0":"911 GT3\uC640 \uC218\uD3C9\uB300\uD5A5 6\uAE30\uD1B5 \uC0AC\uC6B4\uB4DC","0.19.0":"10\uAC1C \uC11C\uD0B7 \uC2A4\uD504\uB9B0\uD2B8\uC640 \uC6B0\uCC9C \uB808\uC774\uC2A4","0.19.1":"\uCC28\uACE0\uC640 \uC2A4\uD504\uB9B0\uD2B8 \uB85C\uB529 \uD654\uBA74","0.20.1":"\uC2A4\uD0E0\uB529 \uC2A4\uD0C0\uD2B8\uC640 \uD2B8\uB808\uC77C \uBE0C\uB808\uC774\uD0B9","0.20.2":"\uAD00\uC804 \uCE74\uBA54\uB77C\uC640 \uB808\uC774\uC2A4 \uC2E0\uD638","0.21.0":"AI \uB808\uC774\uC2F1 \uB77C\uC778\uACFC \uC5D4\uC9C4 \uBE0C\uB808\uC774\uD06C","0.22.0":"\uC11C\uC2A4\uD39C\uC158\uACFC \uCDA9\uB3CC \uAC10\uC9C0","0.23.1":"\uD0C0\uC774\uC5B4 \uC628\uB3C4\xB7\uB9C8\uBAA8\uC640 \uC815\uC9C0 \uCD9C\uBC1C","0.24.0":"AI \uC81C\uB3D9\uACFC \uD0A4\uBCF4\uB4DC \uC870\uD5A5 \uBCF4\uC870","0.25.0":"\uC0C1\uD558\uC774 \uAC1C\uB7EC\uC9C0\uC640 \uD0C0\uC774\uC5B4 5\uC885","0.26.0":"9\uAC1C \uC11C\uD0B7 \uD48D\uACBD\uACFC \uBC84\uC804 \uC120\uD0DD","0.27.0":"\uC11C\uD0B7\uBCC4 \uC544\uC2A4\uD314\uD2B8\uC640 \uBE5B \uD45C\uD604","0.28.0":"\uAC00\uC18D\uACFC \uC81C\uB3D9 \uB3D9\uC2DC \uC870\uC791","0.29.0":"\uB808\uB4DC\uBD88\uB9C1 \uD48D\uACBD\uACFC \uC6B0\uCC9C \uCF55\uD54F","0.30.0":"10\uAC1C \uC11C\uD0B7\uC758 \uD48D\uACBD\uACFC \uC790\uC774\uB85C \uC870\uD5A5","0.31.0":"\uC2E4\uCE21 \uC9C0\uD615\uACFC \uBE57\uC904\uAE30, \uC18D\uB3C4 \uAC10\uC751\uD615 \uC870\uD5A5","0.31.1":"\uC0C1\uD558\uC774 \uB0A0\uAC1C\uC640 \uC2A4\uC988\uCE74 \uAD00\uB78C\uCC28, \uD3ED\uC6B0 \uAD6C\uB984","0.32.0":"\uC57C\uAC04 \uC870\uBA85\uACFC \uC6B0\uCC9C \uD6A8\uACFC, \uBAAC\uC790 \uD0C8\uCD9C\uB85C\uC640 \uC124\uC815 \uAC1C\uD3B8","0.33.0":"\uC8FC\uD589 \uD654\uBA74 \uC120\uBA85\uB3C4\uC640 \uC6B0\uCC9C \uADF8\uB9BD \uAC1C\uC120","0.34.0":"\uC5F4 \uAC1C \uC11C\uD0B7\uC758 \uD48D\uACBD\uACFC \uAC74\uBB3C, \uD587\uBE5B\uACFC \uADF8\uB9BC\uC790"},g=e=>e===s?"./":"./v"+e+".html",h="?track=spa&session=attack&pilot=manual&car=ferrari-296-gtb&physics=new&tyres=off&tc=ON&weather=clear&air=20",l=document.getElementById("release"),p=l.textContent.trim().slice(1),f=l.getAttribute("href"),o=document.createElement("button");o.id="release";o.type="button";o.textContent="v"+p;o.title="\uBC84\uC804 \uC120\uD0DD";o.setAttribute("aria-label","\uBC84\uC804 \uC120\uD0DD \xB7 v"+p);o.setAttribute("aria-haspopup","dialog");o.style.cssText="display:inline-flex;align-items:center;gap:5px;background:#101924cc;border:1px solid #e8ff385c;border-radius:7px;padding:6px 7px;white-space:nowrap;min-height:27px";var i=document.createElementNS("http://www.w3.org/2000/svg","svg");i.setAttribute("viewBox","0 0 12 8");i.setAttribute("aria-hidden","true");i.style.cssText="width:10px;height:7px;margin:0;fill:none;stroke:currentColor;stroke-width:2";i.innerHTML='<path d="m1 1 5 5 5-5"/>';o.append(i);l.replaceWith(o);var b=document.createElement("div"),n=b.attachShadow({mode:"open"});n.innerHTML=`<style>${d}</style>
<dialog aria-labelledby="version-title">
  <header>
    <h1 id="version-title">\uBC84\uC804 \uC120\uD0DD</h1>
    <span>\uC2E4\uD589 \uC911\u3000<b>v${p}</b></span>
    <button type="button" aria-label="\uB2EB\uAE30" autofocus>\xD7</button>
  </header>
  <section aria-label="\uC2A4\uD30C \uBE44\uAD50 \uC8FC\uD589">
    <h2>\uC2A4\uD30C \uBE44\uAD50 \uC8FC\uD589 <small>296 GTB\u3000/\u3000\uAC74\uC870\u3000/\u3000\uD0C0\uC784\uC5B4\uD0DD</small></h2>
    <nav>
      <a href="${g(x)+h}">\uCCAB \uACF5\uAC1C\uD310 <b>v${x}</b> <i>\u2197</i></a>
      <a href="./${h}">\uCD5C\uC2E0\uD310 <b>v${s}</b> <i>\u2197</i></a>
    </nav>
  </section>
  <div class="list" role="navigation" aria-label="\uACF5\uAC1C \uBE4C\uB4DC \uBAA9\uB85D"></div>
  <footer><span>\uC774\uC804 \uBC84\uC804\uC758 \uAE30\uB85D\uACFC \uC124\uC815\uC740 \uB530\uB85C \uC800\uC7A5\uB3FC\uC694.</span>
    <a class="notes" target="_blank" rel="noopener">\uBCC0\uACBD \uC774\uB825 \u2197</a>
  </footer>
</dialog>`;document.body.append(b);var a=n.querySelector("dialog"),u=n.querySelector(".list"),m=n.querySelector(".notes");m.href=f||"./releases/"+s+".html";f||(m.textContent="\uCD5C\uC2E0\uD310 \uC18C\uC2DD \u2197");for(let e of r){let t=document.createElement("a");t.href=g(e),t.innerHTML="<b>v"+e+"</b><span></span><em></em>",t.querySelector("span").textContent=y[e]||"\uC5C5\uB370\uC774\uD2B8";let c=t.querySelector("em");e===p?(t.setAttribute("aria-current","page"),c.textContent="\uC2E4\uD589 \uC911",t.onclick=v=>{v.preventDefault(),a.close()}):c.textContent=e===s?"\uCD5C\uC2E0\uD310\uC73C\uB85C":"\u2192",u.append(t)}o.onclick=()=>{a.showModal(),u.scrollTop=0};n.querySelector("button").onclick=()=>a.close();a.onclick=e=>{if(e.target!==a)return;let t=a.getBoundingClientRect();(e.clientX<t.left||e.clientX>t.right||e.clientY<t.top||e.clientY>t.bottom)&&a.close()};for(let e of["keydown","keyup","pointerdown","click"])a.addEventListener(e,t=>t.stopPropagation());window.addEventListener("pagehide",()=>a.close());})();
