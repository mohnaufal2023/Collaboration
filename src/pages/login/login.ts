export function renderLogin(): void {
    const app = document.querySelector<HTMLDivElement>('#app');

    if (!app) return;

    app.innerHTML = `
        <main class="login-page">

            <div class="login-container">

                <!-- LEFT PANEL -->
                <section class="hero-panel">

                    <div class="hero-glow"></div>

                    <div class="hero-content">
                        <div class="hero-label">
                            <span class="status-dot"></span>
                            COLLAB EXPERIENCE
                        </div>

                        

<div class="orbital-scene">

    <!-- Interactive Particle Network -->
    <canvas class="particle-network"></canvas>

    <!-- Orbital Rings -->
    <div class="orbital-ring ring-one"></div>
    <div class="orbital-ring ring-two"></div>

    <!-- Floating Particles -->
    <div class="particles">
        <span class="particle particle-one"></span>
        <span class="particle particle-two"></span>
        <span class="particle particle-three"></span>
        <span class="particle particle-four"></span>
        <span class="particle particle-five"></span>
        <span class="particle particle-six"></span>
    </div>

    <!-- Main Glass Orb -->
    <div class="glass-orb">
        <div class="orb-highlight"></div>
        <div class="orb-reflection"></div>
    </div>

</div>


                       
<div class="hero-text">
    <span class="hero-eyebrow">
        A SPACE WHERE IDEAS CONNECT
    </span>

    <h1>
        Two Minds.<br>
        <span>One Universe.</span>
    </h1>

    <p>
        Different perspectives, one shared direction.
        We turn imagination into meaningful creations,
        one idea at a time.
    </p>
</div>

                    </div>

                   <div class="hero-bottom">
    <span>COLLAB PROJECT</span>
    <span>BY HAFIZ & KIMI</span>
</div>

                </section>

                <!-- RIGHT PANEL -->
                <section class="form-panel">

                    <div class="form-content">

                        <div class="login-brand">
                            <div class="brand-icon">C</div>
                            <span>Collab</span>
                        </div>

                        <div class="login-heading">
                            <h2>Welcome Back</h2>
                            <p>Sign in to access your workspace</p>
                        </div>

                        <form id="loginForm">

                            
<div class="form-group">
    <div class="floating-field">

        <span class="field-icon">@</span>

        <input
            type="text"
            id="username"
            class="form-control"
            placeholder=" "
            autocomplete="username"
            required
        >

        <label for="username">Username</label>

        <span class="field-line"></span>

    </div>
</div>

<div class="form-group">
    <div class="floating-field">

        <span class="field-icon">✦</span>

        <input
            type="password"
            id="password"
            class="form-control"
            placeholder=" "
            autocomplete="current-password"
            required
            minlength="6"
        >

        <label for="password">Password</label>

        <button
            type="button"
            id="togglePassword"
            class="toggle-password"
        >
            Show
        </button>

        <span class="field-line"></span>

    </div>
</div>


                            <div class="login-options">
                                <label class="remember-label">
                                    <input
                                        type="checkbox"
                                        id="remember"
                                    >
                                    <span>Remember me</span>
                                </label>

                                <a href="#" class="forgot-link">
                                    Forgot Password?
                                </a>
                            </div>

                            <button type="submit" class="btn-login">
                                Sign In
                                <span>→</span>
                            </button>

                            <div
                                id="loginMessage"
                                class="login-message"
                            ></div>

                        </form>

                        <div class="login-footer">
                            <span>Secure access to your workspace</span>
                        </div>

                    </div>

                </section>

            </div>

        </main>
    `;



    // ===================================
    // ELEMENT REFERENCES
    // ===================================

    const heroPanel =
        document.querySelector<HTMLElement>('.hero-panel');

    const scene =
        document.querySelector<HTMLElement>('.orbital-scene');

    const canvas =
        document.querySelector<HTMLCanvasElement>('.particle-network');

    const orbitalScene =
        document.querySelector<HTMLElement>('.orbital-scene');

    const glassOrb =
        document.querySelector<HTMLElement>('.glass-orb');


    // ===================================
    // INTERACTIVE PARTICLE NETWORK
    // ===================================

    if (scene && canvas) {
        const ctx = canvas.getContext('2d');

        if (ctx) {
            type Particle = {
                x: number;
                y: number;
                vx: number;
                vy: number;
                radius: number;
            };

            const particles: Particle[] = [];
            const particleCount = 55;

            let width = 0;
            let height = 0;

            const mouse = {
                x: -1000,
                y: -1000,
            };

            // Canvas sizing
            const resizeCanvas = () => {
                const rect = scene.getBoundingClientRect();
                const dpr = Math.min(window.devicePixelRatio || 1, 2);

                width = rect.width;
                height = rect.height;

                canvas.width = width * dpr;
                canvas.height = height * dpr;

                ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            };

            resizeCanvas();

            // Create particles
            for (let i = 0; i < particleCount; i++) {
                particles.push({
                    x: Math.random() * width,
                    y: Math.random() * height,
                    vx: (Math.random() - 0.5) * 0.45,
                    vy: (Math.random() - 0.5) * 0.45,
                    radius: Math.random() * 1.8 + 1,
                });
            }

            // Mouse tracking
            scene.addEventListener('pointermove', (event: PointerEvent) => {
                const rect = scene.getBoundingClientRect();

                mouse.x = event.clientX - rect.left;
                mouse.y = event.clientY - rect.top;
            });

            scene.addEventListener('pointerleave', () => {
                mouse.x = -1000;
                mouse.y = -1000;
            });

            // Main animation
            const animateParticles = () => {
                ctx.clearRect(0, 0, width, height);

                particles.forEach((particle) => {
                    particle.x += particle.vx;
                    particle.y += particle.vy;

                    // Bounce at canvas boundaries
                    if (particle.x <= 0 || particle.x >= width) {
                        particle.vx *= -1;
                    }

                    if (particle.y <= 0 || particle.y >= height) {
                        particle.vy *= -1;
                    }

                    // Mouse interaction
                    const dx = mouse.x - particle.x;
                    const dy = mouse.y - particle.y;
                    const distance = Math.sqrt(dx * dx + dy * dy);

                    if (distance < 120 && distance > 0) {
                        const force = (120 - distance) / 120;

                        particle.x -= (dx / distance) * force * 0.8;
                        particle.y -= (dy / distance) * force * 0.8;
                    }

                    // Draw particle
                    ctx.beginPath();
                    ctx.arc(
                        particle.x,
                        particle.y,
                        particle.radius,
                        0,
                        Math.PI * 2
                    );

                    ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
                    ctx.fill();
                });

                // Connect nearby particles
                for (let i = 0; i < particles.length; i++) {
                    for (let j = i + 1; j < particles.length; j++) {
                        const dx = particles[i].x - particles[j].x;
                        const dy = particles[i].y - particles[j].y;
                        const distance = Math.sqrt(dx * dx + dy * dy);

                        if (distance < 115) {
                            const opacity = (1 - distance / 115) * 0.35;

                            ctx.beginPath();
                            ctx.moveTo(particles[i].x, particles[i].y);
                            ctx.lineTo(particles[j].x, particles[j].y);

                            ctx.strokeStyle =
                                `rgba(255, 255, 255, ${opacity})`;

                            ctx.lineWidth = 0.8;
                            ctx.stroke();
                        }
                    }
                }

                requestAnimationFrame(animateParticles);
            };

            animateParticles();

            // Responsive canvas
            const resizeObserver = new ResizeObserver(() => {
                resizeCanvas();
            });

            resizeObserver.observe(scene);
        }
    }


    // ===================================
    // CURSOR SPOTLIGHT + INTERACTIVE ORB
    // ===================================

    heroPanel?.addEventListener('pointermove', (event: PointerEvent) => {
        if (event.pointerType === 'touch') return;

        const rect = heroPanel.getBoundingClientRect();

        const x = (event.clientX - rect.left) / rect.width;
        const y = (event.clientY - rect.top) / rect.height;

        // Cursor spotlight
        heroPanel.style.setProperty(
            '--spotlight-x',
            `${event.clientX - rect.left}px`
        );

        heroPanel.style.setProperty(
            '--spotlight-y',
            `${event.clientY - rect.top}px`
        );

        heroPanel.classList.add('spotlight-active');

        // Orb movement
        const moveX = (x - 0.5) * 18;
        const moveY = (y - 0.5) * 18;

        orbitalScene?.style.setProperty('--orb-x', `${moveX}px`);
        orbitalScene?.style.setProperty('--orb-y', `${moveY}px`);

        // Orb light reflection
        const lightX = 20 + x * 60;
        const lightY = 15 + y * 60;

        glassOrb?.style.setProperty('--light-x', `${lightX}%`);
        glassOrb?.style.setProperty('--light-y', `${lightY}%`);
    });

    heroPanel?.addEventListener('pointerleave', () => {
        heroPanel.classList.remove('spotlight-active');

        orbitalScene?.style.setProperty('--orb-x', '0px');
        orbitalScene?.style.setProperty('--orb-y', '0px');

        glassOrb?.style.setProperty('--light-x', '30%');
        glassOrb?.style.setProperty('--light-y', '25%');
    });


    // ===================================
    // PASSWORD VISIBILITY
    // ===================================

    const password =
        document.querySelector<HTMLInputElement>('#password');

    const toggle =
        document.querySelector<HTMLButtonElement>('#togglePassword');

    const form =
        document.querySelector<HTMLFormElement>('#loginForm');

    const message =
        document.querySelector<HTMLDivElement>('#loginMessage');

    toggle?.addEventListener('click', () => {
        if (!password) return;

        const visible = password.type === 'password';

        password.type = visible ? 'text' : 'password';
        toggle.textContent = visible ? 'Hide' : 'Show';
    });


    // ===================================
    // LOGIN FORM VALIDATION
    // ===================================

    form?.addEventListener('submit', (event: SubmitEvent) => {
        event.preventDefault();

        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }

        if (message) {
            message.textContent = 'Form berhasil divalidasi!';
            message.className = 'login-message success';
        }
    });


    // ===================================
    // MAGNETIC LOGIN BUTTON
    // ===================================

    const loginButton =
        document.querySelector<HTMLButtonElement>('.btn-login');

    loginButton?.addEventListener('pointermove', (event: PointerEvent) => {
        if (event.pointerType === 'touch') return;

        const rect = loginButton.getBoundingClientRect();

        const x = event.clientX - rect.left - rect.width / 2;
        const y = event.clientY - rect.top - rect.height / 2;

        loginButton.style.transform =
            `translate(${x * 0.12}px, ${y * 0.18}px)`;
    });

    loginButton?.addEventListener('pointerleave', () => {
        loginButton.style.transform = '';
    });


    // ===================================
    // BUTTON RIPPLE EFFECT
    // ===================================

    loginButton?.addEventListener('click', (event: MouseEvent) => {
        const rect = loginButton.getBoundingClientRect();

        const ripple = document.createElement('span');

        ripple.className = 'btn-ripple';

        ripple.style.width = '30px';
        ripple.style.height = '30px';

        ripple.style.left =
            `${event.clientX - rect.left - 15}px`;

        ripple.style.top =
            `${event.clientY - rect.top - 15}px`;

        loginButton.appendChild(ripple);

        ripple.addEventListener('animationend', () => {
            ripple.remove();
        });
    });

}

