/*

FOR EACH

*/

const users = [
    {name: "André", age: 20, city: "Jacarezinho", state: "PR"},
    {name: "João", age: 19, city: "Jacarezinho", state: "PR"},
    {name: "Maria", age: 17, city: "Jacarezinho", state: "PR"}
]

users.forEach(function(item, indice, array){
    if(item.age < 18){
        console.log(`o cliente ${item.name} é menor de idade, e está na posição ${indice} do array`)
    }
})