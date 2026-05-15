const prompt = require('prompt-sync')();

function geraNumero(min, max){
        const numero = Math.random() * (max - min) + min
        const numero_inteiro = Math.floor(numero)

        return numero_inteiro
    }

const numero_inteiro = geraNumero(1,100)


while(true){
    
    const palpite = Number(prompt('Insira o seu palpite: '))
    if(palpite == numero_inteiro){
        console.log('Você acertou!')
        break;
    }
    else if(palpite > numero_inteiro){
        console.log(`${palpite} é maior do que o número`)
    }
    else{
        console.log(`${palpite} é menor que o número.`)
    }
}