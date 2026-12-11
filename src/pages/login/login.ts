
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
    <h1>Two Minds.<br>One Vision.</h1>

    <p>
        A shared journey of creativity, technology,
        and innovation. Built with curiosity,
        powered by collaboration.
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


    // INTERACTIVE ORB
    const heroPanel =
        document.querySelector<HTMLElement>('.hero-panel');

    const orbitalScene =
        document.querySelector<HTMLElement>('.orbital-scene');

    const glassOrb =
        document.querySelector<HTMLElement>('.glass-orb');

    heroPanel?.addEventListener('pointermove', (event: PointerEvent) => {

        if (event.pointerType === 'touch') return;

        const rect = heroPanel.getBoundingClientRect();

        const x = (event.clientX - rect.left) / rect.width;
        const y = (event.clientY - rect.top) / rect.height;

        const moveX = (x - 0.5) * 18;
        const moveY = (y - 0.5) * 18;

        orbitalScene?.style.setProperty('--orb-x', `${moveX}px`);
        orbitalScene?.style.setProperty('--orb-y', `${moveY}px`);

        const lightX = 20 + x * 60;
        const lightY = 15 + y * 60;

        glassOrb?.style.setProperty('--light-x', `${lightX}%`);
        glassOrb?.style.setProperty('--light-y', `${lightY}%`);

    });

    heroPanel?.addEventListener('pointerleave', () => {

        orbitalScene?.style.setProperty('--orb-x', '0px');
        orbitalScene?.style.setProperty('--orb-y', '0px');

        glassOrb?.style.setProperty('--light-x', '30%');
        glassOrb?.style.setProperty('--light-y', '25%');

    });


    // MAGNETIC BUTTON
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

    // RIPPLE CLICK
    loginButton?.addEventListener('click', (event: MouseEvent) => {
        const rect = loginButton.getBoundingClientRect();

        const ripple = document.createElement('span');

        ripple.className = 'btn-ripple';

        ripple.style.width = '30px';
        ripple.style.height = '30px';

        ripple.style.left = `${event.clientX - rect.left - 15}px`;
        ripple.style.top = `${event.clientY - rect.top - 15}px`;

        loginButton.appendChild(ripple);

        ripple.addEventListener('animationend', () => {
            ripple.remove();
        });
    });

}
