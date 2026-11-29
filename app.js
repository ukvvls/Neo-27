const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const state={screen:"lock",app:"settings",history:[],dial:"",notes:localStorage.getItem("r27-note")||"",dark:true};
const apps={
 settings:["Settings","Personalize your device"],phone:["Phone","Stay connected"],messages:["Messages","Your conversations"],camera:["Camera","Capture the moment"],gallery:["Gallery","Your memories"],browser:["Browser","Explore the web"],ai:["AI Studio","Your intelligent space"],tools:["Tools","Everyday utilities"],apps:["All apps","Everything in one place"]
};
function time(){return new Date().toLocaleTimeString([], {hour:"2-digit",minute:"2-digit",hour12:false})}
function date(){return new Date().toLocaleDateString([], {weekday:"long",month:"long",day:"numeric"})}
function updateClock(){let t=time();$("#statusTime").textContent=t;$("#lockClock").textContent=t;$("#widgetClock").textContent=t;$("#shadeTime").textContent=t;$("#lockDate").textContent=date();$("#homeDate").textContent=date();$("#shadeDate").textContent=new Date().toLocaleDateString([], {weekday:"short",month:"short",day:"numeric"});$("#greeting").textContent=new Date().getHours()<12?"Good morning":new Date().getHours()<18?"Good afternoon":"Good evening"}
updateClock();setInterval(updateClock,15000);
function toast(msg){let el=$("#toast");el.textContent=msg;el.classList.add("show");clearTimeout(toast.t);toast.t=setTimeout(()=>el.classList.remove("show"),2100)}
function showScreen(name){$$(".screen").forEach(x=>x.classList.remove("active"));$("#"+name+"Screen").classList.add("active");state.screen=name}
function unlock(){showScreen("home")}
$("#unlockBtn").addEventListener("click",unlock);
$("#lockScreen").addEventListener("touchstart",e=>{state.touchY=e.touches[0].clientY},{passive:true});
$("#lockScreen").addEventListener("touchend",e=>{if(state.touchY-e.changedTouches[0].clientY>35)unlock()},{passive:true});
function openApp(name){if(name==="apps")name="apps";state.history=[];state.app=name;let meta=apps[name]||[name,""];$("#appTitle").textContent=meta[0];$("#appSubtitle").textContent=meta[1];$("#appContent").innerHTML=render(name);showScreen("app");bindApp();$("#shade").classList.remove("open")}
function back(){if(state.history.length){let prev=state.history.pop();openApp(prev)}else showScreen("home")}
$("#backBtn").onclick=back;
document.addEventListener("click",e=>{let b=e.target.closest("[data-open]");if(b)openApp(b.dataset.open)});
$("#navGesture").addEventListener("click",()=>state.screen==="app"?showScreen("home"):state.screen==="lock"?unlock():null);
let startY=0;
$("#statusbar").addEventListener("touchstart",e=>startY=e.touches[0].clientY,{passive:true});
$("#statusbar").addEventListener("touchend",e=>{if(e.changedTouches[0].clientY-startY>25)$("#shade").classList.add("open")},{passive:true});
$("#statusbar").addEventListener("click",()=>$("#shade").classList.add("open"));
$("#shade").addEventListener("touchstart",e=>startY=e.touches[0].clientY,{passive:true});
$("#shade").addEventListener("touchend",e=>{if(startY-e.changedTouches[0].clientY>35)$("#shade").classList.remove("open")},{passive:true});
$("#shade").addEventListener("click",e=>{if(e.target.closest(".quick-tile")){let t=e.target.closest(".quick-tile");t.classList.toggle("on");t.querySelector("small").textContent=t.classList.contains("on")?"On":"Off"}});
$("#clearNotifications").onclick=()=>{$$(".notification").forEach(n=>n.remove());toast("Notifications cleared")};
function row(icon,title,sub,tail="›",action=""){return `<div class="settings-row" ${action?`data-action="${action}"`:''}><div class="row-icon">${icon}</div><div class="row-copy"><b>${title}</b><small>${sub}</small></div><span class="chevron">${tail}</span></div>`}
function render(name){
 if(name==="settings")return `<div class="app-card"><h3>realme UI 27</h3><p>A calmer, smarter and more personal mobile experience. Built as an interactive concept for the RMX3195 device profile.</p></div>
 <div class="app-card"><h3>Device information</h3>${row("▣","Device name","realme C25s · RMX3195")}${row("◈","Platform","MediaTek Helio G85 · ARM64")}${row("◉","Memory profile","4 GB RAM · concept profile")}${row("⬡","Interface version","realme UI 27 concept")}</div>
 <div class="app-card"><h3>Personalization</h3>${row("◐","Wallpaper & style","Colors, effects and home screen","›","wallpaper")}${row("☾","Dark mode","Enabled for this concept",'<span class="toggle on"></span>',"dark")}${row("⌘","Display & brightness","Refresh and screen appearance")}${row("♬","Sound & vibration","Ringtones and system sounds")}</div>
 <div class="app-card"><h3>System</h3>${row("⌁","Network & internet","Wi-Fi, mobile network")}${row("♧","Privacy & security","Permissions and protection")}${row("↻","System update","Concept build · up to date")}${row("ⓘ","About device","Build and device details")}</div>`;
 if(name==="phone")return `<div class="app-card"><div class="dial-display" id="dialDisplay">${state.dial||"Enter number"}</div><div class="dial-grid">${["1","2","3","4","5","6","7","8","9","*","0","#"].map((x,i)=>`<button class="dial-key" data-digit="${x}">${x}<small>${["","ABC","DEF","GHI","JKL","MNO","PQRS","TUV","WXYZ","","+",""][i]}</small></button>`).join("")}</div><button class="primary-btn" id="callBtn">☎ &nbsp; Call</button><button class="primary-btn" style="background:#ffffff15;color:#fff" id="deleteDigit">⌫ &nbsp; Delete</button></div><div class="app-card"><h3>Recent calls</h3>${row("↙","Unknown","Today · 10:42 AM")}${row("↗","Mobile","Yesterday · 6:15 PM")}</div>`;
 if(name==="messages")return `<div class="app-card"><h3>Messages</h3><p>Your conversations will appear here.</p>${row("●","Welcome","This is your new messages space · Just now")}${row("●","Service updates","No new updates")}</div><div class="app-card"><input class="input-line" id="messageInput" placeholder="Write a demo message…"><button class="primary-btn" id="sendMessage">Send message</button></div>`;
 if(name==="camera")return `<div class="camera-preview"><div class="camera-scene"><div class="camera-orb"></div><div class="camera-horizon"></div><span class="camera-label">CAMERA PREVIEW</span></div></div><div class="camera-controls"><button>⚡</button><button class="shutter" id="shutter"></button><button>↻</button></div><p class="center muted">Concept camera interface · no photo is captured</p>`;
 if(name==="gallery")return `<div class="app-card"><h3>Gallery</h3><p>Your photos and videos will be shown here. This demo keeps your files private and does not access your camera roll.</p></div><div class="gallery-grid"><div>☀<small>Moments</small></div><div>▧<small>Albums</small></div><div>♡<small>Favorites</small></div><div>◷<small>Recently added</small></div></div>`;
 if(name==="browser")return `<div class="browser-bar"><input class="input-line" id="urlInput" value="https://www.google.com" aria-label="Website address"><button class="primary-btn" style="width:auto;margin:8px 0" id="goUrl">Go</button></div><div class="browser-result"><div style="font-size:30px">◎</div><h3>Discover the web</h3><p>This is a safe browser interface mockup. External pages are not embedded in this offline concept. Use the button to open a site in your device browser.</p><button class="primary-btn" id="openExternal">Open website</button></div><div class="app-card"><h3>Quick links</h3>${row("⌕","Search","Find something online")}${row("▣","Bookmarks","Your saved pages")}</div>`;
 if(name==="ai")return `<div class="app-card ai-hero"><div style="font-size:28px">✧</div><h3>AI Studio</h3><p>Your on-device-inspired creative assistant interface. This standalone demo uses sample responses; connect a secure backend to enable a real AI model.</p></div><div id="chatArea"><div class="chat-bubble">Hi! I'm your AI Studio concept assistant. What would you like help with?</div></div><input class="input-line" id="aiInput" placeholder="Ask AI Studio…"><button class="primary-btn" id="aiSend">Send</button><div class="app-card"><h3>Try asking</h3><p>“Give me a study plan” · “Explain a science topic” · “Write a short note”</p></div>`;
 if(name==="tools")return `<div class="tool-grid"><button class="tool-tile" data-tool="calculator"><span>＋</span>Calculator</button><button class="tool-tile" data-tool="notes"><span>▤</span>Notes</button><button class="tool-tile" data-tool="calendar"><span>▦</span>Calendar</button><button class="tool-tile" data-tool="clock"><span>◷</span>Clock</button><button class="tool-tile" data-tool="recorder"><span>◉</span>Recorder</button><button class="tool-tile" data-tool="files"><span>▱</span>Files</button></div><div id="toolPanel" style="margin-top:15px"></div>`;
 if(name==="apps")return `<div class="app-card"><h3>All apps</h3><div class="app-grid">${Object.keys(apps).filter(x=>x!=="apps").map(x=>`<button class="app" data-launch="${x}"><i class="app-icon ${x}">${({phone:"☎",messages:"✉",camera:"◉",gallery:"▧",browser:"◎",settings:"⚙",ai:"✧",tools:"▦"})[x]||"◈"}</i><span>${apps[x][0]}</span></button>`).join("")}</div></div>`;
 return `<div class="app-card"><h3>${name}</h3><p>This feature is part of the realme UI 27 concept.</p></div>`;
}
function bindApp(){
 $("#appContent").onclick=e=>{
  let r=e.target.closest("[data-action]");if(r){let a=r.dataset.action;if(a==="dark"){r.querySelector(".toggle").classList.toggle("on");toast("Display preference updated")}if(a==="wallpaper")toast("Wallpaper styles are coming soon")}
  let d=e.target.closest("[data-digit]");if(d){state.dial+=d.dataset.digit;$("#dialDisplay").textContent=state.dial}
  let t=e.target.closest("[data-tool]");if(t)tool(t.dataset.tool);
  let l=e.target.closest("[data-launch]");if(l)openApp(l.dataset.launch);
 };
 let del=$("#deleteDigit");if(del)del.onclick=()=>{state.dial=state.dial.slice(0,-1);$("#dialDisplay").textContent=state.dial||"Enter number"};
 let call=$("#callBtn");if(call)call.onclick=()=>toast(state.dial?"Demo call · "+state.dial:"Enter a number first");
 let send=$("#sendMessage");if(send)send.onclick=()=>{let v=$("#messageInput").value.trim();if(v)toast("Demo message ready to send");else toast("Write a message first")};
 let shutter=$("#shutter");if(shutter)shutter.onclick=()=>toast("Camera preview only");
 let go=$("#goUrl");if(go)go.onclick=()=>toast("Website address ready");
 let ext=$("#openExternal");if(ext)ext.onclick=()=>{let v=$("#urlInput").value.trim();if(v)window.open(/^https?:\/\//i.test(v)?v:"https://"+v,"_blank","noopener")};
 let ai=$("#aiSend");if(ai)ai.onclick=sendAI;
 let aiInput=$("#aiInput");if(aiInput)aiInput.addEventListener("keydown",e=>{if(e.key==="Enter")sendAI()});
}
function sendAI(){let input=$("#aiInput"),v=input.value.trim();if(!v)return;let area=$("#chatArea");area.insertAdjacentHTML("beforeend",`<div class="chat-bubble me">${escapeHtml(v)}</div>`);input.value="";let reply="I can help you organize that. This preview runs locally; connect a private AI backend for live answers.";if(/study|plan/i.test(v))reply="Try a focused routine: choose one topic, study it in short sessions, take a break, then test what you remember.";else if(/hello|hi/i.test(v))reply="Hello! What would you like to explore today?";else if(/explain/i.test(v))reply="Tell me the exact topic and your school level, and I can prepare a clear step-by-step explanation.";setTimeout(()=>area.insertAdjacentHTML("beforeend",`<div class="chat-bubble">${reply}</div>`),350)}
function escapeHtml(s){return s.replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function tool(name){let p=$("#toolPanel");if(name==="calculator"){p.innerHTML=`<div class="app-card"><h3>Calculator</h3><input class="input-line" id="calcDisplay" placeholder="0" readonly><div class="tool-grid">${["7","8","9","÷","4","5","6","×","1","2","3","−","C","0",".","+","="].map(x=>`<button class="tool-tile" data-calc="${x}">${x}</button>`).join("")}</div></div>`;let expr="";p.onclick=e=>{let b=e.target.closest("[data-calc]");if(!b)return;let x=b.dataset.calc;if(x==="C")expr="";else if(x==="="){try{expr=String(Function('"use strict";return ('+expr.replace(/×/g,"*").replace(/÷/g,"/").replace(/−/g,"-")+')')())}catch{expr="Error"}}else expr+=x;$("#calcDisplay").value=expr}}
 else if(name==="notes"){p.innerHTML=`<div class="app-card"><h3>Notes</h3><textarea class="input-line" id="notesText" rows="7" placeholder="Write something…">${escapeHtml(state.notes)}</textarea><button class="primary-btn" id="saveNote">Save note</button></div>`;$("#saveNote").onclick=()=>{state.notes=$("#notesText").value;localStorage.setItem("r27-note",state.notes);toast("Note saved on this device")}}
 else if(name==="calendar"){p.innerHTML=`<div class="app-card"><h3>${new Date().toLocaleDateString([], {month:"long",year:"numeric"})}</h3><p>${new Date().toDateString()}</p><p style="margin-top:12px">Your calendar is ready for events.</p></div>`}
 else if(name==="clock"){p.innerHTML=`<div class="app-card"><h3>World clock</h3><div class="widget-clock">${time()}</div><p>Cairo · Local device time</p></div>`}
 else if(name==="recorder"){p.innerHTML=`<div class="app-card"><h3>Voice recorder</h3><p>Recording is disabled in this concept preview.</p><button class="primary-btn" onclick="document.getElementById('toast').textContent='Recorder preview only';document.getElementById('toast').classList.add('show')">Start preview</button></div>`}
 else {p.innerHTML=`<div class="app-card"><h3>My files</h3><p>This concept does not scan or access device storage.</p></div>`}}
$("#searchOpen").onclick=()=>openApp("apps");
