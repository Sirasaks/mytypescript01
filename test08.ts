//Class Instance(object)

class Student{
    fname : string = ""
    age : number = 0

    //method = ฟังชั่น 

    showInfo(){
        console.log(`Hi....  ${this.fname}`)
        console.log(`Your Age.... ${this.age}`)
    }
}

let ob1 = new Student()
let ob2 = new Student()

ob1.fname = "John"
ob1.age = 20
ob1.showInfo()