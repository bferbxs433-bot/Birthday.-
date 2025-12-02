const canvas = document.getElementById("space");
const ctx = canvas.getContext("2d");

let W, H;

function resize() {
    W = canvas.width = window.innerWidth;
        H = canvas.height = window.innerHeight;
        }
        resize();
        window.addEventListener("resize", resize);

        // ----- Stars -----
        let stars = [];

        function createStars() {
            stars = [];
                const count = Math.floor(W * H / 6000);

                    for (let i = 0; i < count; i++) {
                            stars.push({
                                        x: Math.random() * W,
                                                    y: Math.random() * H,
                                                                size: Math.random() * 1.2 + 0.2,
                                                                            alpha: Math.random(),
                                                                                        speed: Math.random() * 0.0008 + 0.0002,
                                                                                                    phase: Math.random() * Math.PI * 2
                                                                                                            });
                                                                                                                }
                                                                                                                }
                                                                                                                createStars();

                                                                                                                // ----- Meteors -----
                                                                                                                let meteors = [];

                                                                                                                function spawnMeteor() {
                                                                                                                    const angle = (Math.random() * 20 - 10) * (Math.PI / 180);

                                                                                                                        meteors.push({
                                                                                                                                x: -50,
                                                                                                                                        y: Math.random() * H * 0.7,
                                                                                                                                                length: Math.random() * 80 + 60,
                                                                                                                                                        speed: Math.random() * 8 + 6,
                                                                                                                                                                angle,
                                                                                                                                                                        life: 0,
                                                                                                                                                                                maxLife: Math.random() * 150 + 120
                                                                                                                                                                                    });
                                                                                                                                                                                    }

                                                                                                                                                                                    setInterval(spawnMeteor, 1500);

                                                                                                                                                                                    // ----- Draw -----
                                                                                                                                                                                    function draw() {
                                                                                                                                                                                        ctx.clearRect(0, 0, W, H);

                                                                                                                                                                                            // Stars
                                                                                                                                                                                                for (let s of stars) {
                                                                                                                                                                                                        s.alpha += s.speed;
                                                                                                                                                                                                                ctx.globalAlpha = 0.5 + Math.sin(s.alpha + s.phase) * 0.5;

                                                                                                                                                                                                                        ctx.fillStyle = "white";
                                                                                                                                                                                                                                ctx.beginPath();
                                                                                                                                                                                                                                        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
                                                                                                                                                                                                                                                ctx.fill();
                                                                                                                                                                                                                                                    }

                                                                                                                                                                                                                                                        // Meteors
                                                                                                                                                                                                                                                            ctx.globalAlpha = 1;
                                                                                                                                                                                                                                                                for (let i = meteors.length - 1; i >= 0; i--) {
                                                                                                                                                                                                                                                                        const m = meteors[i];

                                                                                                                                                                                                                                                                                m.x += Math.cos(m.angle) * m.speed;
                                                                                                                                                                                                                                                                                        m.y += Math.sin(m.angle) * m.speed;
                                                                                                                                                                                                                                                                                                m.life++;

                                                                                                                                                                                                                                                                                                        const tx = m.x - Math.cos(m.angle) * m.length;
                                                                                                                                                                                                                                                                                                                const ty = m.y - Math.sin(m.angle) * m.length;

                                                                                                                                                                                                                                                                                                                        const grad = ctx.createLinearGradient(m.x, m.y, tx, ty);
                                                                                                                                                                                                                                                                                                                                grad.addColorStop(0, "rgba(255,255,255,1)");
                                                                                                                                                                                                                                                                                                                                        grad.addColorStop(1, "rgba(255,255,255,0)");

                                                                                                                                                                                                                                                                                                                                                ctx.strokeStyle = grad;
                                                                                                                                                                                                                                                                                                                                                        ctx.lineWidth = 2;

                                                                                                                                                                                                                                                                                                                                                                ctx.beginPath();
                                                                                                                                                                                                                                                                                                                                                                        ctx.moveTo(m.x, m.y);
                                                                                                                                                                                                                                                                                                                                                                                ctx.lineTo(tx, ty);
                                                                                                                                                                                                                                                                                                                                                                                        ctx.stroke();

                                                                                                                                                                                                                                                                                                                                                                                                if (m.life > m.maxLife) meteors.splice(i, 1);
                                                                                                                                                                                                                                                                                                                                                                                                    }

                                                                                                                                                                                                                                                                                                                                                                                                        requestAnimationFrame(draw);
                                                                                                                                                                                                                                                                                                                                                                                                        }

                                                                                                                                                                                                                                                                                                                                                                                                        draw();