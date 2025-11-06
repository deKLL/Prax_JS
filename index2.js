let userlist = [
    {
        name: "Ivan",
        age: 14
    },
    {
        name: "Denys",
        age: 17
    },
    {
        name: "Alex",
        age: 22
    },
    {
        name: "Max",
        age: 16
    },
    {
        name: "Mohammed",
        age: 20
    }
]
let namesLength = 0
for (let element of userlist) {
    namesLength += element.name.length
}
let minAge = Math.min(...userlist.map(el => el.age))
let maxAge = Math.max(...userlist.map(el => el.age))
let result = maxAge - minAge

console.log("maxAge - minAge = ", result)
console.log("Names length: ", namesLength)