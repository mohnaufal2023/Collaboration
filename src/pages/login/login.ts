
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
                            <div class="orbital-ring ring-one"></div>
                            <div class="orbital-ring ring-two"></div>

                            <div class="glass-orb">
                                <div class="orb-highlight"></div>
                                <div class="orb-reflection"></div>
                            </div>
                        </div>

                        <div class="hero-text">
                            <h1>Work smarter.<br>Connect better.</h1>
                            <p>
                                Welcome to Collab. Your workspace
                                for better collaboration and productivity.
                            </p>
                        </div>
                    </div>

                    <div class="hero-bottom">
                        <span>COLLAB PLATFORM</span>
                        <span>EST. 2026</span>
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
                                <label for="username">Username</label>

                                <input
                                    type="text"
                                    id="username"
                                    class="form-control"
                                    placeholder="Enter your username"
                                    autocomplete="username"
                                    required
                                >
                            </div>

                            <div class="form-group">
                                <label for="password">Password</label>

                                <div class="password-wrapper">
                                    <input
                                        type="password"
                                        id="password"
                                        class="form-control"
                                        placeholder="Enter your password"
                                        autocomplete="current-password"
                                        required
                                        minlength="6"
                                    >

                                    <button
                                        type="button"
                                        id="togglePassword"
                                        class="toggle-password"
                                    >
                                        Show
                                    </button>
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
}
