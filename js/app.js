// ========================================
// Aplicación Principal
// ========================================

const app = {
    currentView: 'dashboard',
    currentParam: null,

    init() {
        this.setupNavigation();
        this.setupModal();
        this.setupFAB();
        this.navigate('dashboard');
    },

    setupNavigation() {
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const view = link.dataset.view;
                this.navigate(view);
            });
        });

        // Alternar menú móvil
        const menuToggle = document.getElementById('menuToggle');
        const nav = document.getElementById('nav');
        if (menuToggle) {
            menuToggle.addEventListener('click', () => {
                nav.classList.toggle('active');
            });
        }
    },

    setupModal() {
        const modal = document.getElementById('modal');
        const modalClose = document.getElementById('modalClose');

        modalClose.addEventListener('click', () => {
            this.closeModal();
        });

        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                this.closeModal();
            }
        });
    },

    setupFAB() {
        const fab = document.getElementById('fab');
        fab.addEventListener('click', () => {
            this.handleFAB();
        });
    },

    navigate(view, param = null) {
        this.currentView = view;
        this.currentParam = param;

        let content = '';
        switch (view) {
            case 'dashboard':
                content = this.renderDashboard();
                break;
            case 'teams':
                content = TeamsModule.render();
                break;
            case 'players':
                content = PlayersModule.render(param);
                break;
            case 'games':
                content = GamesModule.render(param);
                break;
            case 'live':
                content = LiveModule.render(param);
                break;
            case 'stats':
                content = StatsModule.render();
                break;
            default:
                content = this.renderDashboard();
        }

        document.getElementById('viewContainer').innerHTML = content;
        this.updateNavigation();
    },

    renderDashboard() {
        const teams = dataManager.getTeams();
        const games = dataManager.getGames();
        const upcomingGames = games
            .filter(g => g.estado === 'programado' || g.estado === 'en_curso')
            .sort((a, b) => a.fecha - b.fecha)
            .slice(0, 5);

        return `
            <div class="dashboard-view">
                <div class="card">
                    <div class="card-body text-center" style="background: linear-gradient(135deg, var(--primary) 0%, var(--primary-dark) 100%); color: white; border-radius: var(--radius-lg);">
                        <div style="display: flex; flex-direction: column; align-items: center; gap: 1rem;">
                            <img src="assets/logo.jpg" alt="Logo" style="height: 80px; border-radius: 12px; box-shadow: 0 4px 8px rgba(0,0,0,0.3);">
                            <h1 style="font-size: 1.75rem; margin: 0;">Baloncesto Arcangel</h1>
                        </div>
                        <p style="opacity: 0.9; margin-top: 0.5rem;">Estadísticas</p>
                    </div>
                </div>

                <div class="grid" style="grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));">
                    <div class="card text-center" onclick="app.navigate('teams')" style="cursor: pointer;">
                        <div class="card-body">
                            <div style="font-size: 3rem;">🏀</div>
                            <div style="font-size: 2rem; font-weight: bold; color: var(--primary);">${teams.length}</div>
                            <div class="text-muted">Equipos</div>
                        </div>
                    </div>
                    
                    <div class="card text-center" onclick="app.navigate('players')" style="cursor: pointer;">
                        <div class="card-body">
                            <div style="font-size: 3rem;">👥</div>
                            <div style="font-size: 2rem; font-weight: bold; color: var(--secondary);">${dataManager.getPlayers().length}</div>
                            <div class="text-muted">Jugadores</div>
                        </div>
                    </div>
                    
                    <div class="card text-center" onclick="app.navigate('games')" style="cursor: pointer;">
                        <div class="card-body">
                            <div style="font-size: 3rem;">📅</div>
                            <div style="font-size: 2rem; font-weight: bold; color: var(--accent);">${games.length}</div>
                            <div class="text-muted">Partidos</div>
                        </div>
                    </div>
                </div>

                ${upcomingGames.length > 0 ? `
                    <div class="card">
                        <div class="card-header">
                            <h2 class="card-title">Próximos Partidos</h2>
                        </div>
                        <div class="card-body">
                            <div class="list">
                                ${upcomingGames.map(game => {
            const team = dataManager.getTeam(game.equipoLocal);
            const date = new Date(game.fecha);
            const dateStr = date.toLocaleDateString('es-ES', { day: 'numeric', month: 'short' });
            const timeStr = date.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' });

            return `
                                        <div class="list-item" onclick="LiveModule.startGame('${game.id}')" style="cursor: pointer;">
                                            <div>
                                                <div style="font-weight: bold;">${team?.nombre} vs ${game.equipoVisitante}</div>
                                                <div class="text-muted" style="font-size: 0.875rem;">${dateStr} • ${timeStr}</div>
                                            </div>
                                            <div>
                                                ${game.estado === 'en_curso' ?
                    '<span style="background: var(--success); color: white; padding: 0.25rem 0.5rem; border-radius: 0.25rem; font-size: 0.75rem;">🔴 EN VIVO</span>' :
                    '<span style="background: var(--warning); color: white; padding: 0.25rem 0.5rem; border-radius: 0.25rem; font-size: 0.75rem;">Programado</span>'
                }
                                            </div>
                                        </div>
                                    `;
        }).join('')}
                            </div>
                        </div>
                    </div>
                ` : `
                    <div class="card">
                        <div class="card-body text-center text-muted">
                            <p style="font-size: 2rem;">📅</p>
                            <p>No hay partidos programados</p>
                            <button class="btn btn-primary mt-2" onclick="app.navigate('games')">
                                Programar Partido
                            </button>
                        </div>
                    </div>
                `}
            </div>
        `;
    },

    updateNavigation() {
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
            if (link.dataset.view === this.currentView) {
                link.classList.add('active');
            }
        });
        this.updateFAB();
    },

    updateFAB() {
        const fab = document.getElementById('fab');
        if (this.currentView === 'live') {
            fab.style.display = 'none';
        } else {
            fab.style.display = 'flex';
        }
    },

    handleFAB() {
        switch (this.currentView) {
            case 'teams':
                TeamsModule.showCreateForm();
                break;
            case 'players':
                PlayersModule.showCreateForm();
                break;
            case 'games':
                GamesModule.showCreateForm();
                break;
            default:
                this.showQuickActions();
        }
    },

    showQuickActions() {
        const html = `
            <h2 class="mb-3">Acción Rápida</h2>
            <div style="display: grid; gap: 1rem;">
                <button class="btn btn-primary btn-lg" onclick="app.closeModal(); TeamsModule.showCreateForm();">
                    🏀 Nuevo Equipo
                </button>
                <button class="btn btn-primary btn-lg" onclick="app.closeModal(); PlayersModule.showCreateForm();">
                    👤 Nuevo Jugador
                </button>
                <button class="btn btn-primary btn-lg" onclick="app.closeModal(); GamesModule.showCreateForm();">
                    📅 Nuevo Partido
                </button>
            </div>
        `;
        this.showModal(html);
    },

    showModal(html) {
        const modal = document.getElementById('modal');
        const modalBody = document.getElementById('modalBody');
        modalBody.innerHTML = html;
        modal.classList.add('active');
    },

    closeModal() {
        const modal = document.getElementById('modal');
        modal.classList.remove('active');
    }
};

// Inicializar aplicación cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    app.init();
});
