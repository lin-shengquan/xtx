class Starfield {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.stars = [];
        this.shootingStars = [];
        this.resize();
        this.init();
        window.addEventListener('resize', () => this.resize());
    }

    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }

    init() {
        const starCount = siteConfig.starCount || 300;
        this.stars = [];
        
        for (let i = 0; i < starCount; i++) {
            this.stars.push({
                x: Math.random() * this.canvas.width,
                y: Math.random() * this.canvas.height,
                size: Math.random() * 2 + 0.5,
                speed: Math.random() * 0.5 + 0.1,
                opacity: Math.random() * 0.8 + 0.2,
                twinkleSpeed: Math.random() * 0.02 + 0.01,
                twinkleDirection: Math.random() > 0.5 ? 1 : -1,
                color: this.getRandomColor()
            });
        }
    }

    getRandomColor() {
        const colors = [
            '#ffffff',
            '#a29bfe',
            '#74b9ff',
            '#ffeaa7',
            '#fab1a0',
            '#81ecec'
        ];
        return colors[Math.floor(Math.random() * colors.length)];
    }

    createShootingStar() {
        if (Math.random() < 0.005) {
            const startX = Math.random() * this.canvas.width;
            const startY = Math.random() * this.canvas.height * 0.5;
            
            this.shootingStars.push({
                x: startX,
                y: startY,
                length: Math.random() * 80 + 40,
                speed: Math.random() * 10 + 8,
                angle: Math.PI / 4 + (Math.random() - 0.5) * 0.5,
                opacity: 1
            });
        }
    }

    update() {
        this.stars.forEach(star => {
            star.y += star.speed;
            star.opacity += star.twinkleSpeed * star.twinkleDirection;
            
            if (star.opacity >= 1 || star.opacity <= 0.2) {
                star.twinkleDirection *= -1;
            }
            
            if (star.y > this.canvas.height) {
                star.y = 0;
                star.x = Math.random() * this.canvas.width;
            }
        });

        this.createShootingStar();

        this.shootingStars = this.shootingStars.filter(star => {
            star.x += Math.cos(star.angle) * star.speed;
            star.y += Math.sin(star.angle) * star.speed;
            star.opacity -= 0.02;
            
            return star.opacity > 0 && 
                   star.x < this.canvas.width && 
                   star.y < this.canvas.height;
        });
    }

    draw() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        const gradient = this.ctx.createRadialGradient(
            this.canvas.width / 2, this.canvas.height / 2, 0,
            this.canvas.width / 2, this.canvas.height / 2, this.canvas.width / 2
        );
        gradient.addColorStop(0, '#1a1a3e');
        gradient.addColorStop(0.5, '#0f0f2a');
        gradient.addColorStop(1, '#0a0a1a');
        this.ctx.fillStyle = gradient;
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

        this.stars.forEach(star => {
            this.ctx.beginPath();
            this.ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
            this.ctx.fillStyle = star.color;
            this.ctx.globalAlpha = star.opacity;
            this.ctx.fill();
            
            if (star.size > 1.5) {
                this.ctx.beginPath();
                this.ctx.arc(star.x, star.y, star.size * 2, 0, Math.PI * 2);
                const glow = this.ctx.createRadialGradient(
                    star.x, star.y, 0,
                    star.x, star.y, star.size * 2
                );
                glow.addColorStop(0, star.color);
                glow.addColorStop(1, 'transparent');
                this.ctx.fillStyle = glow;
                this.ctx.globalAlpha = star.opacity * 0.3;
                this.ctx.fill();
            }
        });

        this.ctx.globalAlpha = 1;

        this.shootingStars.forEach(star => {
            const tailX = star.x - Math.cos(star.angle) * star.length;
            const tailY = star.y - Math.sin(star.angle) * star.length;
            
            const gradient = this.ctx.createLinearGradient(star.x, star.y, tailX, tailY);
            gradient.addColorStop(0, `rgba(255, 255, 255, ${star.opacity})`);
            gradient.addColorStop(1, 'transparent');
            
            this.ctx.beginPath();
            this.ctx.moveTo(star.x, star.y);
            this.ctx.lineTo(tailX, tailY);
            this.ctx.strokeStyle = gradient;
            this.ctx.lineWidth = 2;
            this.ctx.stroke();
        });
    }

    animate() {
        this.update();
        this.draw();
        requestAnimationFrame(() => this.animate());
    }

    start() {
        this.animate();
    }
}