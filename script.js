// Helper function: replaces content inside #out
function render(html) {
  document.getElementById("out").innerHTML = html;
}

/* -------------------------------
   Demo 1: Click (counter)
-------------------------------- */
let clickCount = 0;
document.getElementById("btnClick").addEventListener("click", () => {
  clickCount++;
  render(`Button clicked <strong>${clickCount}</strong> times.`);
});

/* --------------------------------------
   Demo 2: Double-click (toggle highlight)
--------------------------------------- */
const dblClickCard = document.getElementById("dblCard");
dblClickCard.addEventListener("dblclick", () => {
  dblClickCard.classList.toggle("activated");
  const state = dblClickCard.classList.contains("activated") ? "ON" : "OFF";
  render(`Double-click highlight is <strong>${state}</strong>.`);
});

/* --------------------------------
   Demo 3: Keypress (show key/code)
--------------------------------- */
const kbKey = document.getElementById("kbKey");
const kbCode = document.getElementById("kbCode");
document.addEventListener("keydown", (e) => {
  kbKey.textContent = e.key === " " ? "space" : e.key;
  kbCode.textContent = e.code;
});

/* ----------------------------------------
   Demo 4: Show Time (12-hour format + day)
----------------------------------------- */

/* -------------------------
   Utility: Clear output
-------------------------- */
document.getElementById("btnClear").addEventListener("click", () => {
  clickCount = 0;
  hoverCount = 0;
  render('<span class="text-secondary">Output cleared.</span>');
});

/* =================================================
   🔥 Event Listeners Challenge (Pick ONE to complete)

   Option A — Hover Highlight + Counter
   - Create a variable to track how many times the card was hovered
   - Add event listeners for mouseenter and mouseleave on the card
   - On mouseenter: add a highlight class, increase the counter, and show the count in #out
   - On mouseleave: remove the highlight class and show a message in #out

   Option B — Scroll Progress Bar
   - Add a small Bootstrap progress bar element at the very top of the page
   - Select the inner bar element
   - Write a function that calculates % scrolled
     (current scroll position ÷ total scrollable height)
   - Update the width of the bar with that percentage
   - Run this function when the page loads and on every scroll event

   Option C — Live Input Mirror
   - Add a text input element to the page
   - On every keystroke: update #out with a message that includes the input value
   - If the input is empty: show a neutral placeholder message instead
   - On focus: add a border/shadow class to the input
   - On blur: remove those classes and make sure #out shows the right message
================================================== */

// Option A — Hover Highlight + Counter
let hoverCount = 0;
const dblCard = document.getElementById("dblCard");
dblCard.addEventListener("mouseenter", () => {
  dblCard.classList.add("activated");
  hoverCount++;
  render(`Card hovered <strong>${hoverCount}</strong> times.`);
});
dblCard.addEventListener("mouseleave", () => {
  dblCard.classList.remove("activated");
  render(
    `You left the card. It has been hovered <strong>${hoverCount}</strong> times.`
  );
});

// Option B — Scroll Progress Bar
const progressBar = document.getElementById("progressBar");
function updateProgressBar() {
  const scrollTop = document.documentElement.scrollTop;
  const scrollHeight =
    document.documentElement.scrollHeight -
    document.documentElement.clientHeight;
  const scrolled = (scrollTop / scrollHeight) * 100;
  progressBar.style.width = `${scrolled}%`;
}
window.addEventListener("scroll", updateProgressBar);
window.addEventListener("load", updateProgressBar);
