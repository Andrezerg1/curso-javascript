/* Função do tipo void (sem return)*/

function falaNome(){
    const name = 'André'
    console.log(name)
}


/* Parametros */

function falaNomeP(nome){
    console.log(nome)
}

/* falaNomeP('André') */

/* Return */

function calculoSoma(x, y){
    const z = x + y
    return z
}

const resultado_soma = calculoSoma(10, 10)
console.log(resultado_soma)

/* arrow functions (forma moderna de representação*/

const DataHoje = () => {
    console.log('13/05/2026')
}

