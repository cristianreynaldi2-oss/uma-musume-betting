const readline = require("readline");

const horses = [
  { horse: "Kitasan Black",    mood: "", win: false, finished: 0, bet: false, betWin: false },
  { horse: "Mejiro Ardan",     mood: "", win: false, finished: 0, bet: false, betWin: false },
  { horse: "Mihono Bourbon",   mood: "", win: false, finished: 0, bet: false, betWin: false },
  { horse: "Eishin Flash",     mood: "", win: false, finished: 0, bet: false, betWin: false },
  { horse: "Nishino Flower",   mood: "", win: false, finished: 0, bet: false, betWin: false },
  { horse: "Mejiro McQueen",   mood: "", win: false, finished: 0, bet: false, betWin: false },
  { horse: "Daiwa Scarlet",    mood: "", win: false, finished: 0, bet: false, betWin: false },
  { horse: "Special Week",     mood: "", win: false, finished: 0, bet: false, betWin: false },
  { horse: "Gold Ship",        mood: "", win: false, finished: 0, bet: false, betWin: false },
];

const moods = ["😊 Good", "😴 Sleepy", "😤 Fired Up", "😢 Sad", "🤪 Chaotic"];
const moodBoost = {
  "😊 Good":     1.3,
  "😴 Sleepy":   0.6,
  "😤 Fired Up": 1.6,
  "😢 Sad":      0.5,
  "🤪 Chaotic":  0,
};

horses.forEach(h => {
  h.mood = moods[Math.floor(Math.random() * moods.length)];
});

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

console.log("\n🏇 ===== UMA MUSUME RACE ===== 🏇\n");
console.log("MOOD KUDA HARI INI:\n");
horses.forEach((h, i) => {
  console.log(`  ${i + 1}. ${h.horse.padEnd(20)} → ${h.mood}`);
});

rl.question("\n🎯 Pilih kuda kamu (masukkan nomor 1-9): ", (answer) => {
  const pilihan = parseInt(answer);

  if (isNaN(pilihan) || pilihan < 1 || pilihan > 9) {
    console.log("❌ Pilihan tidak valid! Masukkan angka 1-9.");
    rl.close();
    return;
  }

  horses[pilihan - 1].bet = true;
  const betHorse = horses[pilihan - 1];
  console.log(`\n✅ Kamu bet ke: ${betHorse.horse} (${betHorse.mood})\n`);

  const raceResult = [...horses]
    .map(h => {
      let boost = moodBoost[h.mood];
      if (h.mood === "🤪 Chaotic") boost = Math.random() > 0.5 ? 2.0 : 0.3;
      return { ...h, score: boost * Math.random() };
    })
    .sort((a, b) => b.score - a.score);

  raceResult.forEach((h, i) => {
    const original = horses.find(x => x.horse === h.horse);
    original.finished = i + 1;
    if (i === 0) original.win = true;
  });

  const playerWin = betHorse.win;
  horses.forEach(h => h.betWin = playerWin);

  console.log("HASIL RACE:");
  console.table(horses.map(({ horse, mood, win, finished, bet, betWin }) => ({
    horse, mood, win, finished, bet, betWin
  })));

  console.log(`\n🎯 Kamu bet: ${betHorse.horse} (${betHorse.mood})`);
  console.log(`📍 Dia finish ke-${betHorse.finished}`);
  console.log(playerWin ? "🎉 MENANG! Bet kamu tepat!" : "💸 KALAH! Lebih beruntung lain kali...");

  rl.close();
});