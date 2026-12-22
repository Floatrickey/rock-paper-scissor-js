function getComputerChoice() {
  const pilihan = ["batu", "kertas", "gunting"];
  const index = Math.floor(Math.random() * pilihan.length);
  return pilihan[index];
}

function getManusiaChoice() {
  const pilihan = ["batu", "kertas", "gunting"];
  const input = prompt("Masukkan pilihan Anda (batu, kertas, gunting):");

  if (input === null) {
    return null;
  }

  const pilih = input.trim().toLowerCase();
  if (!pilihan.includes(pilih)) {
    alert("Pilihan tidak valid. Silakan pilih batu, kertas, atau gunting.");
    return getManusiaChoice();
  }
  return pilih;
}

let skormanusia = 0;
let skorkomputer = 0;

function bermain() {
  const manusia = getManusiaChoice();
  if (manusia === null) {
    console.log("Permainan dibatalkan.");
    return;
  }

  const komputer = getComputerChoice();

  if (manusia === komputer) {
    console.log(`Hasil: Seri! Anda memilih ${manusia} dan komputer memilih ${komputer}.`);
  } else if (
    (manusia === "batu" && komputer === "gunting") ||
    (manusia === "kertas" && komputer === "batu") ||
    (manusia === "gunting" && komputer === "kertas")
  ) {
    skormanusia++;
    console.log(`Hasil: Anda menang! Anda memilih ${manusia} dan komputer memilih ${komputer}.`);
  } else {
    skorkomputer++;
    console.log(`Hasil: Komputer menang! Anda memilih ${manusia} dan komputer memilih ${komputer}.`);
  }
}

bermain();
