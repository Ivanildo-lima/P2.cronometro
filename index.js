let segundos = 0;
let minutos = 0;
let horas = 0;
let intervalo;
let rodando = false;

// Função para formatar os números (ex: 01:09:05)
function formatarTempo(valor) {
    return valor < 10 ? `0${valor}` : valor;
}

// Função principal que atualiza o tempo
function atualizaCronometro() {
    segundos++;

    if (segundos === 60) {
        segundos = 0;
        minutos++;
    }
    if (minutos === 60) {
        minutos = 0;
        horas++;
    }

    console.log(`${formatarTempo(horas)}:${formatarTempo(minutos)}:${formatarTempo(segundos)}`);

}

// iniciar o cronômetro
function iniciar() {
    if (!rodando) {
        rodando = true
        intervalo = setInterval(atualizaCronometro, 1000);
        console.log("Cronômetro iniciando...");

    }
}

// Pausar o cronômetro
function pausar() {
    if (rodando) {
        rodando = false;
        clearInterval(intervalo);
        console.log("Cronômetro pausado.");
    }
}

// Resetar o cronômetro
function resetar() {
    clearInterval(intervalo);
    segundos = 0;
    minutos = 0;
    horas = 0;
    rodando = false;
    console.log("Cronômetro zerado: 00:00:00");
}

// teste rápido (você pode comentar isso depois)
iniciar();


// Exemplo: pausar após 5 segundos
setTimeout(() => {
    pausar();
}, 5000);