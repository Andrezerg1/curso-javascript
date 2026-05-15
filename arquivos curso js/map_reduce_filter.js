const numeros = [1, 2, 3, 4, 5]

/*

MAP - mapear item por item do array

*/

const numeros_vezes_2 = numeros.map( numero => numero * 2)

/* output: [2, 4, 6, 8, 10] */

/*

REDUCE - reduzir o array a um único valor
ex: somar todos os items do array

*/

const soma = numeros.reduce ( (acumulador, valor_atual ) => {
    const total = acumulador + valor_atual

    return total
})

/* Output: 15 */

/*

Filter - filtrar informações em arrays

*/

const pares = numeros.filter(numero =>{
    return numero % 2 === 0
})


/* output: [2, 4] */