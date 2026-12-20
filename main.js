const canvas = document.querySelector('canvas');
const ctx = canvas.getContext('2d');

// 画面の大きさ（CSSのピクセル）
const width = window.innerWidth;
const height = window.innerHeight;
// 高解像度の画面なら2など
const dpr = window.devicePixelRatio || 1;

// 見た目のサイズはCSSで、中身の解像度はdpr倍にする
canvas.style.width = `${width}px`;
canvas.style.height = `${height}px`;
canvas.width = width * dpr;
canvas.height = height * dpr;
// これで以降はCSSのピクセルで考えて描ける
ctx.scale(dpr, dpr);

// 背景を黒で塗る
ctx.fillStyle = 'black';
ctx.fillRect(0, 0, width, height);

// 星を100個
ctx.fillStyle = 'white';
const stars = [];
const starCount = 100;
for (let i = 0; i < starCount; i++) {
  const star = { x: Math.random() * width, y: Math.random() * height, r: Math.random() * 2 + 1 };
  stars.push(star);
}

const draw = (star) => {
  ctx.beginPath();
  ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
  ctx.fill();
}

for (const star of stars) {
  draw(star);
}