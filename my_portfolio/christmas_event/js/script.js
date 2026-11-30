//マウスストーカー
const canvas = document.getElementById('magic-canvas');
const ctx = canvas.getContext('2d');

function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener('resize', resize);
resize();

const particles = [];
const colors = ['#FFFACD', '#FFFFE0', '#F9E79F', '#F5D76E', '#F7E7CE', '#FFD700', '#D4AF37'];

let mouse = { x: -1000, y: -1000 };
let lastMouse = { x: -1000, y: -1000 };
let isMoving = false;
let stopTimeout;

document.addEventListener('pointermove', (e) => {
    lastMouse.x = mouse.x === -1000 ? e.clientX : mouse.x;
    lastMouse.y = mouse.y === -1000 ? e.clientY : mouse.y;
    mouse.x = e.clientX;
    mouse.y = e.clientY;

    isMoving = true;

    clearTimeout(stopTimeout);
    stopTimeout = setTimeout(() => {
        isMoving = false;
    }, 30);

    spawnParticles();
});

function spawnParticles() {
    const vx = mouse.x - lastMouse.x;
    const vy = mouse.y - lastMouse.y;
    const speed = Math.hypot(vx, vy);

    const steps = Math.max(1, Math.floor(speed / 2));

    for (let i = 0; i < steps; i++) {
        const progress = i / steps;
        const px = lastMouse.x + vx * progress;
        const py = lastMouse.y + vy * progress;

        for (let j = 0; j < 3; j++) {
            particles.push(new Particle(px, py, speed));
        }
    }
}

class Particle {
    constructor(x, y, speed) {
        this.x = x;
        this.y = y;

        const spread = speed * 0.05 + 1;
        this.x += (Math.random() - 0.5) * spread * 4;
        this.y += (Math.random() - 0.5) * spread * 4;

        const angle = Math.random() * Math.PI * 2;
        const velocity = Math.random() * 1.5;
        this.vx = Math.cos(angle) * velocity;
        this.vy = Math.sin(angle) * velocity;

        this.life = 1.0;
        this.size = Math.random() * 1.5 + 0.5;
        this.color = colors[Math.floor(Math.random() * colors.length)];

        let baseDecay = 0.02;
        if (speed > 15) {
            baseDecay = 0.005;
        } else if (speed > 5) {
            baseDecay = 0.015;
        } else {
            baseDecay = 0.04;
        }
        this.decay = baseDecay + (Math.random() * 0.01);
    }

    update() {

        this.vx *= 0.95;
        this.vy *= 0.95;

        if (!isMoving) {

            const dist = Math.hypot(mouse.x - this.x, mouse.y - this.y);

            const vanishSpeed = 1 + (dist * 0.015);

            this.life -= this.decay * vanishSpeed;
        } else {

            this.life -= this.decay;
        }

        this.x += this.vx;
        this.y += this.vy;
    }

    draw() {
        ctx.globalAlpha = Math.max(0, this.life);
        ctx.fillStyle = this.color;

        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.globalCompositeOperation = 'screen';

    for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.update();

        if (p.life <= 0) {
            particles.splice(i, 1);
        } else {
            p.draw();
        }
    }

    requestAnimationFrame(animate);
}

animate();

//SPナビゲーション
document.addEventListener('DOMContentLoaded', () => {
    // ボタンとメニューの要素を取得
    const btn = document.getElementById('js_hamburger');
    const nav = document.getElementById('sp_nav');
    // メニュー内のリンクをすべて取得
    const links = nav.querySelectorAll('.line a');

    // 1. ボタンをクリックした時の処理（開閉）
    btn.addEventListener('click', () => {
        btn.classList.toggle('is-active');
        nav.classList.toggle('is-active');
        
        // メニュー展開時に背景がスクロールしてしまうのを防ぐ
        if (btn.classList.contains('is-active')) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
    });

    // 2. メニュー内のリンクをクリックした時の処理（自動で閉じる）
    links.forEach(link => {
        link.addEventListener('click', () => {
            // リンクを押したらアクティブ状態を解除
            btn.classList.remove('is-active');
            nav.classList.remove('is-active');
            // 背景スクロールを元に戻す
            document.body.style.overflow = '';
        });
    });
});



//西暦を取得
const fullYear = new Date().getFullYear();
if (fullYear >= 2027) {
    document.getElementById('thisYear').textContent = `2026 - ${fullYear}`;
} else {
    document.getElementById('thisYear').textContent = fullYear;
}



//カーテン関連
   window.addEventListener('load', () => {
      const curtain = document.getElementById('js-curtain');
      const toggle = document.getElementById('js-curtain-toggle');
      const leftPanel = document.querySelector('.curtain__panel--left');

      if (!curtain || !toggle || !leftPanel) return;

      // 1. ページ読み込み完了後、0.4秒（400ms）待ってからカーテンを開く
      setTimeout(() => {
        toggle.checked = false;
      }, 400);

      // 2. @keyframes アニメーション完了時（animationend）に完全に display: none にする
      leftPanel.addEventListener('animationend', () => {
        curtain.style.display = 'none';
      });
    });