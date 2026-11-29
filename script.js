document.addEventListener("DOMContentLoaded", () => {
  const audio = document.querySelector("audio");
  if (!audio) return;

  const button = document.createElement("button");
  button.type = "button";
  button.className = "music-toggle";
  button.setAttribute("aria-label", "Play music");
  button.innerHTML = `<span class="music-icon" aria-hidden="true">▶</span><span class="music-label">Play music</span>`;

  Object.assign(button.style, {
    position: "fixed",
    right: "24px",
    bottom: "24px",
    zIndex: "9999",
    display: "flex",
    alignItems: "center",
    gap: "10px",
    padding: "12px 16px",
    border: "1px solid rgba(255,255,255,.45)",
    borderRadius: "999px",
    color: "#fff",
    background: "rgba(18,18,18,.82)",
    boxShadow: "0 10px 30px rgba(0,0,0,.35)",
    backdropFilter: "blur(12px)",
    font: "600 14px system-ui, sans-serif",
    cursor: "pointer",
    transition: "transform .2s ease, background .2s ease"
  });

  document.body.appendChild(button);

  const sync = () => {
    const playing = !audio.paused;
    button.querySelector(".music-icon").textContent = playing ? "Ⅱ" : "▶";
    button.querySelector(".music-label").textContent = playing ? "Pause music" : "Play music";
    button.setAttribute("aria-label", playing ? "Pause music" : "Play music");
    button.style.background = playing ? "rgba(125,82,190,.9)" : "rgba(18,18,18,.82)";
  };

  button.addEventListener("click", async () => {
    if (audio.paused) {
      try {
        await audio.play();
      } catch (_) {
        button.querySelector(".music-label").textContent = "Tap again";
      }
    } else {
      audio.pause();
    }
    sync();
  });

  button.addEventListener("mouseenter", () => button.style.transform = "translateY(-3px)");
  button.addEventListener("mouseleave", () => button.style.transform = "translateY(0)");
  audio.addEventListener("play", sync);
  audio.addEventListener("pause", sync);
  sync();
});
