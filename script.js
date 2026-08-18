const vermelho = document.getElementById("vermelho");
const amarelo = document.getElementById("amarelo");
const verde = document.getElementById("verde");

// cada etapa tem a luz que acende e quanto tempo ela fica acesa
const ciclo = [
    {luz: vermelho, tempo: 6000}, //vermelho: 3s
    { luz: amarelo, tempo: 6000 }, //amarelo: 3s
    { luz: verde, tempo: 3000 } //verde: 3s
];

let etapa = 0;

function apagarTudo() {
    vermelho. classList.remove("ativo");
    amarelo.classList.remove("ativo")
    verde.classList.remove("ativo")
}

function proximaEtapa() {
    apagarTudo();

    const atual = ciclo[etapa];
    atual.luz.classList.add("ativo");

    etapa = (etapa + 1) % ciclo.length;

    //chama a proxima etapa depois do tempo difinido

    setTimeout(proximaEtapa, atual.tempo)
}

proximaEtapa(); //começa o ciclo