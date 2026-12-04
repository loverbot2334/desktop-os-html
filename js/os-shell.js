const $=id=>document.getElementById(id),root=document.documentElement,desktop=$("desktop");
const families={nexus:["NEXUS Original"],windows:["Windows 11","Windows 10","Windows 8.1","Windows 7","Windows Vista","Windows XP"],macos:["macOS Sequoia","macOS Sonoma","macOS Ventura","macOS Monterey","macOS Big Sur","macOS Catalina","macOS Mojave","macOS High Sierra","OS X El Capitan","OS X Yosemite"],linux:["GNOME Wayland","KDE Plasma 6","KDE Plasma 5","Ubuntu Unity","Ubuntu GNOME","Fedora Workstation","Linux Mint Cinnamon","Elementary OS","Zorin OS"]};
const themes=[["Violet","#9b8cff","#6f5ce7"],["Ocean","#69c8e8","#347bbd"],["Rose","#f29ab7","#bb557d"],["Emerald","#6ad6a5","#278b69"],["Amber","#f0bd72","#b87932"],["Mono","#c4c5d0","#696b7c"],["Cyber","#55e6dd","#8b4cf5"],["Sunset","#ff9d75","#c34e8a"]];
const wallpapers=[["Aurora","assets/wallpapers/aurora.svg"],["Violet Dusk","assets/wallpapers/violet-dusk.svg"],["Ocean Depth","assets/wallpapers/ocean.svg"],["Solar Flare","assets/wallpapers/solar.svg"],["Midnight Grid","assets/wallpapers/grid.svg"],["Mountain Mist","assets/wallpapers/mountain.svg"],["Rose Nebula","assets/wallpapers/rose.svg"],["Emerald Flow","assets/wallpapers/emerald.svg"]];
const get=(k,d)=>{try{return localStorage.getItem("nexus-os-"+k)||d}catch{return d}},set=(k,v)=>{try{localStorage.setItem("nexus-os-"+k,v)}catch{}};
let z=100;
function family(f,v){desktop.classList.remove("family-windows","family-macos","family-linux");if(f!=="nexus")desktop.classList.add("family-"+f);desktop.dataset.family=f;desktop.dataset.release=v;set("family",f);set("version",v)}
function theme(n,a,b){root.style.setProperty("--accent",a);root.style.setProperty("--accent2",b);set("theme",n);document.querySelectorAll(".theme-swatch").forEach(x=>x.classList.toggle("active",x.dataset.theme===n))}
function wallpaper(u){root.style.setProperty("--desktop-wallpaper","url('"+u.replace(/['()\\]/g,"")+"') center / cover no-repeat");set("wallpaper",u);document.querySelectorAll(".wallpaper-choice").forEach(x=>x.classList.toggle("active",x.dataset.wallpaper===u))}
function focusWindow(w){if(!w)return;w.classList.remove("hidden","minimized");w.style.zIndex=String(++z);document.querySelectorAll(".os-window").forEach(x=>x.classList.toggle("window-focused",x===w));document.querySelectorAll("[data-task-app]").forEach(x=>x.classList.toggle("task-active",x.dataset.taskApp===w.id.replace("-window","")))}
function minimizeWindow(w){if(!w)return;w.classList.add("minimized");document.querySelectorAll("[data-task-app]").forEach(x=>x.classList.remove("task-active"))}
function closeWindow(w){if(!w)return;w.classList.add("hidden");w.classList.remove("minimized","maximized");w.style.removeProperty("left");w.style.removeProperty("top");w.style.removeProperty("transform");$("task-"+w.id.replace("-window",""))?.remove()}
function maximizeWindow(w){if(!w)return;const restore=w.classList.contains("maximized");w.classList.toggle("maximized",!restore);if(restore){w.style.removeProperty("left");w.style.removeProperty("top");w.style.removeProperty("transform")}else{w.style.left="0";w.style.top="0";w.style.transform="none"}focusWindow(w)}
function initSettings(){
 const f=$("os-family"),v=$("os-version"),sw=$("theme-swatches"),wg=$("wallpaper-grid");if(!f||!v||!sw||!wg)return;
 const fill=()=>{v.innerHTML=families[f.value].map(x=>'<option value="'+x+'">'+x+'</option>').join("");family(f.value,v.value)};
 f.value=get("family","nexus");fill();v.value=get("version",v.value);family(f.value,v.value);f.onchange=fill;v.onchange=()=>family(f.value,v.value);
 sw.innerHTML=themes.map(([n,a,b])=>'<button class="theme-swatch" title="'+n+'" aria-label="'+n+'" data-theme="'+n+'" data-a="'+a+'" data-b="'+b+'" style="background:linear-gradient(135deg,'+a+','+b+')"></button>').join("");
 sw.querySelectorAll("button").forEach(x=>x.onclick=()=>theme(x.dataset.theme,x.dataset.a,x.dataset.b));theme(...(themes.find(x=>x[0]===get("theme","Violet"))||themes[0]));
 wg.innerHTML=wallpapers.map(([n,u])=>'<button class="wallpaper-choice" title="'+n+'" data-wallpaper="'+u+'" style="background-image:url('+u+')"></button>').join("");
 wg.querySelectorAll("button").forEach(x=>x.onclick=()=>wallpaper(x.dataset.wallpaper));wallpaper(get("wallpaper",wallpapers[0][1]));
 $("apply-wallpaper").onclick=()=>{const u=$("custom-wallpaper").value.trim();if(!/^https:\/\//i.test(u)){alert("Enter a valid HTTPS image URL.");return}wallpaper(u)};
 $("icon-size").value=get("icons","normal");desktop.dataset.iconSize=$("icon-size").value;$("icon-size").onchange=e=>{desktop.dataset.iconSize=e.target.value;set("icons",e.target.value)};
 $("reduce-motion").checked=get("reduce-motion","false")==="true";desktop.classList.toggle("reduce-motion",$("reduce-motion").checked);$("reduce-motion").onchange=e=>{desktop.classList.toggle("reduce-motion",e.target.checked);set("reduce-motion",String(e.target.checked))};
 document.querySelectorAll("[data-settings-tab]").forEach(b=>b.onclick=()=>{document.querySelectorAll("[data-settings-tab]").forEach(x=>x.classList.toggle("active",x===b));document.querySelectorAll("[data-settings-panel]").forEach(x=>x.classList.toggle("hidden",x.dataset.settingsPanel!==b.dataset.settingsTab))});
 $("reset-layout").onclick=()=>{document.querySelectorAll(".os-window").forEach(w=>{w.classList.remove("maximized","minimized");w.style.removeProperty("left");w.style.removeProperty("top");w.style.removeProperty("transform")});desktop.dataset.iconSize="normal";$("icon-size").value="normal";set("icons","normal")};
}
function initWindowControls(){
 document.querySelectorAll(".os-window").forEach(w=>w.addEventListener("pointerdown",()=>focusWindow(w)));
 document.querySelectorAll("[data-close]").forEach(b=>b.addEventListener("click",e=>{e.stopPropagation();closeWindow($(b.dataset.close))}));
 document.querySelectorAll("[data-minimize]").forEach(b=>b.addEventListener("click",e=>{e.stopPropagation();minimizeWindow($(b.dataset.minimize))}));
 document.querySelectorAll("[data-maximize]").forEach(b=>b.addEventListener("click",e=>{e.stopPropagation();maximizeWindow($(b.dataset.maximize))}));
 document.querySelectorAll(".window-titlebar[data-drag]").forEach(bar=>{const w=$(bar.dataset.drag);let drag=false,sx=0,sy=0,left=0,top=0;
  bar.addEventListener("dblclick",e=>{if(!e.target.closest("button"))maximizeWindow(w)});
  bar.addEventListener("pointerdown",e=>{if(e.button!==0||e.target.closest("button")||matchMedia("(max-width:760px)").matches||w.classList.contains("maximized"))return;focusWindow(w);const r=w.getBoundingClientRect();drag=true;sx=e.clientX;sy=e.clientY;left=r.left;top=r.top;bar.setPointerCapture(e.pointerId)});
  bar.addEventListener("pointermove",e=>{if(!drag)return;w.style.left=Math.max(0,Math.min(innerWidth-w.offsetWidth,left+e.clientX-sx))+"px";w.style.top=Math.max(28,Math.min(innerHeight-80,top+e.clientY-sy))+"px";w.style.transform="none"});
  const stop=()=>drag=false;bar.addEventListener("pointerup",stop);bar.addEventListener("pointercancel",stop);
 });
}
function initDesktop(){
 $("start-search-input")?.addEventListener("input",e=>{const q=e.target.value.toLowerCase();document.querySelectorAll(".start-apps [data-open]").forEach(b=>b.classList.toggle("search-hidden",!b.textContent.toLowerCase().includes(q)))});
 $("taskbar-show-desktop")?.addEventListener("click",()=>document.querySelectorAll(".os-window").forEach(w=>minimizeWindow(w)));
 $("quick-settings-btn")?.addEventListener("click",()=>{focusWindow($("settings-window"));document.querySelector('[data-settings-tab="appearance"]')?.click()});
 $("system-menu-btn")?.addEventListener("click",()=>$("start-menu").classList.toggle("hidden"));
 $("notification-btn")?.addEventListener("click",()=>{const x=$("toast");if(x){x.textContent="You're all caught up.";x.classList.add("show");setTimeout(()=>x.classList.remove("show"),2200)}});
 document.querySelectorAll("[data-open]").forEach(b=>b.addEventListener("click",()=>{const w=$(b.dataset.open+"-window");if(w)focusWindow(w)}));
 $("taskbar-apps")?.addEventListener("click",e=>{const b=e.target.closest("[data-task-app]");if(!b)return;const w=$(b.dataset.taskApp+"-window");if(!w)return;if(w.classList.contains("minimized")||w.classList.contains("hidden"))focusWindow(w);else minimizeWindow(w)});
 $("mobile-chat-back")?.addEventListener("click",()=>$("app").classList.remove("mobile-chat-channel"));
}

function initBrowser(){
 const form=$("browser-form"),input=$("browser-url"),frame=$("browser-frame"),notice=$("browser-notice");if(!form||!input||!frame)return;
 let history=[],index=-1;
 const normalize=value=>{let q=value.trim();if(!q)return "";if(!/^[a-zA-Z][a-zA-Z0-9+.-]*:\/\//.test(q)){if(q.includes(".")&&!q.includes(" "))q="https://"+q;else q="https://www.google.com/search?q="+encodeURIComponent(q)}return q};
 const navigate=(value,record=true)=>{const url=normalize(value);if(!url)return;try{const parsed=new URL(url);if(!["http:","https:"].includes(parsed.protocol))throw new Error("Only HTTP and HTTPS websites are supported.");frame.src=parsed.href;input.value=parsed.href;if(record){history=history.slice(0,index+1);history.push(parsed.href);index=history.length-1}notice.textContent="Loading "+parsed.hostname+". If the site refuses to display, choose Open in new tab."}catch(error){notice.textContent=error.message}};
 form.addEventListener("submit",e=>{e.preventDefault();navigate(input.value)});
 $("browser-back").onclick=()=>{if(index>0){index--;navigate(history[index],false)}};
 $("browser-forward").onclick=()=>{if(index<history.length-1){index++;navigate(history[index],false)}};
 $("browser-reload").onclick=()=>{if(frame.src)frame.src=frame.src};
 $("browser-open-tab").onclick=()=>{const url=normalize(input.value||frame.src);if(url)window.open(url,"_blank","noopener,noreferrer")};
 frame.addEventListener("load",()=>{try{notice.textContent="Page loaded. Some sites restrict embedded browsing."}catch{}});
}

document.addEventListener("DOMContentLoaded",()=>{initSettings();initWindowControls();initDesktop();initBrowser()});
