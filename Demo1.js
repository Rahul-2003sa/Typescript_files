var Demo1 = /** @class */ (function () {
    function Demo1() {
        console.log("This is constructor");
    }
    Demo1.prototype.display = function () {
        console.log("This is method");
    };
    return Demo1;
}());
var d = new Demo1();
d.display();
