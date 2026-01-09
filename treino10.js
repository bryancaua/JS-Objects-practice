/*
Você está finalizando o back-end de uma plataforma de cursos online. Cada curso possui uma lista de estudantes com seus respectivos dados de progresso. 
Sua tarefa é construir um relatório que mostre o desempenho geral da turma.

Você deve escrever um programa que:

1. Crie um objeto chamado curso, com as seguintes propriedades:
. titulo: string com o nome do curso;
. estudantes: um array de objetos, cada um com nome e progresso (número de 0 a 100);
. Um método interno chamado gerarRelatorio.

2. O método gerarRelatorio deve:
. Percorrer o array de estudantes;
. Exibir no console o nome de cada estudante e sua situação:
. Se o progresso for igual ou maior que 70, mostrar "Aprovado";
. Senão, mostrar "Em andamento";
. Ao final, mostrar:
. A quantidade total de estudantes;
. A média geral de progresso da turma.
*/

const curso = {
  titulo: "JavaScript Intermediário",
  estudantes: [
    { nome: "Ana", progresso: 85 },
    { nome: "Carlos", progresso: 40 },
    { nome: "Juliana", progresso: 72 },
    { nome: "Pedro", progresso: 60 }
  ],
    gerarRelatorio: function() {
        let totalEstudantes = 0;
        let mediaTurma = 0;
        let progressoTotal = 0;

        for(const estudante of this.estudantes) {
            let aprovados = estudante.progresso >= 70 ? "Aprovado!" : "Em andamento.";
            console.log(`Estudante ${estudante.nome} | Progresso: ${estudante.progresso}% | Situação: ${aprovados}`);
            progressoTotal += estudante.progresso;
            totalEstudantes++;
            mediaTurma = progressoTotal / totalEstudantes;
        }
        console.log(`Total de estudantes:`, (totalEstudantes));
        console.log(`Média geral da turma: ${mediaTurma}%`);
    }
}

curso.gerarRelatorio();
