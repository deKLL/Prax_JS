let array = [true, NaN, "", 34, 49, "Ivan", false, undefined, -5, -375]
/*Враховувати тільки числа*/
let realNums = array.filter(el => Number.isFinite(el))
let positiveNums = realNums.filter(el => el > 0)
let negativeNumbs = realNums.filter(el => el < 0)

if (positiveNums.length > negativeNumbs.length) {
    console.log("Додатніх чисел більше")
}
else if (positiveNums.length < negativeNumbs.length) {
    console.log("Від'ємних чисел більше")
}
else {
    console.log("Рівна кількість додатніх від'ємних чисел")
}

console.log("real Nums: ", realNums)

