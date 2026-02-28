// ========================================
// Módulo de Gestión de Partidos
// ========================================

const GamesModule = {
    currentTeamFilter: null,

    // Renderizar vista de partidos
    render(teamFilter = null) {
        const games = dataManager.getGames().sort((a, b) => b.fecha - a.fecha);
        const teams = dataManager.getTeams();

        // Filtrar partidos por equipo si el filtro está activo
        const filteredGames = teamFilter
            ? games.filter(g => g.equipoLocal === teamFilter)
            : games;

        const programmed = filteredGames.filter(g => g.estado === 'programado');
        const finished = filteredGames.filter(g => g.estado === 'finalizado');

        return `
            <div class="games-view">
                <div class="card">
                    <div class="card-header">
                        <h2 class="card-title">Partidos</h2>
                        <button class="btn btn-primary" onclick="GamesModule.showCreateForm()">+ Nuevo Partido</button>
                    </div>
                    <div class="card-body">
                        <!-- Filtro de equipo -->
                        <div style="background: linear-gradient(135deg, var(--bg-secondary) 0%, var(--bg) 100%); 
                                    padding: 1rem; border-radius: var(--radius-lg); margin-bottom: 1.5rem;
                                    border: 1px solid var(--border); display: flex; align-items: center; gap: 1rem;">
                            <div style="background: var(--secondary); color: white; width: 40px; height: 40px; 
                                        border-radius: 50%; display: flex; align-items: center; justify-content: center; 
                                        font-size: 1.25rem; flex-shrink: 0;">📅</div>
                            <div style="flex: 1;">
                                <label style="display: block; font-weight: 600; margin-bottom: 0.25rem; color: var(--text);">
                                    Filtrar por equipo
                                </label>
                                <select onchange="GamesModule.filterByTeam(this.value)" 
                                        style="width: 100%; max-width: 350px; padding: 0.5rem 0.75rem; 
                                               border: 1px solid var(--border); border-radius: var(--radius); 
                                               background: var(--bg); color: var(--text); font-size: 0.9rem;
                                               cursor: pointer; transition: all 0.2s;">
                                    <option value="">Todos los equipos</option>
                                    ${teams.map(team => `
                                        <option value="${team.id}" ${teamFilter === team.id ? 'selected' : ''}>
                                            ${team.nombre}
                                        </option>
                                    `).join('')}
                                </select>
                            </div>
                        </div>
                        
                        ${programmed.length > 0 ? `
                            <h3 style="margin-bottom: 1rem; color: var(--secondary);">Próximos Partidos</h3>
                            <div class="list" style="margin-bottom: 2rem;">
                                ${programmed.map(game => this.renderGameItem(game)).join('')}
                            </div>
                        ` : ''}
                        
                        ${finished.length > 0 ? `
                            <h3 style="margin-bottom: 1rem; color: var(--primary);">Partidos Finalizados</h3>
                            <div class="list">
                                ${finished.map(game => this.renderGameItem(game)).join('')}
                            </div>
                        ` : ''}
                        
                        ${filteredGames.length === 0 ? `
                            <p class="text-muted text-center">No hay partidos registrados</p>
                        ` : ''}
                    </div>
                </div>
            </div>
        `;
    },

    renderGameItem(game) {
        const team = dataManager.getTeam(game.equipoLocal);
        const date = new Date(game.fecha);
        const dateStr = date.toLocaleDateString('es-ES');
        const timeStr = date.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' });

        let statusBadge = '';
        let actionButton = '';

        if (game.estado === 'programado') {
            statusBadge = '<span style="background: var(--warning); color: white; padding: 0.25rem 0.5rem; border-radius: 0.25rem; font-size: 0.75rem;">Programado</span>';
            actionButton = `<button class="btn btn-success btn-sm" onclick="LiveModule.startGame('${game.id}')">▶️ Iniciar</button>`;
        } else if (game.estado === 'en_curso') {
            statusBadge = '<span style="background: var(--success); color: white; padding: 0.25rem 0.5rem; border-radius: 0.25rem; font-size: 0.75rem;">En Vivo</span>';
            actionButton = `<button class="btn btn-primary btn-sm" onclick="LiveModule.startGame('${game.id}')">🔴 Continuar</button>`;
        } else {
            statusBadge = '<span style="background: var(--text-light); color: white; padding: 0.25rem 0.5rem; border-radius: 0.25rem; font-size: 0.75rem;">Finalizado</span>';
            actionButton = `<button class="btn btn-secondary btn-sm" onclick="StatsModule.showGameStats('${game.id}')">📊 Ver Stats</button>`;
        }

        return `
            <div class="list-item" style="flex-direction: column; align-items: flex-start; gap: 0.5rem;">
                <div style="width: 100%; display: flex; justify-content: space-between; align-items: center;">
                    <div>
                        <div style="font-weight: bold; font-size: 1.1rem;">
                            ${game.condicion === 'visitante' ? `${game.equipoVisitante} vs ${team?.nombre || 'Equipo'}` : `${team?.nombre || 'Equipo'} vs ${game.equipoVisitante}`}
                        </div>
                        <div class="text-muted" style="font-size: 0.875rem;">
                            ${dateStr} • ${timeStr}
                        </div>
                    </div>
                    <div>
                        ${statusBadge}
                    </div>
                </div>
                
                ${game.estado !== 'programado' ? `
                    <div style="font-size: 1.5rem; font-weight: bold; color: var(--primary);">
                        ${game.condicion === 'visitante' ? `${game.marcador.visitante} - ${game.marcador.local}` : `${game.marcador.local} - ${game.marcador.visitante}`}
                    </div>
                ` : ''}
                
                <div style="width: 100%; display: flex; gap: 0.5rem;">
                    ${actionButton}
                    <button class="btn btn-outline btn-sm" onclick="GamesModule.showEditForm('${game.id}')">✏️</button>
                    <button class="btn btn-danger btn-sm" onclick="GamesModule.deleteGame('${game.id}')">🗑️</button>
                </div>
            </div>
        `;
    },

    showCreateForm() {
        const teams = dataManager.getTeams();

        const html = `
            <h2 class="mb-3">Nuevo Partido</h2>
            <form id="gameForm" onsubmit="GamesModule.saveGame(event)">
                <div class="form-group">
                    <label class="form-label">Mi Equipo</label>
                    <select class="form-select" name="equipoLocal" required>
                        <option value="">Seleccionar...</option>
                        ${teams.map(t => `<option value="${t.id}">${t.nombre}</option>`).join('')}
                    </select>
                </div>
                
                <div class="form-group">
                    <label class="form-label">Equipo Rival</label>
                    <input type="text" class="form-input" name="equipoVisitante" placeholder="Nombre del equipo rival" required>
                </div>
                
                <div class="form-group">
                    <label class="form-label">Condición</label>
                    <div style="display: flex; gap: 1rem; margin-top: 0.5rem;">
                        <label style="display: flex; align-items: center; gap: 0.5rem; cursor: pointer;">
                            <input type="radio" name="condicion" value="local" checked> Local
                        </label>
                        <label style="display: flex; align-items: center; gap: 0.5rem; cursor: pointer;">
                            <input type="radio" name="condicion" value="visitante"> Visitante
                        </label>
                    </div>
                </div>
                
                <div class="form-group">
                    <label class="form-label">Fecha</label>
                    <input type="date" class="form-input" name="fecha" required>
                </div>
                
                <div class="form-group">
                    <label class="form-label">Hora</label>
                    <input type="time" class="form-input" name="hora" required>
                </div>
                
                <div class="d-flex gap-2 justify-between">
                    <button type="button" class="btn btn-outline" onclick="app.closeModal()">Cancelar</button>
                    <button type="submit" class="btn btn-primary">Crear Partido</button>
                </div>
            </form>
        `;

        app.showModal(html);
    },

    showEditForm(gameId) {
        const game = dataManager.getGame(gameId);
        const teams = dataManager.getTeams();

        if (!game) return;

        const date = new Date(game.fecha);
        const dateStr = date.toISOString().split('T')[0];
        const timeStr = date.toTimeString().substring(0, 5);

        const html = `
            <h2 class="mb-3">Editar Partido</h2>
            <form id="gameForm" onsubmit="GamesModule.saveGame(event, '${gameId}')">
                <div class="form-group">
                    <label class="form-label">Mi Equipo</label>
                    <select class="form-select" name="equipoLocal" required>
                        <option value="">Seleccionar...</option>
                        ${teams.map(t => `<option value="${t.id}" ${game.equipoLocal === t.id ? 'selected' : ''}>${t.nombre}</option>`).join('')}
                    </select>
                </div>
                
                <div class="form-group">
                    <label class="form-label">Equipo Rival</label>
                    <input type="text" class="form-input" name="equipoVisitante" value="${game.equipoVisitante}" required>
                </div>
                
                <div class="form-group">
                    <label class="form-label">Condición</label>
                    <div style="display: flex; gap: 1rem; margin-top: 0.5rem;">
                        <label style="display: flex; align-items: center; gap: 0.5rem; cursor: pointer;">
                            <input type="radio" name="condicion" value="local" ${game.condicion !== 'visitante' ? 'checked' : ''}> Local
                        </label>
                        <label style="display: flex; align-items: center; gap: 0.5rem; cursor: pointer;">
                            <input type="radio" name="condicion" value="visitante" ${game.condicion === 'visitante' ? 'checked' : ''}> Visitante
                        </label>
                    </div>
                </div>
                
                <div class="form-group">
                    <label class="form-label">Fecha</label>
                    <input type="date" class="form-input" name="fecha" value="${dateStr}" required>
                </div>
                
                <div class="form-group">
                    <label class="form-label">Hora</label>
                    <input type="time" class="form-input" name="hora" value="${timeStr}" required>
                </div>
                
                <div class="d-flex gap-2 justify-between">
                    <button type="button" class="btn btn-outline" onclick="app.closeModal()">Cancelar</button>
                    <button type="submit" class="btn btn-primary">Guardar</button>
                </div>
            </form>
        `;

        app.showModal(html);
    },

    saveGame(event, gameId = null) {
        event.preventDefault();
        const formData = new FormData(event.target);

        const dateStr = formData.get('fecha');
        const timeStr = formData.get('hora');
        const datetime = new Date(`${dateStr}T${timeStr}`);

        const exGame = gameId ? dataManager.getGame(gameId) : null;

        const game = {
            id: gameId,
            equipoLocal: formData.get('equipoLocal'),
            equipoVisitante: formData.get('equipoVisitante'),
            condicion: formData.get('condicion') || 'local',
            fecha: datetime.getTime(),
            estado: exGame ? exGame.estado : 'programado',
            marcador: exGame ? exGame.marcador : { local: 0, visitante: 0 },
            estadisticas: exGame ? exGame.estadisticas : []
        };

        dataManager.saveGame(game);
        app.closeModal();
        app.navigate('games');
    },

    deleteGame(gameId) {
        if (confirm('¿Eliminar este partido?')) {
            dataManager.deleteGame(gameId);
            app.navigate('games');
        }
    },

    // Filtrar partidos por equipo
    filterByTeam(teamId) {
        const teamFilter = teamId || null;
        this.currentTeamFilter = teamFilter;
        app.navigate('games', teamFilter);
    }
};
