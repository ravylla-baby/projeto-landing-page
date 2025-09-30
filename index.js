var Leonardo = window.document.getElementById("Leonardo");
var Samantha = window.document.getElementById("Samantha");
var Bruna = window.document.getElementById("Bruna");
var setaEsquerda = window.document.getElementById("seta-esquerda");
var setaDireita = window.document.getElementById("seta-direita");

function RolarParaDireita() {
    Leonardo.style = "display:none";
    Bruna.style = "display:flex";
    setaDireita.style = "display:none";
    setaEsquerda.style = "display:flex"; marginTop = "55px";
}

function RolarParaEsquerda() {
    Leonardo.style = "display:flex";
    Bruna.style = "display:none";
    setaDireita.style = "display:flex"; marginTop = "55px";
    setaEsquerda.style = "display:none";
}