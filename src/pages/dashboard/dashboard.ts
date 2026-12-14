export function renderDashboard(): void {
    const app = document.querySelector<HTMLDivElement>('#app');

    if (!app) return;

    app.innerHTML = `
        <main class="dashboard-page">

            <!-- SIDEBAR -->
            <aside class="dashboard-sidebar">

                <div class="sidebar-brand">
                    <div class="brand-icon">C</div>
                    <span>Collab</span>
                </div>

                <div class="sidebar-workspace">
                    <div class="workspace-avatar">C</div>
                    <div>
                        <strong>Collab Workspace</strong>
                        <small>Personal workspace</small>
                    </div>
                    <span class="workspace-arrow">⌄</span>
                </div>

                <nav class="sidebar-nav">

                    <span class="nav-heading">WORKSPACE</span>

                    <a href="#" class="nav-link active">
                        <span>▦</span>
                        Dashboard
                    </a>

                    <a href="#" class="nav-link">
                        <span>▣</span>
                        My Projects
                    </a>

                    <a href="#" class="nav-link">
                        <span>☑</span>
                        My Tasks
                    </a>

                    <a href="#" class="nav-link">
                        <span>▤</span>
                        Calendar
                    </a>

                    <span class="nav-heading nav-heading-spaced">
                        GENERAL
                    </span>

                    <a href="#" class="nav-link">
                        <span>✉</span>
                        Messages
                    </a>

                    <a href="#" class="nav-link">
                        <span>⚙</span>
                        Settings
                    </a>

                </nav>

                <div class="sidebar-bottom">
                    <div class="sidebar-help">
                        <span>✦</span>
                        <strong>Need some help?</strong>
                        <small>We're here to help you.</small>
                        <button type="button">Get Support</button>
                    </div>

                    <div class="sidebar-profile">
                        <div class="profile-avatar">H</div>
                        <div>
                            <strong>Hafiz</strong>
                            <small>Workspace Admin</small>
                        </div>
                        <span>•••</span>
                    </div>
                </div>

            </aside>

            <!-- MAIN CONTENT -->
            <section class="dashboard-main">

                <!-- TOPBAR -->
                <header class="dashboard-topbar">

                    <div class="topbar-breadcrumb">
                        <span>Workspace</span>
                        <span>/</span>
                        <strong>Dashboard</strong>
                    </div>

                    <div class="topbar-actions">

                        <label class="dashboard-search">
                            <span>⌕</span>
                            <input
                                type="search"
                                placeholder="Search anything..."
                            >
                            <kbd>⌘ K</kbd>
                        </label>

                        <button class="topbar-icon" type="button">
                            ♧
                        </button>

                        <button class="topbar-icon notification-button"
                            type="button">
                            ♧
                            <span></span>
                        </button>

                        <div class="topbar-avatar">H</div>

                    </div>

                </header>

                <!-- DASHBOARD CONTENT -->
                <div class="dashboard-content">

                    <div class="dashboard-welcome">
                        <div>
                            <span class="welcome-label">
                                MONDAY, YOUR CREATIVE SPACE
                            </span>

                            <h1>Welcome back, Hafiz <span>✦</span></h1>

                            <p>
                                Here's what's happening in your workspace today.
                            </p>
                        </div>

                        <button class="create-project-button" type="button">
                            <span>＋</span> Create New Project
                        </button>
                    </div>

                    <!-- CONTENT WILL BE ADDED NEXT -->

                    <div class="dashboard-placeholder">
                        <div class="placeholder-icon">✧</div>
                        <h2>Your workspace starts here.</h2>
                        <p>
                            Your projects, tasks, and ideas will live here.
                        </p>
                    </div>

                </div>

            </section>

        </main>
    `;
}
