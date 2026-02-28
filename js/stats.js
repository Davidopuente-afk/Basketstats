// ========================================
// Módulo de Estadísticas
// ========================================

const StatsModule = {
    render() {
        const teams = dataManager.getTeams();
        const players = dataManager.getPlayers();

        // Agregar estadísticas por equipo
        const teamStats = teams.map(team => {
            const teamPlayers = players.filter(p => p.equipoId === team.id);
            const totalGames = teamPlayers.reduce((sum, p) => Math.max(sum, p.estadisticas.partidos), 0);

            const totalStats = teamPlayers.reduce((acc, player) => {
                acc.partidos += player.estadisticas.partidos;
                acc.puntos += player.estadisticas.puntos;
                acc.asistencias += player.estadisticas.asistencias;
                acc.rebotesOfensivos += player.estadisticas.rebotesOfensivos || 0;
                acc.rebotesDefensivos += player.estadisticas.rebotesDefensivos || 0;
                acc.robos += player.estadisticas.robos;
                acc.perdidas += player.estadisticas.perdidas;
                acc.faltasCometidas += player.estadisticas.faltasCometidas || 0;
                acc.faltasRecibidas += player.estadisticas.faltasRecibidas || 0;
                return acc;
            }, {
                partidos: 0,
                puntos: 0,
                asistencias: 0,
                rebotesOfensivos: 0,
                rebotesDefensivos: 0,
                robos: 0,
                perdidas: 0,
                faltasCometidas: 0,
                faltasRecibidas: 0
            });

            return {
                team,
                players: teamPlayers.length,
                totalGames,
                stats: totalStats
            };
        });

        return `
            <div class="stats-view">
                <div class="card">
                    <div class="card-header">
                        <h2 class="card-title">Estadísticas por Equipo</h2>
                    </div>
                    <div class="card-body">
                        <div class="list">
                            ${teamStats.length > 0
                ? teamStats.map(item => this.renderTeamStats(item)).join('')
                : '<p class="text-muted text-center">No hay equipos con estadísticas</p>'}
                        </div>
                    </div>
                </div>
            </div>
        `;
    },

    renderTeamStats(item) {
        const { team, players, totalGames, stats } = item;
        const totalRebs = stats.rebotesOfensivos + stats.rebotesDefensivos;
        const gamesPlayed = totalGames;

        // Calcular promedios por partido
        const ppg = gamesPlayed > 0 ? (stats.puntos / gamesPlayed).toFixed(1) : '0.0';
        const apg = gamesPlayed > 0 ? (stats.asistencias / gamesPlayed).toFixed(1) : '0.0';
        const rpg = gamesPlayed > 0 ? (totalRebs / gamesPlayed).toFixed(1) : '0.0';
        const spg = gamesPlayed > 0 ? (stats.robos / gamesPlayed).toFixed(1) : '0.0';
        const ropg = gamesPlayed > 0 ? (stats.rebotesOfensivos / gamesPlayed).toFixed(1) : '0.0';
        const rdpg = gamesPlayed > 0 ? (stats.rebotesDefensivos / gamesPlayed).toFixed(1) : '0.0';
        const fcpg = gamesPlayed > 0 ? (stats.faltasCometidas / gamesPlayed).toFixed(1) : '0.0';
        const frpg = gamesPlayed > 0 ? (stats.faltasRecibidas / gamesPlayed).toFixed(1) : '0.0';

        return `
            <div class="list-item" style="flex-direction: column; align-items: flex-start; gap: 1rem;">
                <div style="width: 100%; display: flex; justify-content: space-between; align-items: center;">
                    <div style="display: flex; align-items: center; gap: 1rem;">
                        <div style="width: 50px; height: 50px; border-radius: 50%; background: ${team.color}; 
                                    display: flex; align-items: center; justify-content: center; color: white; font-weight: bold; font-size: 1.25rem;">
                            ${team.nombre.substring(0, 2).toUpperCase()}
                        </div>
                        <div>
                            <div style="font-weight: bold; font-size: 1.1rem;">${team.nombre}</div>
                            <div class="text-muted" style="font-size: 0.875rem;">
                                ${team.categoria} • ${players} jugadores
                            </div>
                        </div>
                    </div>
                    <div class="text-center">
                        <div style="font-size: 1.5rem; font-weight: bold; color: var(--primary);">${ppg}</div>
                        <div class="text-muted" style="font-size: 0.75rem;">PPG</div>
                    </div>
                </div>
                
                <div style="width: 100%; display: grid; grid-template-columns: repeat(4, 1fr); gap: 0.5rem; text-align: center;">
                    <div>
                        <div style="font-weight: bold;">${totalGames}</div>
                        <div class="text-muted" style="font-size: 0.75rem;">PJ</div>
                    </div>
                    <div>
                        <div style="font-weight: bold;">${apg}</div>
                        <div class="text-muted" style="font-size: 0.75rem;">AST</div>
                    </div>
                    <div>
                        <div style="font-weight: bold;">${rpg}</div>
                        <div class="text-muted" style="font-size: 0.75rem;">REB</div>
                    </div>
                    <div>
                        <div style="font-weight: bold;">${spg}</div>
                        <div class="text-muted" style="font-size: 0.75rem;">ROB</div>
                    </div>
                </div>
                
                <div style="width: 100%; display: grid; grid-template-columns: repeat(4, 1fr); gap: 0.5rem; text-align: center; font-size: 0.85rem;">
                    <div>
                        <div style="font-weight: bold; color: var(--accent);">${ropg}</div>
                        <div class="text-muted" style="font-size: 0.7rem;">RO</div>
                    </div>
                    <div>
                        <div style="font-weight: bold; color: var(--secondary);">${rdpg}</div>
                        <div class="text-muted" style="font-size: 0.7rem;">RD</div>
                    </div>
                    <div>
                        <div style="font-weight: bold; color: var(--danger);">${fcpg}</div>
                        <div class="text-muted" style="font-size: 0.7rem;">FC</div>
                    </div>
                    <div>
                        <div style="font-weight: bold; color: var(--warning);">${frpg}</div>
                        <div class="text-muted" style="font-size: 0.7rem;">FR</div>
                    </div>
                </div>
            </div>
        `;
    },

    showGameStats(gameId) {
        const game = dataManager.getGame(gameId);
        if (!game) return;

        const team = dataManager.getTeam(game.equipoLocal);
        const players = dataManager.getPlayersByTeam(game.equipoLocal);

        let html = `
            <h2 class="mb-3">Estadísticas del Partido</h2>
            <div class="mb-3">
                <div style="font-weight: bold; font-size: 1.25rem;">
                    ${game.condicion === 'visitante' ? `${game.equipoVisitante} vs ${team?.nombre}` : `${team?.nombre} vs ${game.equipoVisitante}`}
                </div>
                <div style="font-size: 2rem; font-weight: bold; color: var(--primary); margin: 1rem 0;">
                    ${game.condicion === 'visitante' ? `${game.marcador.visitante} - ${game.marcador.local}` : `${game.marcador.local} - ${game.marcador.visitante}`}
                </div>
            </div>
            
            <table style="width: 100%; font-size: 0.875rem;">
                <thead>
                    <tr style="border-bottom: 2px solid var(--border);">
                        <th style="padding: 0.5rem; text-align: left;">Jugador</th>
                        <th style="padding: 0.5rem; text-align: center;">PTS</th>
                        <th style="padding: 0.5rem; text-align: center;">AST</th>
                        <th style="padding: 0.5rem; text-align: center;">RO</th>
                        <th style="padding: 0.5rem; text-align: center;">RD</th>
                        <th style="padding: 0.5rem; text-align: center;">ROB</th>
                        <th style="padding: 0.5rem; text-align: center;">PER</th>
                        <th style="padding: 0.5rem; text-align: center;">FC</th>
                        <th style="padding: 0.5rem; text-align: center;">FR</th>
                    </tr>
                </thead>
                <tbody>
                    ${players.map(player => {
            const stats = game.estadisticas.find(s => s.jugadorId === player.id) || {};
            const points = (stats.canastas2 || 0) * 2 + (stats.tirosLibres || 0) + (stats.canastas3 || 0) * 3;

            return `
                            <tr style="border-bottom: 1px solid var(--border);">
                                <td style="padding: 0.5rem;">${player.numero} ${player.nombre}</td>
                                <td style="padding: 0.5rem; text-align: center; font-weight: bold;">${points}</td>
                                <td style="padding: 0.5rem; text-align: center;">${stats.asistencias || 0}</td>
                                <td style="padding: 0.5rem; text-align: center;">${stats.rebotesOfensivos || 0}</td>
                                <td style="padding: 0.5rem; text-align: center;">${stats.rebotesDefensivos || 0}</td>
                                <td style="padding: 0.5rem; text-align: center;">${stats.robos || 0}</td>
                                <td style="padding: 0.5rem; text-align: center;">${stats.perdidas || 0}</td>
                                <td style="padding: 0.5rem; text-align: center; color: var(--danger);">${stats.faltasCometidas || 0}</td>
                                <td style="padding: 0.5rem; text-align: center; color: var(--warning);">${stats.faltasRecibidas || 0}</td>
                            </tr>
                        `;
        }).join('')}
                </tbody>
            </table>
            
            <button class="btn btn-primary mt-3" onclick="app.closeModal()">Cerrar</button>
        `;

        app.showModal(html);
    }
};
