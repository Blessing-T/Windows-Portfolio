const boot = document.getElementById("boot");
const desktop = document.getElementById("desktop");
const startBtn = document.getElementById("start-btn");
const startMenu = document.getElementById("start-menu");
const taskbarApps = document.getElementById("taskbar-apps");

/* BOOT SEQUENCE */
setTimeout(() => {
  boot.classList.add("hidden");
  desktop.classList.remove("hidden");
}, 3000);

/* WINDOW CONTROL */
function openWindow(id) {
  const windowEl = document.getElementById(id);
  windowEl.classList.remove("hidden");
  addToTaskbar(id);
  startMenu.classList.add("hidden");
}

function closeWindow(id) {
  document.getElementById(id).classList.add("hidden");
  removeFromTaskbar(id);
}

function minimizeWindow(id) {
  document.getElementById(id).classList.add("hidden");
  // Keep in taskbar
}

/* TASKBAR */
startBtn.onclick = () => {
  startMenu.classList.toggle("hidden");
};

const titles = {
  'my-computer': 'My Computer',
  'recycle-bin': 'Recycle Bin',
  'about': 'About Me',
  'projects': 'My Projects',
  'contact': 'Contact Me'
};

function addToTaskbar(id) {
  if (document.querySelector(`#taskbar-apps .task-app[data-id="${id}"]`)) return;
  const appBtn = document.createElement("button");
  appBtn.className = "task-app";
  appBtn.setAttribute("data-id", id);
  appBtn.textContent = titles[id] || id;
  appBtn.onclick = () => {
    const win = document.getElementById(id);
    if (win.classList.contains("hidden")) {
      win.classList.remove("hidden");
    } else {
      minimizeWindow(id);
    }
  };
  taskbarApps.appendChild(appBtn);
}

function removeFromTaskbar(id) {
  const appBtn = document.querySelector(`#taskbar-apps .task-app[data-id="${id}"]`);
  if (appBtn) appBtn.remove();
}


function updateClock() {
  const clock = document.getElementById("clock");
  const now = new Date();
  clock.textContent = now.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit"
  });
}
setInterval(updateClock, 1000);
updateClock();


function shutdown() {
  document.body.innerHTML = `
    <div style="
      background:black;
      color:white;
      height:100vh;
      display:flex;
      align-items:center;
      justify-content:center;
      font-size:24px;">
      It is now safe to turn off your computer.
    </div>`;
}


let dragTarget = null;
let offsetX = 0;
let offsetY = 0;

function dragMouseDown(e, el) {
  dragTarget = el.parentElement;
  offsetX = e.clientX - dragTarget.offsetLeft;
  offsetY = e.clientY - dragTarget.offsetTop;

  document.onmousemove = dragMouseMove;
  document.onmouseup = stopDrag;
}

function dragMouseMove(e) {
  dragTarget.style.left = e.clientX - offsetX + "px";
  dragTarget.style.top = e.clientY - offsetY + "px";
}

function stopDrag() {
  document.onmousemove = null;
  document.onmouseup = null;
}


function dragTouchStart(e, el) {
  dragTarget = el.parentElement;
  const touch = e.touches[0];
  offsetX = touch.clientX - dragTarget.offsetLeft;
  offsetY = touch.clientY - dragTarget.offsetTop;

  document.ontouchmove = dragTouchMove;
  document.ontouchend = stopTouchDrag;
}

function dragTouchMove(e) {
  const touch = e.touches[0];
  dragTarget.style.left = touch.clientX - offsetX + "px";
  dragTarget.style.top = touch.clientY - offsetY + "px";
}

function stopTouchDrag() {
  document.ontouchmove = null;
  document.ontouchend = null;
}
