const PILIHAN = ["batu", "kertas", "gunting"];
const WINNING_SCORE = 5;

let skormanusia = 0;
let skorkomputer = 0;
let gameOver = false;

const skorManusiaEl = document.getElementById("skor-manusia");
const skorKomputerEl = document.getElementById("skor-komputer");
const pilihanManusiaEl = document.getElementById("pilihan-manusia");
const pilihanKomputerEl = document.getElementById("pilihan-komputer");
const pipManusia = document.querySelectorAll("#pip-manusia .pip");
const pipKomputer = document.querySelectorAll("#pip-komputer .pip");
const hasilEl = document.getElementById("hasil");
const pemenangEl = document.getElementById("pemenang");
const pemenangJudulEl = document.getElementById("pemenang-judul");
const pemenangDetailEl = document.getElementById("pemenang-detail");
const choiceButtons = document.querySelectorAll(".choice-btn");
const resetBtn = document.getElementById("reset-btn");
const themeToggle = document.getElementById("theme-toggle");
const THEME_STORAGE_KEY = "gbk-theme";

function applyTheme(theme) {
  const activeTheme = theme === "light" ? "light" : "dark";
  document.documentElement.dataset.theme = activeTheme;
  if (themeToggle) {
    themeToggle.checked = activeTheme === "dark";
  }
}

function initTheme() {
  let savedTheme = null;
  try {
    savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
  } catch {
    savedTheme = null;
  }

  applyTheme(savedTheme === "light" ? "light" : "dark");
}

function getComputerChoice() {
  const index = Math.floor(Math.random() * PILIHAN.length);
  return PILIHAN[index];
}

function updatePips(pips, score) {
  pips.forEach((pip, index) => {
    pip.classList.toggle("filled", index < score);
  });
}

function animateScore(element) {
  element.classList.remove("bump");
  void element.offsetWidth;
  element.classList.add("bump");
}

function setResult(message, statusClass) {
  hasilEl.textContent = message;
  hasilEl.classList.remove("hasil--menang", "hasil--kalah", "hasil--seri");
  if (statusClass) {
    hasilEl.classList.add(statusClass);
  }
}

function setButtonsDisabled(disabled) {
  choiceButtons.forEach((button) => {
    button.disabled = disabled;
  });
}

function highlightChoice(selectedChoice) {
  choiceButtons.forEach((button) => {
    button.classList.toggle("selected", button.dataset.choice === selectedChoice);
  });
}

function checkWinner() {
  if (skormanusia < WINNING_SCORE && skorkomputer < WINNING_SCORE) {
    return;
  }

  gameOver = true;
  setButtonsDisabled(true);

  const playerWon = skormanusia === WINNING_SCORE;
  pemenangEl.hidden = false;
  pemenangEl.classList.remove("winner--player", "winner--computer");
  pemenangEl.classList.add(playerWon ? "winner--player" : "winner--computer");

  pemenangJudulEl.textContent = playerWon
    ? "Selamat! Anda memenangkan permainan!"
    : "Komputer memenangkan permainan.";
  pemenangDetailEl.textContent = `Skor akhir: Anda ${skormanusia} - ${skorkomputer} Komputer`;

  resetBtn.textContent = "Main Lagi";
  resetBtn.classList.add("primary");
}

function playRound(playerSelection) {
  if (gameOver) {
    return;
  }

  const manusia = playerSelection.trim().toLowerCase();
  if (!PILIHAN.includes(manusia)) {
    return;
  }

  const komputer = getComputerChoice();

  pilihanManusiaEl.textContent = manusia;
  pilihanKomputerEl.textContent = komputer;
  highlightChoice(manusia);

  if (manusia === komputer) {
    setResult(
      `Hasil: Seri! Anda memilih ${manusia} dan komputer memilih ${komputer}.`,
      "hasil--seri"
    );
  } else if (
    (manusia === "batu" && komputer === "gunting") ||
    (manusia === "kertas" && komputer === "batu") ||
    (manusia === "gunting" && komputer === "kertas")
  ) {
    skormanusia++;
    skorManusiaEl.textContent = skormanusia;
    updatePips(pipManusia, skormanusia);
    animateScore(skorManusiaEl);
    setResult(
      `Hasil: Anda menang! Anda memilih ${manusia} dan komputer memilih ${komputer}.`,
      "hasil--menang"
    );
  } else {
    skorkomputer++;
    skorKomputerEl.textContent = skorkomputer;
    updatePips(pipKomputer, skorkomputer);
    animateScore(skorKomputerEl);
    setResult(
      `Hasil: Komputer menang! Anda memilih ${manusia} dan komputer memilih ${komputer}.`,
      "hasil--kalah"
    );
  }

  checkWinner();
}

function resetGame() {
  skormanusia = 0;
  skorkomputer = 0;
  gameOver = false;

  skorManusiaEl.textContent = "0";
  skorKomputerEl.textContent = "0";
  pilihanManusiaEl.textContent = "—";
  pilihanKomputerEl.textContent = "—";
  updatePips(pipManusia, 0);
  updatePips(pipKomputer, 0);
  highlightChoice("");
  setButtonsDisabled(false);

  setResult("Klik Batu, Kertas, atau Gunting untuk memulai ronde pertama.", "");

  pemenangEl.hidden = true;
  pemenangEl.classList.remove("winner--player", "winner--computer");
  pemenangJudulEl.textContent = "";
  pemenangDetailEl.textContent = "";

  resetBtn.textContent = "Mulai Ulang";
  resetBtn.classList.remove("primary");
}

choiceButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const playerSelection = button.dataset.choice;
    playRound(playerSelection);
  });
});

resetBtn.addEventListener("click", resetGame);

if (themeToggle) {
  themeToggle.addEventListener("change", () => {
    const nextTheme = themeToggle.checked ? "dark" : "light";
    applyTheme(nextTheme);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
    } catch {
      // Abaikan jika penyimpanan browser diblokir.
    }
  });
}

initTheme();
