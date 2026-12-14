// FATEWEAVER — the living constellation behind every room
(function () {
    const FW = window.FW;
    const canvas = document.getElementById('constellation');
    const ctx = canvas.getContext('2d');
    let particles = [];

    function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }

    function create() {
        particles = [];
        const count = Math.floor((canvas.width * canvas.height) / 8000);
        for (let i = 0; i < count; i++) {
            particles.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                size: Math.random() * 2 + 0.5,
                opacity: Math.random() * 0.6 + 0.2,
                vx: (Math.random() - 0.5) * 0.15,
                vy: (Math.random() - 0.5) * 0.15,
                twinkle: Math.random() * 0.015 + 0.005,
                type: Math.random() > 0.7 ? 'star' : 'dot'
            });
        }
    }

    function drawStar(p) {
        const spikes = 4;
        const outer = p.size * 2;
        const inner = p.size;
        ctx.beginPath();
        for (let i = 0; i < spikes * 2; i++) {
            const r = i % 2 === 0 ? outer : inner;
            const a = (i * Math.PI) / spikes;
            const x = p.x + Math.cos(a) * r;
            const y = p.y + Math.sin(a) * r;
            i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
        }
        ctx.closePath();
        ctx.fillStyle = `rgba(201, 169, 97, ${p.opacity})`;
        ctx.fill();
    }

    function drawDot(p) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(201, 169, 97, ${p.opacity})`;
        ctx.fill();
        if (p.size > 1.5) {
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size * 3, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(212, 175, 55, ${p.opacity * 0.08})`;
            ctx.fill();
        }
    }

    function frame(move) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(p => {
            if (move) {
                p.x += p.vx;
                p.y += p.vy;
                if (p.x < 0) p.x = canvas.width;
                if (p.x > canvas.width) p.x = 0;
                if (p.y < 0) p.y = canvas.height;
                if (p.y > canvas.height) p.y = 0;
                p.opacity += Math.sin(Date.now() * p.twinkle) * 0.003;
                p.opacity = Math.max(0.1, Math.min(0.8, p.opacity));
            }
            p.type === 'star' ? drawStar(p) : drawDot(p);
        });
        particles.forEach((a, i) => {
            for (let j = i + 1; j < particles.length; j++) {
                const b = particles[j];
                const dist = Math.hypot(b.x - a.x, b.y - a.y);
                if (dist < 150) {
                    ctx.beginPath();
                    ctx.moveTo(a.x, a.y);
                    ctx.lineTo(b.x, b.y);
                    ctx.strokeStyle = `rgba(201, 169, 97, ${(1 - dist / 150) * 0.12})`;
                    ctx.lineWidth = 0.5;
                    ctx.stroke();
                }
            }
        });
    }

    function loop() {
        frame(true);
        requestAnimationFrame(loop);
    }

    function init() {
        resize();
        create();
        window.addEventListener('resize', () => {
            resize();
            create();
            if (FW.util.reducedMotion) frame(false);
        });
        if (FW.util.reducedMotion) frame(false);
        else loop();
    }

    FW.sky = { init };
})();
