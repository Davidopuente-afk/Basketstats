// ========================================
// Módulo de Gestión de Equipos
// ========================================

const TeamsModule = {
    // Renderizar vista de equipos
    render() {
        const teams = dataManager.getTeams();

        return `
            <div class="teams-view">
                <div class="card">
                    <div class="card-header">
                        <h2 class="card-title">Equipos del Club</h2>
                        <button class="btn btn-primary" onclick="TeamsModule.showCreateForm()">
                            + Nuevo Equipo
                        </button>
                    </div>
                    <div class="card-body">
                        ${teams.length === 0 ? `
                            <div class="text-center text-muted" style="padding: 3rem;">
                                <p style="font-size: 3rem;">🏀</p>
                                <p>No hay equipos registrados</p>
                                <p class="text-muted">Crea tu primer equipo para comenzar</p>
                            </div>
                        ` : `
                            <div class="grid">
                                ${teams.map(team => this.renderTeamCard(team)).join('')}
                            </div>
                        `}
                    </div>
                </div>
            </div>
        `;
    },

    // Renderizar tarjeta de equipo individual
    renderTeamCard(team) {
        const players = dataManager.getPlayersByTeam(team.id);
        const games = dataManager.getGamesByTeam(team.id);

        return `
            <div class="card" style="border-top: 5px solid ${team.color}">
                <div class="card-header">
                    <h3 class="card-title">${team.nombre}</h3>
                    <div class="d-flex gap-1">
                        <button class="btn btn-sm btn-secondary" onclick="TeamsModule.showEditForm('${team.id}')">
                            ✏️
                        </button>
                        <button class="btn btn-sm btn-danger" onclick="TeamsModule.deleteTeam('${team.id}')">
                            🗑️
                        </button>
                    </div>
                </div>
                <div class="card-body">
                    <p><strong>Categoría:</strong> ${team.categoria}</p>
                    <p><strong>Jugadores:</strong> ${players.length}</p>
                    <p><strong>Partidos:</strong> ${games.length}</p>
                    <button class="btn btn-outline mt-2" onclick="app.navigate('players', '${team.id}')">
                        Ver Plantilla
                    </button>
                </div>
            </div>
        `;
    },

    // Mostrar formulario de creación de equipo
    showCreateForm() {
        const html = `
            <h2 class="mb-3">Nuevo Equipo</h2>
            <form id="teamForm" onsubmit="TeamsModule.saveTeam(event)">
                <div class="form-group">
                    <label class="form-label">Nombre del Equipo</label>
                    <input type="text" class="form-input" name="nombre" required>
                </div>
                
                <div class="form-group">
                    <label class="form-label">Categoría</label>
                    <select class="form-select" name="categoria" required>
                        <option value="">Seleccionar...</option>
                        <option value="Senior">Senior</option>
                        <option value="Junior">Junior</option>
                        <option value="Cadete">Cadete</option>
                        <option value="Infantil">Infantil</option>
                        <option value="Alevín">Alevín</option>
                        <option value="Benjamín">Benjamín</option>
                    </select>
                </div>
                
                <div class="form-group">
                    <label class="form-label">Color del Equipo</label>
                    <input type="color" class="form-input" name="color" value="#FF6B35" required>
                </div>
                
                <div class="d-flex gap-2 justify-between">
                    <button type="button" class="btn btn-outline" onclick="app.closeModal()">
                        Cancelar
                    </button>
                    <button type="submit" class="btn btn-primary">
                        Crear Equipo
                    </button>
                </div>
            </form>
        `;

        app.showModal(html);
    },

    // Mostrar formulario de edición de equipo
    showEditForm(teamId) {
        const team = dataManager.getTeam(teamId);
        if (!team) return;

        const html = `
            <h2 class="mb-3">Editar Equipo</h2>
            <form id="teamForm" onsubmit="TeamsModule.saveTeam(event, '${teamId}')">
                <div class="form-group">
                    <label class="form-label">Nombre del Equipo</label>
                    <input type="text" class="form-input" name="nombre" value="${team.nombre}" required>
                </div>
                
                <div class="form-group">
                    <label class="form-label">Categoría</label>
                    <select class="form-select" name="categoria" required>
                        <option value="Senior" ${team.categoria === 'Senior' ? 'selected' : ''}>Senior</option>
                        <option value="Junior" ${team.categoria === 'Junior' ? 'selected' : ''}>Junior</option>
                        <option value="Cadete" ${team.categoria === 'Cadete' ? 'selected' : ''}>Cadete</option>
                        <option value="Infantil" ${team.categoria === 'Infantil' ? 'selected' : ''}>Infantil</option>
                        <option value="Alevín" ${team.categoria === 'Alevín' ? 'selected' : ''}>Alevín</option>
                        <option value="Benjamín" ${team.categoria === 'Benjamín' ? 'selected' : ''}>Benjamín</option>
                    </select>
                </div>
                
                <div class="form-group">
                    <label class="form-label">Color del Equipo</label>
                    <input type="color" class="form-input" name="color" value="${team.color}" required>
                </div>
                
                <div class="d-flex gap-2 justify-between">
                    <button type="button" class="btn btn-outline" onclick="app.closeModal()">
                        Cancelar
                    </button>
                    <button type="submit" class="btn btn-primary">
                        Guardar Cambios
                    </button>
                </div>
            </form>
        `;

        app.showModal(html);
    },

    // Guardar equipo (crear o actualizar)
    saveTeam(event, teamId = null) {
        event.preventDefault();
        const form = event.target;
        const formData = new FormData(form);

        const team = {
            id: teamId,
            nombre: formData.get('nombre'),
            categoria: formData.get('categoria'),
            color: formData.get('color')
        };

        dataManager.saveTeam(team);
        app.closeModal();
        app.navigate('teams');
    },

    // Eliminar equipo
    deleteTeam(teamId) {
        if (confirm('¿Estás seguro de eliminar este equipo? Se eliminarán también sus jugadores.')) {
            // Eliminar todos los jugadores de este equipo
            const players = dataManager.getPlayersByTeam(teamId);
            players.forEach(player => dataManager.deletePlayer(player.id));

            // Eliminar el equipo
            dataManager.deleteTeam(teamId);
            app.navigate('teams');
        }
    }
};
