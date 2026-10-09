// A small nostalgic counter, local to this browser, not a global visitor total.
try {
  const previous = Number(localStorage.getItem('hagifes-visits')) || 0;
  const visits = Math.min(Math.max(0, Math.floor(previous)) + 1, 999999);
  localStorage.setItem('hagifes-visits', String(visits));
  document.querySelector('#counter').textContent = String(visits).padStart(6, '0');
} catch {
  // The page still works when browser storage is unavailable.
}

const fortunes = [
  '大吉 ♪ 今日のあなたは、主役の音！',
  '吉 ♫ 気になる曲を聴くと、いいことあるかも。',
  '大吉 ♡ 上手い下手より、楽しんだもん勝ち！',
  '吉 ☆ いつもと違う音楽に、出会える予感。',
  '大吉 ♬ あなたの「好き」が、誰かの「好き」に。',
];
let lastFortune = -1;
document.querySelector('#fortune').addEventListener('click', () => {
  const offset = 1 + Math.floor(Math.random() * (fortunes.length - 1));
  lastFortune = (lastFortune + offset) % fortunes.length;
  document.querySelector('#fortune-result').textContent = fortunes[lastFortune];
});
