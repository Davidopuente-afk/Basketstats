// ========================================
// Sistema de Gestión de Datos
// ========================================

class DataManager {
    constructor() {
        this.storage = window.localStorage;
        this.init();
    }

    init() {
        // Inicializar almacenamiento si está vacío
        if (!this.storage.getItem('teams')) {
            this.storage.setItem('teams', JSON.stringify([]));
        }
        if (!this.storage.getItem('players')) {
            this.storage.setItem('players', JSON.stringify([]));
        }
        if (!this.storage.getItem('games')) {
            this.storage.setItem('games', JSON.stringify([]));
        }
    }

    // Operaciones CRUD genéricas
    getAll(key) {
        return JSON.parse(this.storage.getItem(key) || '[]');
    }

    getById(key, id) {
        const items = this.getAll(key);
        return items.find(item => item.id === id);
    }

    save(key, item) {
        const items = this.getAll(key);
        const existingIndex = items.findIndex(i => i.id === item.id);

        if (existingIndex >= 0) {
            items[existingIndex] = item;
        } else {
            items.push(item);
        }

        this.storage.setItem(key, JSON.stringify(items));
        return item;
    }

    delete(key, id) {
        const items = this.getAll(key);
        const filtered = items.filter(item => item.id !== id);
        this.storage.setItem(key, JSON.stringify(filtered));
    }

    // Métodos específicos para equipos
    getTeams() {
        return this.getAll('teams');
    }

    getTeam(id) {
        return this.getById('teams', id);
    }

    saveTeam(team) {
        if (!team.id) {
            team.id = this.generateId();
        }
        return this.save('teams', team);
    }

    deleteTeam(id) {
        this.delete('teams', id);
    }

    // Métodos específicos para jugadores
    getPlayers() {
        return this.getAll('players');
    }

    getPlayer(id) {
        return this.getById('players', id);
    }

    getPlayersByTeam(teamId) {
        return this.getPlayers().filter(p => p.equipoId === teamId);
    }

    savePlayer(player) {
        if (!player.id) {
            player.id = this.generateId();
        }
        if (!player.estadisticas) {
            player.estadisticas = {
                partidos: 0,
                puntos: 0,
                asistencias: 0,
                rebotesOfensivos: 0,
                rebotesDefensivos: 0,
                robos: 0,
                perdidas: 0,
                faltasCometidas: 0,
                faltasRecibidas: 0
            };
        }
        return this.save('players', player);
    }

    deletePlayer(id) {
        this.delete('players', id);
    }

    // Métodos específicos para partidos
    getGames() {
        return this.getAll('games');
    }

    getGame(id) {
        return this.getById('games', id);
    }

    getGamesByTeam(teamId) {
        return this.getGames().filter(g => g.equipoLocal === teamId);
    }

    saveGame(game) {
        if (!game.id) {
            game.id = this.generateId();
        }
        if (!game.estadisticas) {
            game.estadisticas = [];
        }
        if (!game.marcador) {
            game.marcador = { local: 0, visitante: 0 };
        }
        if (!game.estado) {
            game.estado = 'programado';
        }
        return this.save('games', game);
    }

    deleteGame(id) {
        this.delete('games', id);
    }

    // Actualizar estadísticas de jugador después de un partido
    updatePlayerStats(playerId, gameStats) {
        const player = this.getPlayer(playerId);
        if (!player) return;

        player.estadisticas.partidos += 1;
        player.estadisticas.puntos += (gameStats.canastas2 * 2) + gameStats.tirosLibres + (gameStats.canastas3 * 3);
        player.estadisticas.asistencias += gameStats.asistencias;
        player.estadisticas.rebotesOfensivos += gameStats.rebotesOfensivos || 0;
        player.estadisticas.rebotesDefensivos += gameStats.rebotesDefensivos || 0;
        player.estadisticas.robos += gameStats.robos;
        player.estadisticas.perdidas += gameStats.perdidas;
        player.estadisticas.faltasCometidas += gameStats.faltasCometidas || 0;
        player.estadisticas.faltasRecibidas += gameStats.faltasRecibidas || 0;

        this.savePlayer(player);
    }

    // Auxiliar: Generar ID único
    generateId() {
        return Date.now().toString(36) + Math.random().toString(36).substr(2);
    }

    // Auxiliar: Obtener promedios de jugador
    getPlayerAverages(playerId) {
        const player = this.getPlayer(playerId);
        if (!player || player.estadisticas.partidos === 0) {
            return {
                ppg: 0,
                apg: 0,
                ropg: 0,
                rdpg: 0,
                spg: 0,
                tpg: 0,
                fcpg: 0,
                frpg: 0
            };
        }

        const games = player.estadisticas.partidos;
        return {
            ppg: (player.estadisticas.puntos / games).toFixed(1),
            apg: (player.estadisticas.asistencias / games).toFixed(1),
            ropg: ((player.estadisticas.rebotesOfensivos || 0) / games).toFixed(1),
            rdpg: ((player.estadisticas.rebotesDefensivos || 0) / games).toFixed(1),
            spg: (player.estadisticas.robos / games).toFixed(1),
            tpg: (player.estadisticas.perdidas / games).toFixed(1),
            fcpg: ((player.estadisticas.faltasCometidas || 0) / games).toFixed(1),
            frpg: ((player.estadisticas.faltasRecibidas || 0) / games).toFixed(1)
        };
    }
    clearAllData() {
        if (confirm('¿Estás seguro de que quieres borrar TODOS los datos? Esta acción no se puede deshacer.')) {
            this.storage.removeItem('teams');
            this.storage.removeItem('players');
            this.storage.removeItem('games');
            this.storage.removeItem('basketballStats_teams');
            this.storage.removeItem('basketballStats_players');
            this.storage.removeItem('basketballStats_games');
            this.init(); // Reinitialize empty arrays
            alert('Todos los datos han sido borrados.');
            window.location.reload();
        }
    }
}

// Crear instancia global del gestor de datos
const dataManager = new DataManager();

// Comando global expuesto para la consola del navegador
window.borrarTodo = function () {
    dataManager.clearAllData();
};

window.editarPartido = function (gameId) {
    const game = dataManager.getGame(gameId);
    if (!game) {
        console.error(`No se encontró un partido con el ID: ${gameId}`);
        console.log('Puedes ver los IDs de los partidos usando dataManager.getGames()');
        return;
    }

    if (confirm(`¿Estás seguro de que deseas volver a abrir y editar el partido entre ${dataManager.getTeam(game.equipoLocal)?.nombre} y ${game.equipoVisitante}?`)) {
        game.estado = 'en_curso';
        dataManager.saveGame(game);
        app.navigate('live', gameId);
        app.closeModal();
        console.log(`El partido ha sido reabierto.`);
    }
};
