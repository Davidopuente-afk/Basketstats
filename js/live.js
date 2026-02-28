// ========================================
// Módulo de Estadísticas de Partido en Vivo
// ========================================

const LiveModule = {
    currentGame: null,
    selectedAction: null,

    render(gameId) {
        const game = dataManager.getGame(gameId);
        if (!game) return '<p>Partido no encontrado</p>';

        this.currentGame = game;
        const team = dataManager.getTeam(game.equipoLocal);
        const players = dataManager.getPlayersByTeam(game.equipoLocal);

        // Inicializar estadísticas del partido si es necesario
        if (!game.estadisticas || game.estadisticas.length === 0) {
            game.estadisticas = players.map(p => ({
                jugadorId: p.id,
                canastas2: 0,
                canastas3: 0,
                tirosLibres: 0,
                asistencias: 0,
                rebotesOfensivos: 0,
                rebotesDefensivos: 0,
                robos: 0,
                perdidas: 0,
                faltasCometidas: 0,
                faltasRecibidas: 0
            }));
        }

        // Asegurar que todos los jugadores actuales tengan estadísticas
        players.forEach(player => {
            if (!game.estadisticas.find(s => s.jugadorId === player.id)) {
                game.estadisticas.push({
                    jugadorId: player.id,
                    canastas2: 0,
                    canastas3: 0,
                    tirosLibres: 0,
                    asistencias: 0,
                    rebotesOfensivos: 0,
                    rebotesDefensivos: 0,
                    robos: 0,
                    perdidas: 0,
                    faltasCometidas: 0,
                    faltasRecibidas: 0
                });
            }
        });

        // Asegurar que exista el historial de acciones
        if (!game.actionHistory) {
            game.actionHistory = [];
        }

        return `
            <div class="live-view">
                <!-- Marcador -->
                <div class="card" style="background: linear-gradient(135deg, ${team?.color || 'var(--primary)'} 0%, ${this.darkenColor(team?.color || 'var(--primary)')} 100%); color: white;">
                    <div class="card-body text-center">
                        <div style="font-size: 0.875rem; opacity: 0.9; margin-bottom: 0.5rem;">EN VIVO 🔴</div>
                        <div style="display: flex; justify-content: space-around; align-items: center;">
                            ${game.condicion === 'visitante' ? `
                            <div>
                                <div style="font-size: 0.875rem; opacity: 0.9;">${game.equipoVisitante} (Local)</div>
                                <div style="font-size: 3rem; font-weight: bold;">${game.marcador.visitante}</div>
                            </div>
                            <div style="font-size: 2rem;">-</div>
                            <div>
                                <div style="font-size: 0.875rem; opacity: 0.9;">${team?.nombre || 'Visitante'} (Visitante)</div>
                                <div style="font-size: 3rem; font-weight: bold;">${game.marcador.local}</div>
                            </div>
                            ` : `
                            <div>
                                <div style="font-size: 0.875rem; opacity: 0.9;">${team?.nombre || 'Local'} (Local)</div>
                                <div style="font-size: 3rem; font-weight: bold;">${game.marcador.local}</div>
                            </div>
                            <div style="font-size: 2rem;">-</div>
                            <div>
                                <div style="font-size: 0.875rem; opacity: 0.9;">${game.equipoVisitante} (Visitante)</div>
                                <div style="font-size: 3rem; font-weight: bold;">${game.marcador.visitante}</div>
                            </div>
                            `}
                        </div>
                        <div style="display: flex; gap: 0.5rem; justify-content: center; margin-top: 1rem;">
                            ${game.actionHistory.length > 0 ? `
                                <button class="btn" style="background: rgba(255,255,255,0.2); color: white;" onclick="LiveModule.undoLastAction()">
                                    ↶ Deshacer (${game.actionHistory.length})
                                </button>
                            ` : ''}
                            <button class="btn btn-danger" onclick="LiveModule.endGame()">
                                ⏹️ Finalizar
                            </button>
                        </div>
                    </div>
                </div>

                <!-- Control de Puntos del Rival -->
                <div class="card">
                    <div class="card-header" style="background: #dc2626; color: white;">
                        <h3 class="card-title" style="color: white; margin: 0; font-size: 0.95rem;">⚡ Puntos del Rival</h3>
                    </div>
                    <div class="card-body">
                        <div style="display: flex; gap: 0.75rem; justify-content: center;">
                            <button class="btn btn-lg" 
                                    style="background: linear-gradient(135deg, #991b1b 0%, #7f1d1d 100%); color: white; flex: 1; padding: 1.25rem;"
                                    onclick="LiveModule.addOpponentPoints(1)">
                                <div style="font-size: 1.5rem; font-weight: bold;">+1</div>
                                <div style="font-size: 0.7rem; opacity: 0.9;">Tiro Libre</div>
                            </button>
                            <button class="btn btn-lg" 
                                    style="background: linear-gradient(135deg, #dc2626 0%, #991b1b 100%); color: white; flex: 1; padding: 1.25rem;"
                                    onclick="LiveModule.addOpponentPoints(2)">
                                <div style="font-size: 1.5rem; font-weight: bold;">+2</div>
                                <div style="font-size: 0.7rem; opacity: 0.9;">Canasta 2</div>
                            </button>
                            <button class="btn btn-lg" 
                                    style="background: linear-gradient(135deg, #ef4444 0%, #dc2626 100%); color: white; flex: 1; padding: 1.25rem;"
                                    onclick="LiveModule.addOpponentPoints(3)">
                                <div style="font-size: 1.5rem; font-weight: bold;">+3</div>
                                <div style="font-size: 0.7rem; opacity: 0.9;">Canasta 3</div>
                            </button>
                        </div>
                    </div>
                </div>

                ${this.selectedAction ? this.renderPlayerSelection(players) : this.renderActionSelection()}

                <!-- Resumen de Estadísticas Actuales -->
                ${this.renderStatsSummary(game, players)}
            </div>
        `;
    },

    renderActionSelection() {
        const actions = [
            { type: 'canastas2', label: 'Canasta 2', icon: '🏀', color: '#2d3748', description: '+2 puntos' },
            { type: 'canastas3', label: 'Canasta 3', icon: '🎯', color: '#1e293b', description: '+3 puntos' },
            { type: 'tirosLibres', label: 'Tiro Libre', icon: '🎪', color: '#334155', description: '+1 punto' },
            { type: 'asistencias', label: 'Asistencia', icon: '🤝', color: '#475569', description: 'Pase efectivo' },
            { type: 'rebotesOfensivos', label: 'Rebote Ofens.', icon: '⬆️', color: '#64748b', description: 'Ataque' },
            { type: 'rebotesDefensivos', label: 'Rebote Defens.', icon: '⬇️', color: '#475569', description: 'Defensa' },
            { type: 'robos', label: 'Robo', icon: '✋', color: '#1e3a5f', description: 'Recuperación' },
            { type: 'perdidas', label: 'Pérdida', icon: '❌', color: '#7f1d1d', description: 'Balón perdido' },
            { type: 'faltasCometidas', label: 'Falta Cometida', icon: '⚠️', color: '#991b1b', description: 'Falta personal' },
            { type: 'faltasRecibidas', label: 'Falta Recibida', icon: '🚨', color: '#b45309', description: 'Falta recibida' }
        ];

        return `
            <div class="card">
                <div class="card-header">
                    <h3 class="card-title">Selecciona la acción</h3>
                </div>
                <div class="card-body">
                    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); gap: 0.75rem;">
                        ${actions.map(action => `
                            <button 
                                onclick="LiveModule.selectAction('${action.type}', '${action.label}')"
                                style="background: linear-gradient(135deg, ${action.color} 0%, ${this.darkenColor(action.color)} 100%);
                                       color: white;
                                       border: none;
                                       border-radius: var(--radius-lg);
                                       padding: 1.25rem 1rem;
                                       cursor: pointer;
                                       transition: all 0.2s;
                                       display: flex;
                                       flex-direction: column;
                                       align-items: center;
                                       gap: 0.5rem;
                                       box-shadow: 0 2px 8px rgba(0,0,0,0.15);
                                       position: relative;
                                       overflow: hidden;"
                                onmouseover="this.style.transform='translateY(-2px)'; this.style.boxShadow='0 4px 12px rgba(0,0,0,0.25)';"
                                onmouseout="this.style.transform='translateY(0)'; this.style.boxShadow='0 2px 8px rgba(0,0,0,0.15)';">
                                <div style="font-size: 2rem;">${action.icon}</div>
                                <div style="font-weight: 600; font-size: 0.875rem; text-align: center;">${action.label}</div>
                                <div style="font-size: 0.7rem; opacity: 0.8;">${action.description}</div>
                            </button>
                        `).join('')}
                    </div>
                </div>
            </div>
        `;
    },

    renderPlayerSelection(players) {
        return `
            <div class="card">
                <div class="card-header" style="background: var(--primary); color: white;">
                    <div style="display: flex; justify-content: space-between; align-items: center;">
                        <h3 class="card-title" style="color: white; margin: 0;">${this.selectedAction.label}</h3>
                        <button class="btn" style="background: rgba(255,255,255,0.2); color: white; padding: 0.5rem 1rem;" 
                                onclick="LiveModule.cancelAction()">
                            ← Atrás
                        </button>
                    </div>
                </div>
                <div class="card-body">
                    <p class="text-center text-muted mb-3">Selecciona el número del jugador:</p>
                    <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 0.75rem;">
                        ${players.map(player => this.renderPlayerNumberButton(player)).join('')}
                    </div>
                </div>
            </div>
        `;
    },

    renderPlayerNumberButton(player) {
        const stats = this.currentGame.estadisticas.find(s => s.jugadorId === player.id) || {};
        const points = (stats.canastas2 || 0) * 2 + (stats.tirosLibres || 0) + (stats.canastas3 || 0) * 3;
        const team = dataManager.getTeam(player.equipoId);

        return `
            <button class="btn btn-lg" 
                style="background: ${team?.color || 'var(--primary)'}; color: white; padding: 1.5rem 0.5rem; 
                       display: flex; flex-direction: column; align-items: center; gap: 0.25rem; 
                       border: 3px solid transparent; transition: all 0.2s;"
                onmouseover="this.style.transform='scale(1.05)'; this.style.borderColor='white';"
                onmouseout="this.style.transform='scale(1)'; this.style.borderColor='transparent';"
                onclick="LiveModule.recordStat('${player.id}')">
                <div style="font-size: 2rem; font-weight: bold; line-height: 1;">${player.numero}</div>
                <div style="font-size: 0.7rem; opacity: 0.9; line-height: 1.2; text-align: center;">${player.nombre.split(' ')[0]}</div>
                ${points > 0 ? `<div style="font-size: 0.65rem; opacity: 0.8; line-height: 1;">${points}pts</div>` : ''}
            </button>
        `;
    },

    renderStatsSummary(game, players) {
        // Filtrar jugadores que tienen alguna estadística
        const playersWithStats = players.filter(player => {
            const stats = game.estadisticas.find(s => s.jugadorId === player.id) || {};
            const points = (stats.canastas2 || 0) * 2 + (stats.tirosLibres || 0) + (stats.canastas3 || 0) * 3;
            const totalRebs = (stats.rebotesOfensivos || 0) + (stats.rebotesDefensivos || 0);
            const hasStats = points > 0 || stats.asistencias > 0 || totalRebs > 0 ||
                stats.robos > 0 || stats.perdidas > 0 ||
                stats.faltasCometidas > 0 || stats.faltasRecibidas > 0;
            return hasStats;
        });

        if (playersWithStats.length === 0) {
            return `
                <div class="card">
                    <div class="card-header">
                        <h3 class="card-title">Estadísticas del Partido</h3>
                    </div>
                    <div class="card-body">
                        <p class="text-center text-muted">No hay estadísticas registradas aún</p>
                    </div>
                </div>
            `;
        }

        return `
            <div class="card">
                <div class="card-header">
                    <h3 class="card-title">Estadísticas del Partido</h3>
                </div>
                <div class="card-body" style="overflow-x: auto;">
                    <table style="width: 100%; border-collapse: collapse; font-size: 0.8rem; min-width: 800px;">
                        <thead>
                            <tr style="background: var(--bg-secondary); text-align: center;">
                                <th style="padding: 0.75rem 0.5rem; text-align: left; position: sticky; left: 0; background: var(--bg-secondary); z-index: 1;">Jugador</th>
                                <th style="padding: 0.75rem 0.5rem;" title="Canastas de 2 puntos">C2</th>
                                <th style="padding: 0.75rem 0.5rem;" title="Canastas de 3 puntos">C3</th>
                                <th style="padding: 0.75rem 0.5rem;" title="Tiros libres">TL</th>
                                <th style="padding: 0.75rem 0.5rem; font-weight: bold; background: var(--primary); color: white;" title="Puntos totales">PTS</th>
                                <th style="padding: 0.75rem 0.5rem;" title="Asistencias">AST</th>
                                <th style="padding: 0.75rem 0.5rem;" title="Rebotes ofensivos">RO</th>
                                <th style="padding: 0.75rem 0.5rem;" title="Rebotes defensivos">RD</th>
                                <th style="padding: 0.75rem 0.5rem; font-weight: bold;" title="Rebotes totales">REB</th>
                                <th style="padding: 0.75rem 0.5rem;" title="Robos">ROB</th>
                                <th style="padding: 0.75rem 0.5rem;" title="Pérdidas">PER</th>
                                <th style="padding: 0.75rem 0.5rem;" title="Faltas cometidas">FC</th>
                                <th style="padding: 0.75rem 0.5rem;" title="Faltas recibidas">FR</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${playersWithStats.map(player => {
            const stats = game.estadisticas.find(s => s.jugadorId === player.id) || {};
            const points = (stats.canastas2 || 0) * 2 + (stats.tirosLibres || 0) + (stats.canastas3 || 0) * 3;
            const totalRebs = (stats.rebotesOfensivos || 0) + (stats.rebotesDefensivos || 0);

            return `
                                    <tr style="border-bottom: 1px solid var(--border-color);">
                                        <td style="padding: 0.75rem 0.5rem; font-weight: 600; position: sticky; left: 0; background: white; z-index: 1;">
                                            #${player.numero} ${player.nombre}
                                        </td>
                                        <td style="padding: 0.75rem 0.5rem; text-align: center;">${stats.canastas2 || 0}</td>
                                        <td style="padding: 0.75rem 0.5rem; text-align: center;">${stats.canastas3 || 0}</td>
                                        <td style="padding: 0.75rem 0.5rem; text-align: center;">${stats.tirosLibres || 0}</td>
                                        <td style="padding: 0.75rem 0.5rem; text-align: center; font-weight: bold; color: var(--primary); background: var(--bg-secondary);">${points}</td>
                                        <td style="padding: 0.75rem 0.5rem; text-align: center;">${stats.asistencias || 0}</td>
                                        <td style="padding: 0.75rem 0.5rem; text-align: center;">${stats.rebotesOfensivos || 0}</td>
                                        <td style="padding: 0.75rem 0.5rem; text-align: center;">${stats.rebotesDefensivos || 0}</td>
                                        <td style="padding: 0.75rem 0.5rem; text-align: center; font-weight: bold; background: var(--bg-secondary);">${totalRebs}</td>
                                        <td style="padding: 0.75rem 0.5rem; text-align: center;">${stats.robos || 0}</td>
                                        <td style="padding: 0.75rem 0.5rem; text-align: center;">${stats.perdidas || 0}</td>
                                        <td style="padding: 0.75rem 0.5rem; text-align: center;">${stats.faltasCometidas || 0}</td>
                                        <td style="padding: 0.75rem 0.5rem; text-align: center;">${stats.faltasRecibidas || 0}</td>
                                    </tr>
                                `;
        }).join('')}
                        </tbody>
                    </table>
                </div>
            </div>
        `;
    },

    selectAction(type, label) {
        this.selectedAction = { type, label };
        app.navigate('live', this.currentGame.id);
    },

    cancelAction() {
        this.selectedAction = null;
        app.navigate('live', this.currentGame.id);
    },

    recordStat(playerId) {
        if (!this.selectedAction || !this.currentGame) return;

        const playerStats = this.currentGame.estadisticas.find(s => s.jugadorId === playerId);
        if (!playerStats) return;

        if (!this.currentGame.actionHistory) {
            this.currentGame.actionHistory = [];
        }

        const statType = this.selectedAction.type;
        const player = dataManager.getPlayer(playerId);

        let pointsAwarded = 0;
        if (statType === 'canastas2') pointsAwarded = 2;
        else if (statType === 'tirosLibres') pointsAwarded = 1;
        else if (statType === 'canastas3') pointsAwarded = 3;

        // Guardar acción en el historial
        this.currentGame.actionHistory.push({
            type: 'local',
            playerId: playerId,
            playerName: player.nombre,
            playerNumber: player.numero,
            statType: statType,
            statLabel: this.selectedAction.label,
            points: pointsAwarded
        });

        playerStats[statType]++;
        this.currentGame.marcador.local += pointsAwarded;

        dataManager.saveGame(this.currentGame);

        // Reiniciar selección de acción para la siguiente estadística
        this.selectedAction = null;
        app.navigate('live', this.currentGame.id);
    },

    undoLastAction() {
        if (!this.currentGame || !this.currentGame.actionHistory || this.currentGame.actionHistory.length === 0) return;

        const lastAction = this.currentGame.actionHistory[this.currentGame.actionHistory.length - 1];

        // Preparar mensage de confirmación
        let confirmMessage = '';
        if (lastAction.type === 'local') {
            confirmMessage = `¿Deshacer: ${lastAction.statLabel} de #${lastAction.playerNumber} ${lastAction.playerName}?`;
        } else if (lastAction.type === 'opponent') {
            confirmMessage = `¿Deshacer ${lastAction.points} puntos del rival?`;
        }

        // Confirmar deshacer
        // Quitamos la confirmación para que deshacer sea más rápido y cómodo, pero la dejamos si el usuario prefiere
        // Opcional: comentar el confirm si no se desea preguntar en cada undo
        // if (!confirm(confirmMessage)) {
        //     return;
        // }

        if (lastAction.type === 'local') {
            const playerStats = this.currentGame.estadisticas.find(s => s.jugadorId === lastAction.playerId);
            if (playerStats && playerStats[lastAction.statType] > 0) {
                playerStats[lastAction.statType]--;
            }
            if (lastAction.points > 0) {
                this.currentGame.marcador.local -= lastAction.points;
            }
        } else if (lastAction.type === 'opponent') {
            if (lastAction.points > 0) {
                this.currentGame.marcador.visitante -= lastAction.points;
            }
        }

        // Eliminar del historial
        this.currentGame.actionHistory.pop();

        dataManager.saveGame(this.currentGame);
        app.navigate('live', this.currentGame.id);
    },

    startGame(gameId) {
        const game = dataManager.getGame(gameId);
        if (!game) return;

        game.estado = 'en_curso';
        if (!game.actionHistory) {
            game.actionHistory = [];
        }
        dataManager.saveGame(game);
        app.navigate('live', gameId);
    },

    endGame() {
        if (!confirm('¿Finalizar el partido?')) return;

        this.currentGame.estado = 'finalizado';

        // Actualizar estadísticas de carrera del jugador
        this.currentGame.estadisticas.forEach(gameStat => {
            const player = dataManager.getPlayer(gameStat.jugadorId);
            if (player) {
                dataManager.updatePlayerStats(player.id, gameStat);
            }
        });

        dataManager.saveGame(this.currentGame);
        app.navigate('games');
    },

    addOpponentPoints(points) {
        if (!this.currentGame) return;

        if (!this.currentGame.actionHistory) {
            this.currentGame.actionHistory = [];
        }

        // Guardar acción en el historial
        this.currentGame.actionHistory.push({
            type: 'opponent',
            points: points
        });

        // Actualizar marcador del rival
        this.currentGame.marcador.visitante += points;

        dataManager.saveGame(this.currentGame);
        app.navigate('live', this.currentGame.id);
    },

    darkenColor(hex) {
        // Oscurecimiento de color simple
        const num = parseInt(hex.replace('#', ''), 16);
        const amt = -40;
        const R = (num >> 16) + amt;
        const G = (num >> 8 & 0x00FF) + amt;
        const B = (num & 0x0000FF) + amt;
        return '#' + (0x1000000 + (R < 255 ? R < 1 ? 0 : R : 255) * 0x10000 +
            (G < 255 ? G < 1 ? 0 : G : 255) * 0x100 +
            (B < 255 ? B < 1 ? 0 : B : 255)).toString(16).slice(1);
    }
};
