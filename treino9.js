/*
Você está desenvolvendo um sistema de manutenção preventiva para uma indústria. Cada máquina registra os meses em que passou por manutenção ao longo do ano, armazenando a quantidade de 
dias parados em um objeto, onde cada chave representa um mês e o valor representa os dias de inatividade.

Agora, o sistema precisa gerar um relatório que exiba:

. O total de dias parados no ano;
. A quantidade de meses com manutenção (ou seja, com valor maior que zero).
. Um alerta caso o total de dias parados seja maior que 20 dias: Status: Atenção! Acima do limite anual. ou Status: Dentro do limite anual.

*/ 

// código que se destaca esse que eu fiz, a resolução do professor tem bem mais linhas e mais verboso, fora as respostas do fórum que são ainda mais! esse código ficou legível, elegante e pode ser adaptado para diferentes cenários

const manutencao = {
  jan: 2,
  fev: 0,
  mar: 5,
  abr: 4,
  mai: 0,
  jun: 7
};

let diasParados = 0;

let mesesManutencao = 0;

for(const mes in manutencao) {
    diasParados += manutencao[mes];
    if(manutencao[mes] > 0) {
        mesesManutencao ++;
    }
}

let aviso = diasParados > 20 ? "Status: Atenção! Acima do limite." : "Status: Dentro do limite anual.";

console.log(`Total de dias parados:`, diasParados);
console.log(`Meses com manutenção registrada:`, mesesManutencao);
console.log(aviso);