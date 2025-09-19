function myfunct(...numbers){
    for(var it of numbers){
        console.log(it)
    }
    var sum=0
    for(var i of numbers){
        sum+=i
    }
    console.log("sum is :: ")
    console.log(sum)
}
myfunct(1,2,3,4,5,6,7,8)
function greet(...vals){
    for(var it of vals){
        console.log(it)
    }

}
greet("Hi","Bharath","Tilak","....",)