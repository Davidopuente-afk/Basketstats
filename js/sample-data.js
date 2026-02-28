// ========================================
// Generador de Datos de Prueba
// ========================================

function ImportarDatos() {
    if (!confirm('¿Cargar datos de prueba? Esto sobrescribirá los datos actuales.')) {
        return;
    }

    // Limpiar datos existentes
    localStorage.removeItem('basketballStats_teams');
    localStorage.removeItem('basketballStats_players');
    localStorage.removeItem('basketballStats_games');

    // Crear equipos
    const teams = [
        {
            id: 'team1',
            nombre: 'Cadete A Arcángel',
            categoria: 'Cadete',
            color: '#ff0000ff'
        },
        {
            id: 'team2',
            nombre: 'Pozuelo',
            categoria: 'Senior',
            color: '#2300c0ff'
        },
        {
            id: 'team3',
            nombre: 'Junior A Arcángel',
            categoria: 'Junior',
            color: '#ff0000ff'
        }
    ];

    // Crear jugadores
    const players = [
        // Lakers
        {
            id: 'player1',
            nombre: 'Juan García',
            numero: 23,
            posicion: 'Alero',
            equipoId: 'team1',
            foto: null,
            estadisticas: {
                partidos: 3,
                puntos: 72,
                asistencias: 21,
                rebotesOfensivos: 9,
                rebotesDefensivos: 18,
                robos: 6,
                perdidas: 9,
                faltasCometidas: 6,
                faltasRecibidas: 12
            }
        },
        {
            id: 'player2',
            nombre: 'Carlos Rodríguez',
            numero: 7,
            posicion: 'Base',
            equipoId: 'team1',
            foto: null,
            estadisticas: {
                partidos: 3,
                puntos: 45,
                asistencias: 27,
                rebotesOfensivos: 3,
                rebotesDefensivos: 12,
                robos: 9,
                perdidas: 6,
                faltasCometidas: 3,
                faltasRecibidas: 6
            }
        },
        {
            id: 'player3',
            nombre: 'Miguel Fernández',
            numero: 15,
            posicion: 'Pívot',
            equipoId: 'team1',
            foto: null,
            estadisticas: {
                partidos: 3,
                puntos: 54,
                asistencias: 6,
                rebotesOfensivos: 15,
                rebotesDefensivos: 21,
                robos: 3,
                perdidas: 12,
                faltasCometidas: 9,
                faltasRecibidas: 15
            }
        },
        {
            id: 'player4',
            nombre: 'Pedro Martínez',
            numero: 10,
            posicion: 'Escolta',
            equipoId: 'team1',
            foto: null,
            estadisticas: {
                partidos: 3,
                puntos: 39,
                asistencias: 12,
                rebotesOfensivos: 6,
                rebotesDefensivos: 9,
                robos: 6,
                perdidas: 6,
                faltasCometidas: 6,
                faltasRecibidas: 9
            }
        },
        {
            id: 'player5',
            nombre: 'Luis Sánchez',
            numero: 5,
            posicion: 'Ala-Pívot',
            equipoId: 'team1',
            foto: null,
            estadisticas: {
                partidos: 2,
                puntos: 28,
                asistencias: 8,
                rebotesOfensivos: 8,
                rebotesDefensivos: 14,
                robos: 4,
                perdidas: 6,
                faltasCometidas: 4,
                faltasRecibidas: 8
            }
        },
        // Warriors
        {
            id: 'player6',
            nombre: 'David López',
            numero: 30,
            posicion: 'Escolta',
            equipoId: 'team2',
            foto: null,
            estadisticas: {
                partidos: 2,
                puntos: 56,
                asistencias: 10,
                rebotesOfensivos: 4,
                rebotesDefensivos: 8,
                robos: 6,
                perdidas: 4,
                faltasCometidas: 4,
                faltasRecibidas: 8
            }
        },
        {
            id: 'player7',
            nombre: 'Antonio Ruiz',
            numero: 11,
            posicion: 'Base',
            equipoId: 'team2',
            foto: null,
            estadisticas: {
                partidos: 2,
                puntos: 32,
                asistencias: 18,
                rebotesOfensivos: 2,
                rebotesDefensivos: 10,
                robos: 8,
                perdidas: 6,
                faltasCometidas: 2,
                faltasRecibidas: 6
            }
        },
        {
            id: 'player8',
            nombre: 'Javier Díaz',
            numero: 22,
            posicion: 'Alero',
            equipoId: 'team2',
            foto: null,
            estadisticas: {
                partidos: 2,
                puntos: 38,
                asistencias: 8,
                rebotesOfensivos: 6,
                rebotesDefensivos: 12,
                robos: 4,
                perdidas: 8,
                faltasCometidas: 6,
                faltasRecibidas: 10
            }
        },
        // Celtics Junior
        {
            id: 'player9',
            nombre: 'Alejandro Moreno',
            numero: 8,
            posicion: 'Base',
            equipoId: 'team3',
            foto: null,
            estadisticas: {
                partidos: 0,
                puntos: 0,
                asistencias: 0,
                rebotesOfensivos: 0,
                rebotesDefensivos: 0,
                robos: 0,
                perdidas: 0,
                faltasCometidas: 0,
                faltasRecibidas: 0
            }
        },
        {
            id: 'player10',
            nombre: 'Roberto Jiménez',
            numero: 14,
            posicion: 'Alero',
            equipoId: 'team3',
            foto: null,
            estadisticas: {
                partidos: 0,
                puntos: 0,
                asistencias: 0,
                rebotesOfensivos: 0,
                rebotesDefensivos: 0,
                robos: 0,
                perdidas: 0,
                faltasCometidas: 0,
                faltasRecibidas: 0
            }
        }
    ];

    // Crear partidos
    const now = Date.now();
    const oneDayMs = 24 * 60 * 60 * 1000;

    const games = [
        // Partido finalizado 1
        {
            id: 'game1',
            fecha: now - 7 * oneDayMs,
            equipoLocal: 'team1',
            equipoVisitante: 'Heat',
            estado: 'finalizado',
            marcador: { local: 98, visitante: 92 },
            estadisticas: [
                { jugadorId: 'player1', canastas2: 8, tirosLibres: 4, canastas3: 3, asistencias: 7, rebotesOfensivos: 3, rebotesDefensivos: 6, robos: 2, perdidas: 3, faltasCometidas: 2, faltasRecibidas: 4 },
                { jugadorId: 'player2', canastas2: 4, tirosLibres: 3, canastas3: 2, asistencias: 9, rebotesOfensivos: 1, rebotesDefensivos: 4, robos: 3, perdidas: 2, faltasCometidas: 1, faltasRecibidas: 2 },
                { jugadorId: 'player3', canastas2: 9, tirosLibres: 2, canastas3: 0, asistencias: 2, rebotesOfensivos: 5, rebotesDefensivos: 7, robos: 1, perdidas: 4, faltasCometidas: 3, faltasRecibidas: 5 },
                { jugadorId: 'player4', canastas2: 5, tirosLibres: 1, canastas3: 1, asistencias: 4, rebotesOfensivos: 2, rebotesDefensivos: 3, robos: 2, perdidas: 2, faltasCometidas: 2, faltasRecibidas: 3 },
                { jugadorId: 'player5', canastas2: 4, tirosLibres: 2, canastas3: 1, asistencias: 4, rebotesOfensivos: 4, rebotesDefensivos: 7, robos: 2, perdidas: 3, faltasCometidas: 2, faltasRecibidas: 4 }
            ]
        },
        // Partido finalizado 2
        {
            id: 'game2',
            fecha: now - 4 * oneDayMs,
            equipoLocal: 'team2',
            equipoVisitante: 'Rockets',
            estado: 'finalizado',
            marcador: { local: 105, visitante: 99 },
            estadisticas: [
                { jugadorId: 'player6', canastas2: 7, tirosLibres: 6, canastas3: 4, asistencias: 5, rebotesOfensivos: 2, rebotesDefensivos: 4, robos: 3, perdidas: 2, faltasCometidas: 2, faltasRecibidas: 4 },
                { jugadorId: 'player7', canastas2: 5, tirosLibres: 2, canastas3: 1, asistencias: 9, rebotesOfensivos: 1, rebotesDefensivos: 5, robos: 4, perdidas: 3, faltasCometidas: 1, faltasRecibidas: 3 },
                { jugadorId: 'player8', canastas2: 6, tirosLibres: 4, canastas3: 2, asistencias: 4, rebotesOfensivos: 3, rebotesDefensivos: 6, robos: 2, perdidas: 4, faltasCometidas: 3, faltasRecibidas: 5 }
            ]
        },
        // Partido finalizado 3
        {
            id: 'game3',
            fecha: now - 2 * oneDayMs,
            equipoLocal: 'team1',
            equipoVisitante: 'Bulls',
            estado: 'finalizado',
            marcador: { local: 89, visitante: 95 },
            estadisticas: [
                { jugadorId: 'player1', canastas2: 6, tirosLibres: 2, canastas3: 2, asistencias: 6, rebotesOfensivos: 2, rebotesDefensivos: 5, robos: 2, perdidas: 3, faltasCometidas: 2, faltasRecibidas: 4 },
                { jugadorId: 'player2', canastas2: 3, tirosLibres: 1, canastas3: 1, asistencias: 8, rebotesOfensivos: 1, rebotesDefensivos: 3, robos: 3, perdidas: 2, faltasCometidas: 1, faltasRecibidas: 2 },
                { jugadorId: 'player3', canastas2: 7, tirosLibres: 0, canastas3: 0, asistencias: 2, rebotesOfensivos: 4, rebotesDefensivos: 6, robos: 1, perdidas: 4, faltasCometidas: 3, faltasRecibidas: 5 },
                { jugadorId: 'player4', canastas2: 4, tirosLibres: 2, canastas3: 2, asistencias: 4, rebotesOfensivos: 2, rebotesDefensivos: 3, robos: 2, perdidas: 2, faltasCometidas: 2, faltasRecibidas: 3 },
                { jugadorId: 'player5', canastas2: 3, tirosLibres: 1, canastas3: 2, asistencias: 4, rebotesOfensivos: 4, rebotesDefensivos: 7, robos: 2, perdidas: 3, faltasCometidas: 2, faltasRecibidas: 4 }
            ]
        },
        // Partido finalizado 4
        {
            id: 'game4',
            fecha: now - 1 * oneDayMs,
            equipoLocal: 'team2',
            equipoVisitante: 'Knicks',
            estado: 'finalizado',
            marcador: { local: 112, visitante: 108 },
            estadisticas: [
                { jugadorId: 'player6', canastas2: 8, tirosLibres: 4, canastas3: 3, asistencias: 5, rebotesOfensivos: 2, rebotesDefensivos: 4, robos: 3, perdidas: 2, faltasCometidas: 2, faltasRecibidas: 4 },
                { jugadorId: 'player7', canastas2: 4, tirosLibres: 2, canastas3: 2, asistencias: 9, rebotesOfensivos: 1, rebotesDefensivos: 5, robos: 4, perdidas: 3, faltasCometidas: 1, faltasRecibidas: 3 },
                { jugadorId: 'player8', canastas2: 5, tirosLibres: 2, canastas3: 2, asistencias: 4, rebotesOfensivos: 3, rebotesDefensivos: 6, robos: 2, perdidas: 4, faltasCometidas: 3, faltasRecibidas: 5 }
            ]
        },
        // Partido finalizado 5
        {
            id: 'game5',
            fecha: now - 0.5 * oneDayMs,
            equipoLocal: 'team1',
            equipoVisitante: 'Spurs',
            estado: 'finalizado',
            marcador: { local: 102, visitante: 97 },
            estadisticas: [
                { jugadorId: 'player1', canastas2: 7, tirosLibres: 2, canastas3: 3, asistencias: 8, rebotesOfensivos: 4, rebotesDefensivos: 7, robos: 2, perdidas: 3, faltasCometidas: 2, faltasRecibidas: 4 },
                { jugadorId: 'player2', canastas2: 5, tirosLibres: 3, canastas3: 2, asistencias: 10, rebotesOfensivos: 1, rebotesDefensivos: 5, robos: 3, perdidas: 2, faltasCometidas: 1, faltasRecibidas: 2 },
                { jugadorId: 'player3', canastas2: 8, tirosLibres: 4, canastas3: 0, asistencias: 2, rebotesOfensivos: 6, rebotesDefensivos: 8, robos: 1, perdidas: 4, faltasCometidas: 3, faltasRecibidas: 5 },
                { jugadorId: 'player4', canastas2: 3, tirosLibres: 1, canastas3: 1, asistencias: 4, rebotesOfensivos: 2, rebotesDefensivos: 3, robos: 2, perdidas: 2, faltasCometidas: 2, faltasRecibidas: 3 }
            ]
        },
        // Partido programado
        {
            id: 'game6',
            fecha: now + 2 * oneDayMs,
            equipoLocal: 'team1',
            equipoVisitante: 'Mavericks',
            estado: 'programado',
            marcador: { local: 0, visitante: 0 },
            estadisticas: []
        },
        // Partido programado
        {
            id: 'game7',
            fecha: now + 5 * oneDayMs,
            equipoLocal: 'team3',
            equipoVisitante: 'Nets Junior',
            estado: 'programado',
            marcador: { local: 0, visitante: 0 },
            estadisticas: []
        }
    ];

    // Guardar en localStorage
    localStorage.setItem('basketballStats_teams', JSON.stringify(teams));
    localStorage.setItem('basketballStats_players', JSON.stringify(players));
    localStorage.setItem('basketballStats_games', JSON.stringify(games));

    alert('✅ Datos de prueba cargados exitosamente!\n\n📊 Datos creados:\n• 3 equipos\n• 10 jugadores\n• 7 partidos (5 finalizados, 2 programados)\n\n¡Recarga la página para verlos!');

    // Recargar página
    window.location.reload();
}


