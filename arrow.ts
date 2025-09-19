let a=(n,m)=>{
    return n*m
}
a(4,5)

let nums=[2,3,4,5,5,6,6,7]
const even=nums.filter(n=>n%2==0)
console.log(even)

const employees=[
    {id:1,name:"Tilak",salary:100000},
    {id:2,name:"bharath",salary:50000},
    {id:3,name:"nabeel",salary:200000}
]
const high=employees.filter(hig => hig.salary>50000).map(it => it.name)
console.log(high)