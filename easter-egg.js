(() => {
  "use strict";

  const BASE_STYLE =
    "font-weight: bold; background-color: black; padding: 10px; border-radius: 10px;";

  const WELCOME_STYLE = `color: #FFD700; font-size: 16px; ${BASE_STYLE} margin-top: 20px;`;
  const HIGHLIGHT_STYLE = `color: #00FF00; font-size: 16px; ${BASE_STYLE} margin-top: 20px;`;
  const WELCOME_END_STYLE = `color: #FFD700; font-size: 16px; ${BASE_STYLE}`;
  const MAGIC_STYLE = `color: #FF4500; font-size: 18px; ${BASE_STYLE} margin-top: 10px;`;
  const HINT_STYLE = `color: #FF69B4; font-size: 16px; ${BASE_STYLE}`;

  const NAMES = ["pranav", "Pranav", "PRANAV"];
  const WIDTH_THRESHOLD = 180;
  const HEIGHT_THRESHOLD = 220;

  let shown = false;
  let hintScheduled = false;
  let pollTimer = null;

  const isOnTerminal = () =>
    window.location.pathname.toLowerCase().endsWith("terminal.html");

  const registerNameGetters = () => {
    NAMES.forEach((name) => {
      if (Object.prototype.hasOwnProperty.call(window, name)) return;
      Object.defineProperty(window, name, {
        configurable: true,
        get() {
          console.log(
            "%c✨ Abra Kadabra! ✨\n\n" +
              "You just summoned the magic of Pranav! 🧙‍♂️\n" +
              "What??? you're not impressed? Fine, but remember: With great power comes great responsibility! 💻⚡",
            MAGIC_STYLE,
          );

          if (!hintScheduled) {
            hintScheduled = true;
            setTimeout(() => {
              const tip = isOnTerminal()
                ? "You're already in the secret terminal! 💻\nTry typing 'matrix' or 'game' — thank me later! 😎"
                : "Since you like peeking under the hood... there's an interactive terminal hiding here! 💻\nOpen /terminal.html and try typing 'matrix' or 'game' — thank me later! 😎";

              console.log("%cPssttt! 🤫\n\n" + tip, HINT_STYLE);
            }, 7000);
          }

          return "";
        },
      });
    });
  };

  const cleanup = () => {
    if (pollTimer !== null) {
      clearInterval(pollTimer);
      pollTimer = null;
    }
    window.removeEventListener("keydown", onKeyDown);
    window.removeEventListener("resize", checkViewportSize);
  };

  const showEasterEgg = () => {
    if (shown) return;
    shown = true;
    cleanup();

    if (typeof console === "undefined") return;
    console.clear();
    console.log(
      "%cWhoa, look at you! 🕵️‍♂️\n" +
        "You seem to have discovered the secret console! 🔍\n" +
        "Want to see some magic? ✨\n" +
        "Just type %cmy first name%c and hit enter! 🎩🐇",
      WELCOME_STYLE,
      HIGHLIGHT_STYLE,
      WELCOME_END_STYLE,
    );
  };

  // Detect docked DevTools opening via viewport chrome delta
  const checkViewportSize = () => {
    if (shown) return;
    const widthDiff = window.outerWidth - window.innerWidth;
    const heightDiff = window.outerHeight - window.innerHeight;
    if (widthDiff > WIDTH_THRESHOLD || heightDiff > HEIGHT_THRESHOLD) {
      showEasterEgg();
    }
  };

  // Detect common DevTools keyboard shortcuts (works for undocked windows too)
  const onKeyDown = (e) => {
    if (shown) return;
    const key = e.key ? e.key.toLowerCase() : "";
    const isDevToolsShortcut =
      e.key === "F12" ||
      ((e.ctrlKey || e.metaKey) &&
        e.shiftKey &&
        (key === "i" || key === "j" || key === "c")) ||
      (e.metaKey && e.altKey && (key === "i" || key === "j" || key === "c"));

    if (isDevToolsShortcut) {
      // Wait briefly so DevTools finishes opening before clearing & printing
      setTimeout(showEasterEgg, 150);
    }
  };

  // Console getter probe (catches DevTools opened from browser menu / context menu)
  const probe = document.createElement("div");
  Object.defineProperty(probe, "id", {
    get() {
      // Defer so console.debug finishes before console.clear() wipes the probe line
      setTimeout(showEasterEgg, 0);
      return "devtools-probe";
    },
  });

  const runProbe = () => {
    if (shown) return;
    checkViewportSize();
    if (!shown && typeof console !== "undefined" && console.debug) {
      console.debug(probe);
    }
  };

  registerNameGetters();
  window.addEventListener("keydown", onKeyDown);
  window.addEventListener("resize", checkViewportSize);
  runProbe();
  pollTimer = setInterval(runProbe, 1000);
})();
