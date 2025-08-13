// Data Type (number string boolean array object ) 

let data1: number
data1 = 10

let data2: string
data2 = "AAA"
data2 = "BBB"
data2 = "CCC"

let data3: boolean
data3 = true
data3 = false

let data4: string[] = ["XXX", "YYY", "ZZZ"]

let data5 : (string | number | boolean)[] = ["AAA", 100, "BBB", 200, true, false]

let data6 : number[] = [10, 20, 30, 40, 50]

let data7 : object = {
    name: "John",   
    age: 30,
    salary : 50000.15,
}
console.log(data7.name);
console.log(data7.age);
console.log(data7.salary);