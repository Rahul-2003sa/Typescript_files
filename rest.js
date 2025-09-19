function myfunct() {
    var numbers = [];
    for (var _i = 0; _i < arguments.length; _i++) {
        numbers[_i] = arguments[_i];
    }
    for (var _a = 0, numbers_1 = numbers; _a < numbers_1.length; _a++) {
        var it = numbers_1[_a];
        console.log(it);
    }
    var sum = 0;
    for (var _b = 0, numbers_2 = numbers; _b < numbers_2.length; _b++) {
        var i = numbers_2[_b];
        sum += i;
    }
    console.log("sum is :: ");
    console.log(sum);
}
myfunct(1, 2, 3, 4, 5, 6, 7, 8);
function greet() {
    var vals = [];
    for (var _i = 0; _i < arguments.length; _i++) {
        vals[_i] = arguments[_i];
    }
    for (var _a = 0, vals_1 = vals; _a < vals_1.length; _a++) {
        var it = vals_1[_a];
        console.log(it);
    }
}
greet("Hi", "Bharath", "Tilak", "....");
