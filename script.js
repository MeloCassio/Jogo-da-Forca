const palavras = ["HUGO SOUZA", "YURI ALBERTO", "GARRO", "MEMPHIS", "RONALDO", "EMERSON SHEIK", "CASSIO", "MARCELINHO CARIOCA", "ROBERTO CARLOS", "CRAQUE NETO", "ROMERO", "DR SOCRATES"]
const palavra = palavras[Math.floor(Math.random() * palavras.length)];

let resposta = Array.from(palavra, char => (char === " " ? "-" : "_"));

let tentativas = 10;
let letrasEscolhidas = []; 

const palavraEl = document.getElementById("palavra");
const tentativasEl = document.getElementById("tentativas");
const mensagemEl = document.getElementById("mensagem");
const letrasEl = document.getElementById("letras");
const letrasEscolhidasEl = document.getElementById("letras-escolhidas");

palavraEl.textContent = resposta.join(" ");


const alfabeto = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
alfabeto.forEach(letra => {
    const btn = document.createElement("button");
    btn.textContent = letra;
    btn.onclick = () => verificarLetra(letra, btn);
    letrasEl.appendChild(btn);
});

function verificarLetra(letra, btn) {
    btn.disabled = true;
     letrasEscolhidas.push(letra); 
    atualizarLetrasEscolhidas(); 
    if (palavra.includes(letra)) {
        for (let i = 0; i < palavra.length; i++) {
            if (palavra[i] === letra) {
                resposta[i] = letra;
            }
        }
        palavraEl.textContent = resposta.join(" ");
    } else {
        tentativas--;
        tentativasEl.textContent = tentativas;
    }

    verificarFim();
}
function atualizarLetrasEscolhidas() { 
      letrasEscolhidasEl.textContent = letrasEscolhidas.join(", ");
}

function verificarFim() {
    if (!resposta.includes("_")) {
        mensagemEl.textContent = "Deu a lógica! Vai Corinthians! ⚫⚪";
        desativarBotoes();
    } else if (tentativas === 0) {
        const mensagensDerrota = [
        `Derrota do Timão?! Só pode ser coisa dos antis! 💀 A palavra era: "${palavra}".`,
        `Hoje os sem mundial fizeram a festa... 🐷 A palavra era: "${palavra}".`,
        `Que fase... os bambi tão rindo à toa! 🦌 A palavra era: "${palavra}".`,
        `Acabou as chances... o time geriátrico está comemorando! 🐟 A palavra era: "${palavra}".`,
    ];
        
        const mensagemAleatoria = mensagensDerrota[Math.floor(Math.random() * mensagensDerrota.length)];

    mensagemEl.textContent = mensagemAleatoria;
    desativarBotoes();
    }
}

function desativarBotoes() {
    const botoes = document.querySelectorAll("#letras button");
    botoes.forEach(btn => btn.disabled = true);
}
