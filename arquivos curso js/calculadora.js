/* calculadora para aprender os fundamentos de JS */
const prompt = require('prompt-sync')();

function soma(x, y){
    return x + y; // Retorno direto poupa memória
}

function multiplica(x, y){
    return x * y;
}

function subtrai(x, y){
    return x - y;
}

function divide(x, y){
    if (y === 0) {
        console.log('Não é possível realizar divisão por 0');
        return null; // Retorna null para sinalizar erro
    } 
    return x / y;
}

function main(){
    while(true){
        console.log('\n--- CALCULADORA SIMPLES EM JAVASCRIPT ---');
        console.log('1 - Soma');
        console.log('2 - Subtração');
        console.log('3 - Multiplicação');
        console.log('4 - Divisão');
        console.log('5 - Fechar programa');

        const opcao = prompt('Insira a opção escolhida: ');

        // 1. Verifica a saída ou opção inválida ANTES de pedir os números
        if (opcao === '5') {
            console.log('Encerrando o programa...');
            break;
        }
        
        if (opcao !== '1' && opcao !== '2' && opcao !== '3' && opcao !== '4') {
            console.log('Opção inválida! Tente novamente.');
            continue; // Pula o resto do loop e volta para o menu
        }

        // 2. Só pede os números se a opção for válida (1 a 4)
        // Number() converte o texto do prompt em números reais
        const x = Number(prompt('Insira o valor 1: '));
        const y = Number(prompt('Insira o valor 2: '));

        if(opcao === '1'){
            console.log(`Resultado da Soma: ${soma(x, y)}`);
        }
        else if (opcao === '2'){
            console.log(`Resultado da Subtração: ${subtrai(x, y)}`);
        }
        else if (opcao === '3'){
            console.log(`Resultado da Multiplicação: ${multiplica(x, y)}`);
        }
        else if (opcao === '4'){
            const resultado = divide(x, y);
            if (resultado !== null) {
                console.log(`Resultado da Divisão: ${resultado}`);
            }
        }
    }
}

main();
