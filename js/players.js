// ========================================
// Módulo de Gestión de Jugadores
// ========================================

const PlayersModule = {
    currentTeamFilter: null,

    // Renderizar vista de jugadores
    render(teamFilter = null) {
        const players = dataManager.getPlayers();
        const teams = dataManager.getTeams();

        // Filtrar jugadores por equipo si el filtro está activo
        const filteredPlayers = teamFilter
            ? players.filter(p => p.equipoId === teamFilter)
            : players;

        return `
            <div class="players-view">
                <div class="card">
                    <div class="card-header">
                        <h2 class="card-title">Jugadores</h2>
                        <button class="btn btn-primary" onclick="PlayersModule.showCreateForm()">+ Nuevo Jugador</button>
                    </div>
                    <div class="card-body">
                        <!-- Filtro de equipo -->
                        <div style="background: linear-gradient(135deg, var(--bg-secondary) 0%, var(--bg) 100%); 
                                    padding: 1rem; border-radius: var(--radius-lg); margin-bottom: 1.5rem;
                                    border: 1px solid var(--border); display: flex; align-items: center; gap: 1rem;">
                            <div style="background: var(--primary); color: white; width: 40px; height: 40px; 
                                        border-radius: 50%; display: flex; align-items: center; justify-content: center; 
                                        font-size: 1.25rem; flex-shrink: 0;">🏀</div>
                            <div style="flex: 1;">
                                <label style="display: block; font-weight: 600; margin-bottom: 0.25rem; color: var(--text);">
                                    Filtrar por equipo
                                </label>
                                <select onchange="PlayersModule.filterByTeam(this.value)" 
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
                        
                        <div class="list">
                            ${filteredPlayers.length > 0
                ? filteredPlayers.map(player => this.renderPlayerItem(player)).join('')
                : '<p class="text-muted text-center">No hay jugadores registrados</p>'}
                        </div>
                    </div>
                </div>
            </div>
        `;
    },

    renderPlayerItem(player) {
        const team = dataManager.getTeam(player.equipoId);
        const averages = dataManager.getPlayerAverages(player.id);

        return `
            <div class="list-item">
                <div>
                    <div style="display: flex; align-items: center; gap: 1rem;">
                        <div style="width: 40px; height: 40px; border-radius: 50%; background: ${team?.color || '#ccc'}; 
                                    display: flex; align-items: center; justify-content: center; color: white; font-weight: bold;">
                            ${player.numero}
                        </div>
                        <div>
                            <strong>${player.nombre}</strong>
                            <div class="text-muted" style="font-size: 0.875rem;">
                                ${player.posicion} • ${team?.nombre || 'Sin equipo'}
                                ${player.estadisticas.partidos > 0 ? ` • ${averages.ppg} PPG` : ''}
                            </div>
                        </div>
                    </div>
                </div>
                <div class="d-flex gap-1">
                    <button class="btn btn-sm btn-primary" onclick="PlayersModule.showPlayerDetail('${player.id}')">📊</button>
                    <button class="btn btn-sm btn-secondary" onclick="PlayersModule.showEditForm('${player.id}')">✏️</button>
                    <button class="btn btn-sm btn-danger" onclick="PlayersModule.deletePlayer('${player.id}')">🗑️</button>
                </div>
            </div>
        `;
    },

    showCreateForm() {
        const teams = dataManager.getTeams();

        const html = `
            <h2 class="mb-3">Nuevo Jugador</h2>
            <form id="playerForm" onsubmit="PlayersModule.savePlayer(event)">
                <div class="form-group">
                    <label class="form-label">Nombre Completo</label>
                    <input type="text" class="form-input" name="nombre" required>
                </div>
                
                <div class="form-group">
                    <label class="form-label">Número de Camiseta</label>
                    <input type="number" class="form-input" name="numero" min="0" max="99" required>
                </div>
                
                <div class="form-group">
                    <label class="form-label">Posición</label>
                    <select class="form-select" name="posicion" required>
                        <option value="">Seleccionar...</option>
                        <option value="Base">Base</option>
                        <option value="Escolta">Escolta</option>
                        <option value="Alero">Alero</option>
                        <option value="Ala-Pívot">Ala-Pívot</option>
                        <option value="Pívot">Pívot</option>
                    </select>
                </div>
                
                <div class="form-group">
                    <label class="form-label">Equipo</label>
                    <select class="form-select" name="equipoId" required>
                        <option value="">Seleccionar...</option>
                        ${teams.map(team => `<option value="${team.id}">${team.nombre}</option>`).join('')}
                    </select>
                </div>
                
                <div class="form-group">
                    <label class="form-label">Foto del Jugador (opcional)</label>
                    <input type="file" id="playerPhoto" accept="image/*" onchange="PlayersModule.handlePhotoUpload(event)">
                    <div id="photoPreview" style="margin-top: 1rem;"></div>
                </div>
                
                <input type="hidden" name="foto" id="playerPhotoData">
                
                <div class="d-flex gap-2 justify-between">
                    <button type="button" class="btn btn-outline" onclick="app.closeModal()">Cancelar</button>
                    <button type="submit" class="btn btn-primary">Crear Jugador</button>
                </div>
            </form>
        `;

        app.showModal(html);
    },

    showEditForm(playerId) {
        const player = dataManager.getPlayer(playerId);
        const teams = dataManager.getTeams();

        if (!player) return;

        const html = `
            <h2 class="mb-3">Editar Jugador</h2>
            <form id="playerForm" onsubmit="PlayersModule.savePlayer(event, '${playerId}')">
                <div class="form-group">
                    <label class="form-label">Nombre Completo</label>
                    <input type="text" class="form-input" name="nombre" value="${player.nombre}" required>
                </div>
                
                <div class="form-group">
                    <label class="form-label">Número de Camiseta</label>
                    <input type="number" class="form-input" name="numero" value="${player.numero}" min="0" max="99" required>
                </div>
                
                <div class="form-group">
                    <label class="form-label">Posición</label>
                    <select class="form-select" name="posicion" required>
                        <option value="">Seleccionar...</option>
                        <option value="Base" ${player.posicion === 'Base' ? 'selected' : ''}>Base</option>
                        <option value="Escolta" ${player.posicion === 'Escolta' ? 'selected' : ''}>Escolta</option>
                        <option value="Alero" ${player.posicion === 'Alero' ? 'selected' : ''}>Alero</option>
                        <option value="Ala-Pívot" ${player.posicion === 'Ala-Pívot' ? 'selected' : ''}>Ala-Pívot</option>
                        <option value="Pívot" ${player.posicion === 'Pívot' ? 'selected' : ''}>Pívot</option>
                    </select>
                </div>
                
                <div class="form-group">
                    <label class="form-label">Equipo</label>
                    <select class="form-select" name="equipoId" required>
                        <option value="">Seleccionar...</option>
                        ${teams.map(t => `<option value="${t.id}" ${player.equipoId === t.id ? 'selected' : ''}>${t.nombre}</option>`).join('')}
                    </select>
                </div>
                
                <div class="form-group">
                    <label class="form-label">Foto del Jugador (opcional)</label>
                    ${player.foto ? `
                        <div style="margin-bottom: 1rem;">
                            <img src="${player.foto}" alt="Foto actual" style="max-width: 150px; border-radius: 8px;">
                            <button type="button" class="btn btn-sm btn-danger" onclick="PlayersModule.removePhoto()" style="display: block; margin-top: 0.5rem;">Eliminar foto</button>
                        </div>
                    ` : ''}
                    <input type="file" id="playerPhoto" accept="image/*" onchange="PlayersModule.handlePhotoUpload(event)">
                    <div id="photoPreview" style="margin-top: 1rem;"></div>
                </div>
                
                <input type="hidden" name="foto" id="playerPhotoData" value="${player.foto || ''}">
                
                <div class="d-flex gap-2 justify-between">
                    <button type="button" class="btn btn-outline" onclick="app.closeModal()">Cancelar</button>
                    <button type="submit" class="btn btn-primary">Guardar</button>
                </div>
            </form>
        `;

        app.showModal(html);
    },

    // Guardar jugador (crear o actualizar)
    savePlayer(event, playerId = null) {
        event.preventDefault();

        const formData = new FormData(event.target);
        const player = {
            nombre: formData.get('nombre'),
            numero: parseInt(formData.get('numero')),
            posicion: formData.get('posicion'),
            equipoId: formData.get('equipoId'),
            foto: formData.get('foto') || null
        };

        if (playerId) {
            player.id = playerId;
            const existingPlayer = dataManager.getPlayer(playerId);
            player.estadisticas = existingPlayer.estadisticas;
        }

        dataManager.savePlayer(player);
        app.closeModal();
        app.navigate('players');
    },

    // Manejar subida de foto
    handlePhotoUpload(event) {
        const file = event.target.files[0];
        if (!file) return;

        // Verificar tamaño de archivo (máx 2MB)
        if (file.size > 2 * 1024 * 1024) {
            alert('La imagen es muy grande. Por favor, sube una imagen menor a 2MB.');
            event.target.value = '';
            return;
        }

        const reader = new FileReader();
        reader.onload = (e) => {
            const base64 = e.target.result;
            document.getElementById('playerPhotoData').value = base64;

            // Mostrar vista previa
            const preview = document.getElementById('photoPreview');
            preview.innerHTML = `
    < div >
    <img src="${base64}" alt="Preview" style="max-width: 150px; border-radius: 8px; box-shadow: 0 2px 8px rgba(0,0,0,0.1);">
        <p class="text-muted" style="font-size: 0.875rem; margin-top: 0.5rem;">Vista previa</p>
    </div>
`;
        };
        reader.readAsDataURL(file);
    },

    // Eliminar foto
    removePhoto() {
        document.getElementById('playerPhotoData').value = '';
        const photoInput = document.getElementById('playerPhoto');
        if (photoInput) photoInput.value = '';
        const preview = document.getElementById('photoPreview');
        if (preview) preview.innerHTML = '';

        // Refrescar formulario para mostrar foto eliminada
        const form = document.getElementById('playerForm');
        const playerId = form.getAttribute('onsubmit').match(/'([^']+)'/)?.[1];
        if (playerId) {
            const player = dataManager.getPlayer(playerId);
            if (player) {
                player.foto = null;
                dataManager.savePlayer(player);
                this.showEditForm(playerId);
            }
        }
    },

    deletePlayer(playerId) {
        if (confirm('¿Eliminar este jugador?')) {
            dataManager.deletePlayer(playerId);
            app.navigate('players');
        }
    },

    // Filtrar jugadores por equipo
    filterByTeam(teamId) {
        const teamFilter = teamId || null;
        this.currentTeamFilter = teamFilter;
        app.navigate('players', teamFilter);
    },

    showPlayerDetail(playerId) {
        const player = dataManager.getPlayer(playerId);
        if (!player) return;

        const team = dataManager.getTeam(player.equipoId);
        const averages = dataManager.getPlayerAverages(player.id);
        const stats = player.estadisticas;

        // Obtener todos los partidos donde participó este jugador
        const allGames = dataManager.getGames();
        const playerGames = allGames.filter(game => {
            if (game.equipoLocal !== player.equipoId) return false;
            const gameStat = game.estadisticas?.find(s => s.jugadorId === playerId);
            return gameStat && game.estado === 'finalizado';
        }).sort((a, b) => b.fecha - a.fecha); // Más recientes primero

        const totalRebs = (stats.rebotesOfensivos || 0) + (stats.rebotesDefensivos || 0);

        const html = `
            <div style="max-height: 80vh; overflow-y: auto;">
                <h2 class="mb-2">Perfil del Jugador</h2>
                
                <!-- Encabezado del Jugador -->
                <div style="display: flex; align-items: center; gap: 1.5rem; padding: 1.5rem; background: linear-gradient(135deg, ${team?.color || 'var(--primary)'} 0%, ${this.darkenColor(team?.color || 'var(--primary)')} 100%); color: white; border-radius: var(--radius-lg); margin-bottom: 1.5rem;">
                    ${player.foto ? `
                        <img src="${player.foto}" alt="${player.nombre}" style="width: 80px; height: 80px; border-radius: 50%; object-fit: cover; border: 3px solid white; box-shadow: 0 4px 8px rgba(0,0,0,0.3);">
                    ` : `
                        <div style="width: 80px; height: 80px; border-radius: 50%; background: rgba(255,255,255,0.2); display: flex; align-items: center; justify-content: center; font-size: 2rem; font-weight: bold; border: 3px solid white;">
                            ${player.numero}
                        </div>
                    `}
                    <div>
                        <h3 style="margin: 0; font-size: 1.5rem;">${player.nombre}</h3>
                        <div style="opacity: 0.9; font-size: 1rem;">${player.posicion} • ${team?.nombre}</div>
                        <div style="opacity: 0.8; font-size: 0.875rem; margin-top: 0.25rem;">${stats.partidos} partidos jugados</div>
                    </div>
                </div>

                <!-- Estadísticas de Carrera -->
                <div class="card mb-3">
                    <div class="card-header">
                        <h3 class="card-title">Estadísticas de Carrera</h3>
                    </div>
                    <div class="card-body">
                        <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 1rem; text-align: center; margin-bottom: 1rem;">
                            <div>
                                <div style="font-size: 2rem; font-weight: bold; color: var(--primary);">${averages.ppg}</div>
                                <div class="text-muted">PPG</div>
                            </div>
                            <div>
                                <div style="font-size: 2rem; font-weight: bold; color: var(--secondary);">${averages.apg}</div>
                                <div class="text-muted">APG</div>
                            </div>
                            <div>
                                <div style="font-size: 2rem; font-weight: bold; color: var(--accent);">${(parseFloat(averages.ropg) + parseFloat(averages.rdpg)).toFixed(1)}</div>
                                <div class="text-muted">RPG</div>
                            </div>
                            <div>
                                <div style="font-size: 2rem; font-weight: bold; color: var(--text);">${averages.spg}</div>
                                <div class="text-muted">SPG</div>
                            </div>
                        </div>
                        
                        <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 1rem; text-align: center; padding-top: 1rem; border-top: 1px solid var(--border);">
                            <div>
                                <div style="font-weight: bold;">${stats.puntos}</div>
                                <div class="text-muted" style="font-size: 0.875rem;">Puntos Totales</div>
                            </div>
                            <div>
                                <div style="font-weight: bold;">${stats.asistencias}</div>
                                <div class="text-muted" style="font-size: 0.875rem;">Asistencias</div>
                            </div>
                            <div>
                                <div style="font-weight: bold;">${totalRebs}</div>
                                <div class="text-muted" style="font-size: 0.875rem;">Rebotes</div>
                            </div>
                            <div>
                                <div style="font-weight: bold;">${stats.robos}</div>
                                <div class="text-muted" style="font-size: 0.875rem;">Robos</div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Estadísticas Adicionales -->
                <div class="card mb-3">
                    <div class="card-body">
                        <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 0.5rem; text-align: center; font-size: 0.875rem;">
                            <div>
                                <div style="font-weight: bold; color: var(--accent);">${averages.ropg}</div>
                                <div class="text-muted" style="font-size: 0.75rem;">RO/P</div>
                            </div>
                            <div>
                                <div style="font-weight: bold; color: var(--secondary);">${averages.rdpg}</div>
                                <div class="text-muted" style="font-size: 0.75rem;">RD/P</div>
                            </div>
                            <div>
                                <div style="font-weight: bold; color: var(--danger);">${averages.fcpg}</div>
                                <div class="text-muted" style="font-size: 0.75rem;">FC/P</div>
                            </div>
                            <div>
                                <div style="font-weight: bold; color: var(--warning);">${averages.frpg}</div>
                                <div class="text-muted" style="font-size: 0.75rem;">FR/P</div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Historial de Partidos -->
                ${playerGames.length > 0 ? `
                    <div class="card">
                        <div class="card-header">
                            <h3 class="card-title">Historial de Partidos</h3>
                        </div>
                        <div class="card-body">
                            ${playerGames.map(game => {
            const gameStat = game.estadisticas.find(s => s.jugadorId === playerId);
            const points = (gameStat.canastas2 || 0) * 2 + (gameStat.tirosLibres || 0) + (gameStat.canastas3 || 0) * 3;
            const gameRebs = (gameStat.rebotesOfensivos || 0) + (gameStat.rebotesDefensivos || 0);
            const date = new Date(game.fecha).toLocaleDateString('es-ES', { day: 'numeric', month: 'short', year: 'numeric' });

            return `
                                    <div style="padding: 1rem; border-bottom: 1px solid var(--border); cursor: pointer;" onclick="StatsModule.showGameStats('${game.id}')">
                                        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.5rem;">
                                            <div>
                                                <strong>vs ${game.equipoVisitante}</strong>
                                                <div class="text-muted" style="font-size: 0.75rem;">${date}</div>
                                            </div>
                                            <div style="font-size: 1.25rem; font-weight: bold; color: ${game.marcador.local > game.marcador.visitante ? 'var(--success)' : 'var(--danger)'};">
                                                ${game.marcador.local} - ${game.marcador.visitante}
                                            </div>
                                        </div>
                                        <div style="display: grid; grid-template-columns: repeat(8, 1fr); gap: 0.5rem; text-align: center; font-size: 0.8rem;">
                                            <div>
                                                <div style="font-weight: bold; color: var(--primary);">${points}</div>
                                                <div class="text-muted" style="font-size: 0.7rem;">PTS</div>
                                            </div>
                                            <div>
                                                <div style="font-weight: bold;">${gameStat.asistencias || 0}</div>
                                                <div class="text-muted" style="font-size: 0.7rem;">AST</div>
                                            </div>
                                            <div>
                                                <div style="font-weight: bold;">${gameRebs}</div>
                                                <div class="text-muted" style="font-size: 0.7rem;">REB</div>
                                            </div>
                                            <div>
                                                <div style="font-weight: bold;">${gameStat.robos || 0}</div>
                                                <div class="text-muted" style="font-size: 0.7rem;">ROB</div>
                                            </div>
                                            <div>
                                                <div style="font-weight: bold;">${gameStat.rebotesOfensivos || 0}</div>
                                                <div class="text-muted" style="font-size: 0.7rem;">RO</div>
                                            </div>
                                            <div>
                                                <div style="font-weight: bold;">${gameStat.rebotesDefensivos || 0}</div>
                                                <div class="text-muted" style="font-size: 0.7rem;">RD</div>
                                            </div>
                                            <div>
                                                <div style="font-weight: bold; color: var(--danger);">${gameStat.faltasCometidas || 0}</div>
                                                <div class="text-muted" style="font-size: 0.7rem;">FC</div>
                                            </div>
                                            <div>
                                                <div style="font-weight: bold; color: var(--warning);">${gameStat.faltasRecibidas || 0}</div>
                                                <div class="text-muted" style="font-size: 0.7rem;">FR</div>
                                            </div>
                                        </div>
                                    </div>
                                `;
        }).join('')}
                        </div>
                    </div>
                ` : `
                    <div class="card">
                        <div class="card-body text-center text-muted">
                            <p>No hay partidos registrados</p>
                        </div>
                    </div>
                `}
                
                <button class="btn btn-primary mt-3" onclick="app.closeModal()">Cerrar</button>
            </div>
        `;

        app.showModal(html);
    },

    darkenColor(color) {
        if (!color || !color.includes('#')) return '#333';
        const hex = color.replace('#', '');
        const r = Math.max(0, parseInt(hex.substr(0, 2), 16) - 30);
        const g = Math.max(0, parseInt(hex.substr(2, 2), 16) - 30);
        const b = Math.max(0, parseInt(hex.substr(4, 2), 16) - 30);
        return `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')} `;
    }
};
