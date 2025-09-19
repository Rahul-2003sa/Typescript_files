var a = function (n, m) {
    return n * m;
};
a(4, 5);
var nums = [2, 3, 4, 5, 5, 6, 6, 7];
var even = nums.filter(function (n) { return n % 2 == 0; });
console.log(even);
var employees = [
    { id: 1, name: "Tilak", salary: 100000 },
    { id: 2, name: "bharath", salary: 50000 },
    { id: 3, name: "nabeel", salary: 200000 }
];
var high = employees.filter(function (hig) { return hig.salary > 50000; }).map(function (it) { return it.name; });
console.log(high);
