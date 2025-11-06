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
let incrementAge = 0

for(let el of userlist) {
    incrementAge+= incrementAge
}

let average = incrementAge / userlist.length
console.log(average)    