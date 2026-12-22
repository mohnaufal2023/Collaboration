import { Chart, registerables } from 'chart.js';

Chart.register(...registerables);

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

                        <button
                            class="topbar-icon notification-button"
                            type="button"
                        >
                            ♧
                            <span></span>
                        </button>

                        <div class="topbar-avatar">H</div>

                    </div>

                </header>

                <!-- DASHBOARD CONTENT -->
                <div class="dashboard-content">

                    <!-- WELCOME -->
                    <div class="dashboard-welcome">

                        <div>
                            <span class="welcome-label">
                                MONDAY, YOUR CREATIVE SPACE
                            </span>

                            <h1>
                                Welcome back, Hafiz <span>✦</span>
                            </h1>

                            <p>
                                Here's what's happening in your workspace today.
                            </p>
                        </div>

                        <button
                            class="create-project-button"
                            type="button"
                        >
                            <span>＋</span> Create New Project
                        </button>

                    </div>

                    <!-- STATISTICS CARDS -->
                    <section class="stats-grid">

                        <article class="stat-card stat-purple">
                            <div class="stat-top">
                                <span>Total Projects</span>
                                <span class="stat-icon">▣</span>
                            </div>
                            <h2 class="stat-number" data-target="12">0</h2>
                            <p><span>↗ 20%</span> from last month</p>
                        </article>

                        <article class="stat-card stat-pink">
                            <div class="stat-top">
                                <span>Active Tasks</span>
                                <span class="stat-icon">☑</span>
                            </div>
                            <h2 class="stat-number" data-target="8">0</h2>
                            <p><span>↗ 12%</span> from last month</p>
                        </article>

                        <article class="stat-card stat-blue">
                            <div class="stat-top">
                                <span>Completed Tasks</span>
                                <span class="stat-icon">✓</span>
                            </div>
                            <h2 class="stat-number" data-target="24">0</h2>
                            <p><span>↗ 18%</span> from last month</p>
                        </article>

                    </section>

                    <!-- PROJECT OVERVIEW -->
                    <section class="dashboard-overview">

                        <div class="overview-main">

                            <div class="section-heading">
                                <div>
                                    <span class="welcome-label">
                                        YOUR CREATIVE JOURNEY
                                    </span>
                                    <h2>Workspace Overview</h2>
                                </div>

                                <button
                                    type="button"
                                    class="view-all-button"
                                >
                                    View Details →
                                </button>
                            </div>

                            <div class="overview-visual">

                                <div class="overview-copy">
                                    <span>✦ COLLAB SPACE</span>

                                    <h2>
                                        Ideas become<br>
                                        beautiful things.
                                    </h2>

                                    <p>
                                        A shared space for creativity,
                                        collaboration, and meaningful work.
                                    </p>
                                </div>

                                <div class="overview-orb">
                                    <div class="orb-core">C</div>
                                </div>

                                <div class="overview-decoration">✿</div>

                            </div>

                        </div>

                        <div class="overview-side">

                            <div class="section-heading">
                                <div>
                                    <span class="welcome-label">TEAM</span>
                                    <h2>Collaborators</h2>
                                </div>
                            </div>

                            <div class="collaborator-item">
                                <div class="collaborator-avatar avatar-hafiz">
                                    H
                                </div>

                                <div>
                                    <strong>Hafiz</strong>
                                    <small>Workspace Admin</small>
                                </div>

                                <span class="online-indicator"></span>
                            </div>

                            <div class="collaborator-item">
                                <div class="collaborator-avatar avatar-kimi">
                                    K
                                </div>

                                <div>
                                    <strong>Kimi</strong>
                                    <small>Collaborator</small>
                                </div>

                                <span class="online-indicator"></span>
                            </div>

                            <div class="collaborator-footer">
                                <span>✦</span>
                                Two minds, one vision.
                            </div>

                        </div>

                    </section>

                    <!-- PROJECTS & ACTIVITY -->
                    <section class="dashboard-lower">

                        <!-- PROJECT PROGRESS -->
                        <div class="dashboard-panel projects-panel">

                            <div class="section-heading">
                                <div>
                                    <span class="welcome-label">
                                        KEEP MOVING FORWARD
                                    </span>
                                    <h2>Recent Projects</h2>
                                </div>

                                <button
                                    type="button"
                                    class="view-all-button"
                                >
                                    View All →
                                </button>
                            </div>

                            <div class="project-row">

                                <div class="project-symbol symbol-purple">
                                    ✦
                                </div>

                                <div class="project-info">

                                    <div class="project-title">
                                        <strong>Collab Platform</strong>
                                        <span>75%</span>
                                    </div>

                                    <small>Website Development</small>

                                    <div class="project-progress">
                                        <span style="width: 75%"></span>
                                    </div>

                                    <div class="project-meta">
                                        <span>Hafiz & Kimi</span>
                                        <span>Due: 28 Dec 2026</span>
                                    </div>

                                </div>

                            </div>

                            <div class="project-row">

                                <div class="project-symbol symbol-pink">
                                    ◇
                                </div>

                                <div class="project-info">

                                    <div class="project-title">
                                        <strong>Creative Portfolio</strong>
                                        <span>45%</span>
                                    </div>

                                    <small>UI/UX Design</small>

                                    <div class="project-progress pink-progress">
                                        <span style="width: 45%"></span>
                                    </div>

                                    <div class="project-meta">
                                        <span>Hafiz & Kimi</span>
                                        <span>Due: 05 Jan 2027</span>
                                    </div>

                                </div>

                            </div>

                            <div class="project-row">

                                <div class="project-symbol symbol-blue">
                                    ◎
                                </div>

                                <div class="project-info">

                                    <div class="project-title">
                                        <strong>Workspace Planning</strong>
                                        <span>90%</span>
                                    </div>

                                    <small>Project Management</small>

                                    <div class="project-progress blue-progress">
                                        <span style="width: 90%"></span>
                                    </div>

                                    <div class="project-meta">
                                        <span>Hafiz & Kimi</span>
                                        <span>Due: 30 Dec 2026</span>
                                    </div>

                                </div>

                            </div>

                        </div>

                        <!-- RECENT ACTIVITY -->
                        <div class="dashboard-panel activity-panel">

                            <div class="section-heading">
                                <div>
                                    <span class="welcome-label">
                                        WHAT'S HAPPENING
                                    </span>
                                    <h2>Recent Activity</h2>
                                </div>

                                <button
                                    type="button"
                                    class="view-all-button"
                                >
                                    See All →
                                </button>
                            </div>

                            <div class="activity-item">

                                <div class="activity-avatar activity-hafiz">
                                    H
                                </div>

                                <div class="activity-info">
                                    <p>
                                        <strong>Hafiz</strong>
                                        created a new project.
                                    </p>
                                    <small>Collab Platform</small>
                                    <span>Today, 09:30 AM</span>
                                </div>

                            </div>

                            <div class="activity-item">

                                <div class="activity-avatar activity-kimi">
                                    K
                                </div>

                                <div class="activity-info">
                                    <p>
                                        <strong>Kimi</strong>
                                        updated project progress.
                                    </p>
                                    <small>Creative Portfolio</small>
                                    <span>Today, 10:15 AM</span>
                                </div>

                            </div>

                            <div class="activity-item">

                                <div class="activity-avatar activity-hafiz">
                                    H
                                </div>

                                <div class="activity-info">
                                    <p>
                                        <strong>Hafiz</strong>
                                        completed a task.
                                    </p>
                                    <small>Workspace Planning</small>
                                    <span>Yesterday, 04:20 PM</span>
                                </div>

                            </div>

                            <div class="activity-footer">
                                <span>✦</span>
                                Great things happen when we collaborate.
                            </div>

                        </div>

                    </section>

                    <!-- WEEKLY PRODUCTIVITY -->
                    <section class="dashboard-panel productivity-panel">

                        <div class="section-heading">

                            <div>
                                <span class="welcome-label">
                                    YOUR PERFORMANCE
                                </span>

                                <h2>Weekly Productivity</h2>

                                <p class="productivity-description">
                                    Track your team's progress throughout the week.
                                </p>
                            </div>

                            <span class="productivity-badge">
                                This Week
                            </span>

                        </div>

                        <div class="productivity-chart">
                            <canvas id="productivityChart"></canvas>
                        </div>

                    </section>

                </div>
                <!-- END DASHBOARD CONTENT -->

            </section>
            <!-- END MAIN CONTENT -->

        </main>



        
    

    `;


    // =====================================
    // STATISTICS COUNT-UP ANIMATION
    // =====================================

    const statNumbers = document.querySelectorAll<HTMLElement>(
        '.stat-number'
    );

    statNumbers.forEach((element) => {
        const target = Number(element.dataset.target) || 0;
        const duration = 1600;
        const startTime = performance.now();

        const animateCount = (currentTime: number) => {
            const progress = Math.min(
                (currentTime - startTime) / duration,
                1
            );

            // Ease out animation
            const easedProgress = 1 - Math.pow(1 - progress, 3);

            const currentValue = Math.floor(
                easedProgress * target
            );

            element.textContent = currentValue.toString();

            if (progress < 1) {
                requestAnimationFrame(animateCount);
            } else {
                element.textContent = target.toString();
            }
        };

        requestAnimationFrame(animateCount);
    });


    // =====================================
    // WEEKLY PRODUCTIVITY CHART
    // =====================================

    const chartCanvas = document.getElementById(
        'productivityChart'
    ) as HTMLCanvasElement | null;

    if (chartCanvas) {

        // Hapus chart lama jika fungsi dipanggil kembali
        Chart.getChart(chartCanvas)?.destroy();

        new Chart(chartCanvas, {

            type: 'line',

            data: {
                labels: [
                    'Monday',
                    'Tuesday',
                    'Wednesday',
                    'Thursday',
                    'Friday',
                    'Saturday',
                    'Sunday'
                ],

                datasets: [
                    {
                        label: 'Hafiz',

                        data: [
                            35, 50, 45, 70, 65, 85, 90
                        ],

                        borderColor: '#a77bdf',
                        backgroundColor: 'rgba(167, 123, 223, 0.12)',

                        fill: true,
                        tension: 0.4,
                        borderWidth: 3,

                        pointRadius: 4,
                        pointHoverRadius: 7,
                        pointBackgroundColor: '#a77bdf',
                        pointBorderColor: '#ffffff',
                        pointBorderWidth: 2
                    },

                    {
                        label: 'Kimi',

                        data: [
                            25, 40, 55, 45, 75, 70, 85
                        ],

                        borderColor: '#e18abd',
                        backgroundColor: 'rgba(225, 138, 189, 0.08)',

                        fill: true,
                        tension: 0.4,
                        borderWidth: 3,

                        pointRadius: 4,
                        pointHoverRadius: 7,
                        pointBackgroundColor: '#e18abd',
                        pointBorderColor: '#ffffff',
                        pointBorderWidth: 2
                    }
                ]
            },

            options: {
                responsive: true,
                maintainAspectRatio: false,

                interaction: {
                    intersect: false,
                    mode: 'index'
                },

                plugins: {
                    legend: {
                        position: 'top',
                        align: 'end',

                        labels: {
                            usePointStyle: true,
                            boxWidth: 8,
                            padding: 20,

                            font: {
                                family: 'Poppins',
                                size: 11
                            }
                        }
                    },

                    tooltip: {
                        backgroundColor: '#332941',
                        padding: 12,
                        cornerRadius: 10,
                        displayColors: true
                    }
                },

                scales: {
                    y: {
                        beginAtZero: true,
                        max: 100,

                        grid: {
                            color: '#f0edf4'
                        },

                        border: {
                            display: false
                        },

                        ticks: {
                            stepSize: 20,

                            font: {
                                family: 'Poppins',
                                size: 10
                            },

                            color: '#a19aaa'
                        }
                    },

                    x: {
                        grid: {
                            display: false
                        },

                        border: {
                            display: false
                        },

                        ticks: {
                            font: {
                                family: 'Poppins',
                                size: 10
                            },

                            color: '#a19aaa'
                        }
                    }
                }
            }

        });

    }

}
