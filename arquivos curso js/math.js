
function sorteio(min, max){
    const numero = Math.random() * (max - min) + min
    const numero_arredondado = Math.floor(numero)
    console.log(numero_arredondado)
}

sorteio(1, 100)