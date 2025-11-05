// let fruits =[];
// fruits.push('apple')
// fruits.push('mango')
// fruits.push('grape')
// console.log(fruits)
// fruits.shift()
// console.log(fruits)

let cars = ['bmw', 'alto', 'balano', 'toyota']
console.log(cars.length)

cars.forEach((car, index) => {
    if (car === 'alto') {
        cars[index] = 'ferrari'
    }
})

cars.map((car, index) => {
    console.log(car + ' ' + index)
    if (car === 'alto') {
        cars[index] = 'ferrari'  // Won’t modify original unless assigned
    }
})

console.log(cars)


cars = cars.filter((car, index) => {
    return car != 'balano'
})
console.log(cars)

console.log(cars.indexOf('toyota'))
let name='saniya suvarna'
let nameArray=name.split("")
console.log(nameArray)
console.log(cars.join("@"))
let student={
    "name":"saniya suvarna"
}