
const state = {
  shareCount: parseInt(localStorage.getItem('shareCount') || "0"),
  isPremium: false
};

function reveal() {
  if (navigator.vibrate) navigator.vibrate(10);

  const percent = Math.floor(Math.random() * 41) + 60;
  const el = document.getElementById("percent");
  el.textContent = percent + "%";
  el.classList.add("show");

  if (percent === 100) {
    document.getElementById("subline").textContent = "that’s not random.";
  } else {
    document.getElementById("subline").textContent = "";
  }
}

function share() {
  const percent = document.getElementById("percent").textContent;
  if (!percent) return;

  const text = `I got ${percent} in CRUSH MODE. Can you beat me? vibe.app`;

  if (navigator.share) {
    navigator.share({ text });
  }

  state.shareCount++;
  localStorage.setItem("shareCount", state.shareCount);

  if (state.shareCount >= 3) {
    unlockSecret();
  }
}

function unlockSecret() {
  const secret = document.getElementById("secretMode");
  secret.classList.remove("locked");
  secret.innerHTML = "<h2>SECRET MODE</h2><p>unlocked</p>";
}
