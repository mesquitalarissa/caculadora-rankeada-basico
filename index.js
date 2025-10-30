const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function definirNivel(vitorias) {
  const niveis = [
    { max: 9, nome: "Ferro" },
    { max: 20, nome: "Bronze" },
    { max: 50, nome: "Prata" },
    { max: 80, nome: "Ouro" },
    { max: 90, nome: "Diamante" },
    { max: 100, nome: "Lendário" },
    { max: Infinity, nome: "Imortal" },
  ];

  for (let nivel of niveis) {
    if (vitorias <= nivel.max) {
      return nivel.nome;
    }
  }
}

function calcularRanked(vitorias, derrotas) {
  let saldo = vitorias - derrotas;
  let nivel = definirNivel(vitorias);
  console.log(
    `\nO Herói tem de saldo de ${saldo}, contando com ${derrotas} derrotas e ${vitorias} vitórias. Ele está no nível de ${nivel}`
  );
}

rl.question("Digite o número de vitórias: ", (v) => {
  rl.question("Digite o número de derrotas: ", (d) => {
    const vitorias = Number(v);
    const derrotas = Number(d);

    calcularRanked(vitorias, derrotas);
    rl.close();
  });
});
