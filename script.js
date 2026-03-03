// =====================
// DADOS
// =====================
var cartas = [
  { 
    nome: "Raposa",
    imagem: "1.jpeg", 
    atributos: { 
      ataque: 82, 
      defesa: 75, 
      magia: 90 
    } 
  } ,
  { 
    nome: "Foxie", 
    imagem: "2.jpeg", 
    atributos: 
    { 
      ataque: 80, 
      defesa: 70, 
      magia: 60 
    } 
  },
  { 
    nome: "Chicken", 
    imagem: "3.jpeg", 
    atributos: { 
      ataque: 85, 
      defesa: 72, 
      magia: 58 
    } 
  }
];

var cartaJogador = null;
var cartaMaquina = null;

var URL_MOLDURA = "https://www.alura.com.br/assets/img/imersoes/dev-2021/card-super-trunfo-transparent-ajustado.png";

// =====================
// UTILITÁRIOS
// =====================
function aleatorio(max) {
  return parseInt(Math.random() * max);
}

function sorteiaCarta() {
  return cartas[aleatorio(cartas.length)];
}

function sorteiaCartaDiferente(cartaProibida) {
  var c = sorteiaCarta();
  while (c === cartaProibida) {
    c = sorteiaCarta();
  }
  return c;
}

// =====================
// Pegar qual radio ou bolinha foi selecionado
// =====================
function getRadioSelecionado(nomeRadio) {
  var radios = document.getElementsByName(nomeRadio);
  for (var i = 0; i < radios.length; i++) {
    if (radios[i].checked) return radios[i].value;
  }
  return null;
}


// =====================
// UI (TELA)
// =====================
function desenhaCarta(divId, carta, modo) {
  // modo = "jogador" (com radio) ou "maquina" (texto)
  var div = document.getElementById(divId);

  div.style.backgroundImage = `url(${carta.imagem})`;

  var moldura = `<img src="${URL_MOLDURA}" style="width: inherit; height: inherit; position: absolute;">`;
  var nome = `<p class="carta-subtitle">${carta.nome}</p>`;

  var conteudo = "";

  for (var attr in carta.atributos) {
    var valor = carta.atributos[attr];

    if (modo === "jogador") {
      conteudo += `
        <label>
          <input type="radio" name="atributo" value="${attr}">
          ${attr}: ${valor}
        </label><br>
      `;
    } else {
      conteudo += `<p>${attr}: ${valor}</p>`;
    }
  }

  div.innerHTML = moldura + nome + `<div class="carta-status">${conteudo}</div>`;
}

function setBotoes(jaSorteou) {
  document.getElementById("btnSortear").disabled = jaSorteou;
  document.getElementById("btnJogar").disabled = !jaSorteou;
}

// =====================
// MOSTRAR RESULTADO NA TELA
// =====================

function setResultado(texto) {
  document.getElementById("resultado").innerHTML = `<p class="resultado-final">${texto}</p>`;
}

// =====================
// REGRAS DO JOGO
// =====================

// FAZER


// =====================
// AÇÕES
// =====================
function sortearCarta() {
  cartaJogador = sorteiaCarta();
  cartaMaquina = sorteiaCartaDiferente(cartaJogador);

  desenhaCarta("carta-jogador", cartaJogador, "jogador");
  document.getElementById("carta-maquina").innerHTML = ""; // esconde
  document.getElementById("resultado").innerHTML = "";

  setBotoes(true);
}


// =====================
// QUANDO CLICAR NO BOTAO JOGAR
// =====================
//FAZER
