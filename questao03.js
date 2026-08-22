let nivelBateria = 100;
const consumoPorCiclo = 15;

while (nivelBateria > 0) {
    nivelBateria -= consumoPorCiclo;

    // Impede que a bateria fique abaixo de zero
    if (nivelBateria < 0) {
        nivelBateria = 0;
    }

    // Exibe o nível atual
    console.log(`Bateria: ${nivelBateria}%`);

    // Verifica o aviso
    if (nivelBateria === 0) {
        console.log("Bateria descarregada.");
    } else if (nivelBateria <= 20) {
        console.log("Aviso: bateria baixa!");
    }
}