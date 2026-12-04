const $=id=>document.getElementById(id),root=document.documentElement,desktop=$("desktop");
const families={nexus:["NEXUS Original"],windows:["Windows 11","Windows 10","Windows 8.1","Windows 7","Windows Vista","Windows XP"],macos:["macOS Sequoia","macOS Sonoma","macOS Ventura","macOS Monterey","macOS Big Sur","macOS Catalina","macOS Mojave","macOS High Sierra","OS X El Capitan","OS X Yosemite"],linux:["GNOME Wayland","KDE Plasma 6","KDE Plasma 5","Ubuntu Unity","Ubuntu GNOME","Fedora Workstation","Linux Mint Cinnamon","Elementary OS","Zorin OS"]};
const themes=[["Violet","#9b8cff","#6f5ce7"],["Ocean","#69c8e8","#347bbd"],["Rose","#f29ab7","#bb557d"],["Emerald","#6ad6a5","#278b69"],["Amber","#f0bd72","#b87932"],["Mono","#c4c5d0","#696b7c"],["Cyber","#55e6dd","#8b4cf5"],["Sunset","#ff9d75","#c34e8a"]];
const wallpapers=[["Aurora","assets/wallpapers/aurora.svg"],["Violet Dusk","assets/wallpapers/violet-dusk.svg"],["Ocean Depth","assets/wallpapers/ocean.svg"],["Solar Flare","assets/wallpapers/solar.svg"],["Midnight Grid","assets/wallpapers/grid.svg"],["Mountain Mist","assets/wallpapers/mountain.svg"],["Rose Nebula","assets/wallpapers/rose.svg"],["Emerald Flow","assets/wallpapers/emerald.svg"]];
const get=(k,d)=>{try{return localStorage.getItem("nexus-os-"+k)||d}catch{return d}},set=(k,v)=>{try{localStorage.setItem("nexus-os-"+k,v)}catch{}};
function family(f,v){desktop.classList.remove("family-windows","family-macos","family-linux");if(f!=="nexus")desktop.classList.add("family-"+f);set("family",f);set("version",v)}
function theme(n,a,b){root.style.setProperty("--accent",a);root.style.setProperty("--accent2",b);set("theme",n);document.querySelectorAll(".theme-swatch").forEach(x=>x.classList.toggle("active",x.dataset.theme===n))}
function wallpaper(u){root.style.setProperty("--desktop-wallpaper","url('"+u.replace(/['()\\]/g,"")+"') center / cover no-repeat");set("wallpaper",u);document.querySelectorAll(".wallpaper-choice").forEach(x=>x.classList.toggle("active",x.dataset.wallpaper===u))}
function initSettings(){
 const f=$("os-family"),v=$("os-version"),sw=$("theme-swatches"),wg=$("wallpaper-grid");if(!f||!v||!sw||!wg)return;
 const fill=()=>{v.innerHTML=families[f.value].map(x=>"<option>"+x+"</option>").join("");family(f.value,v.value)};
 f.value=get("family","nexus");fill();v.value=get("version",v.value);family(f.value,v.value);f.onchange=fill;v.onchange=()=>family(f.value,v.value);
 sw.innerHTML=themes.map(([n,a,b])=>'<button class="theme-swatch" title="'+n+'" aria-label="'+n+'" data-theme="'+n+'" data-a="'+a+'" data-b="'+b+'" style="background:linear-gradient(135deg,'+a+','+b+')"></button>').join("");
 sw.querySelectorAll("button").forEach(x=>x.onclick=()=>theme(x.dataset.theme,x.dataset.a,x.dataset.b));const t=themes.find(x=>x[0]===get("theme","Violet"))||themes[0];theme(...t);
 wg.innerHTML=wallpapers.map(([n,u])=>'<button class="wallpaper-choice" title="'+n+'" data-wallpaper="'+u+'" style="background-image:url('+u+')"></button>').join("");
 wg.querySelectorAll("button").forEach(x=>x.onclick=()=>wallpaper(x.dataset.wallpaper));wallpaper(get("wallpaper",wallpapers[0][1]));
 $("apply-wallpaper").onclick=()=>{const u=$("custom-wallpaper").value.trim();if(!/^https:\/\//i.test(u)){alert("Enter a valid HTTPS image URL.");return}wallpaper(u)};
 $("icon-size").value=get("icons","normal");desktop.dataset.iconSize=$("icon-size").value;$("icon-size").onchange=e=>{desktop.dataset.iconSize=e.target.value;set("icons",e.target.value)};
 $("reduce-motion").checked=get("reduce-motion","false")==="true";desktop.classList.toggle("reduce-motion",$("reduce-motion").checked);$("reduce-motion").onchange=e=>{desktop.classList.toggle("reduce-motion",e.target.checked);set("reduce-motion",String(e.target.checked))};
 document.querySelectorAll("[data-settings-tab]").forEach(b=>b.onclick=()=>{document.querySelectorAll("[data-settings-tab]").forEach(x=>x.classList.toggle("active",x===b));document.querySelectorAll("[data-settings-panel]").forEach(x=>x.classList.toggle("hidden",x.dataset.settingsPanel!==b.dataset.settingsTab))});
 $("reset-layout").onclick=()=>{document.querySelectorAll(".os-window").forEach(w=>{w.classList.remove("maximized","minimized");w.style.left="";w.style.top="";w.style.transform=""});desktop.dataset.iconSize="normal";$("icon-size").value="normal";set("icons","normal")};
}
function initWindowControls(){
 let z=60;document.querySelectorAll(".os-window").forEach(w=>w.addEventListener("pointerdown",()=>w.style.zIndex=String(++z)));
 document.querySelectorAll("[data-maximize]").forEach(b=>b.addEventListener("click",()=>{const w=$(b.dataset.maximize);w.classList.toggle("maximized");if(!w.classList.contains("maximized")){w.style.left="";w.style.top="";w.style.transform=""}}));
 document.querySelectorAll("[data-minimize]").forEach(b=>b.addEventListener("click",()=>$(b.dataset.minimize).classList.add("minimized")));
 document.querySelectorAll("[data-close]").forEach(b=>b.addEventListener("click",()=>{const id=b.dataset.close;$(id).classList.add("hidden");$("task-"+id.replace("-window",""))?.remove()}));
 document.querySelectorAll(".window-titlebar[data-drag]").forEach(bar=>{let drag=false,sx=0,sy=0,l=0,t=0;bar.addEventListener("pointerdown",e=>{if(e.button!==0||e.target.closest("button")||matchMedia("(max-width:620px)").matches)return;const w=$(bar.dataset.drag);if(w.classList.contains("maximized"))return;const r=w.getBoundingClientRect();drag=true;sx=e.clientX;sy=e.clientY;l=r.left;t=r.top;bar.setPointerCapture(e.pointerId)});bar.addEventListener("pointermove",e=>{if(!drag)return;const w=$(bar.dataset.drag);w.style.left=Math.max(0,Math.min(innerWidth-180,l+e.clientX-sx))+"px";w.style.top=Math.max(38,Math.min(innerHeight-90,t+e.clientY-sy))+"px";w.style.transform="none"});bar.addEventListener("pointerup",()=>drag=false);bar.addEventListener("pointercancel",()=>drag=false)});
}
function initDesktop(){
 $("start-search-input")?.addEventListener("input",e=>{const q=e.target.value.toLowerCase();document.querySelectorAll(".start-apps [data-open]").forEach(b=>b.classList.toggle("search-hidden",!b.textContent.toLowerCase().includes(q)))});
 $("taskbar-show-desktop")?.addEventListener("click",()=>document.querySelectorAll(".os-window").forEach(w=>w.classList.add("minimized")));
 $("quick-settings-btn")?.addEventListener("click",()=>{$("settings-window").classList.remove("hidden","minimized");document.querySelector('[data-settings-tab="appearance"]')?.click()});
 $("system-menu-btn")?.addEventListener("click",()=>$("start-menu").classList.toggle("hidden"));
 $("notification-btn")?.addEventListener("click",()=>{const x=$("toast");if(x){x.textContent="You're all caught up.";x.classList.add("show");setTimeout(()=>x.classList.remove("show"),2200)}});
}
document.addEventListener("DOMContentLoaded",()=>{initSettings();initWindowControls();initDesktop()});