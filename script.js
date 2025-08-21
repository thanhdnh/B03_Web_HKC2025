let x = 2, y =3;
let z = x + y;

console.log("The sum of x and y is: " + z);
//document.writeln("The sum of x and y is: " + z);

let m = 2, n = 5;
let u = "Hello", v = "World";
let r = [1, 2, 3];
let s = [4, 5];

function Sum(x, y){
    let s = x + y; 
    return s;
}
//document.writeln("<br>The sum of m and n is: " + Sum(m, n));

function Sum2(x, y){
    return x + " "+y;
}
//document.writeln("<br>The concatenation of u and v is: " + Sum2(u, v));

function Sum3(x, y){
    let result = [];
    for (let i in x) {
        result.push(x[i]);
    }
    for (let i in y) {
        result.push(y[i]);
    }
    return result;
}
//document.writeln("<br>The concatenation of r and s is: " + Sum3(r, s));
    
let txt1 = document.getElementById("txt1");
let txt2 = document.querySelector("#txt2");
/*document.writeln(Sum(parseInt(txt1.value), 
                        parseInt(txt2.value)));*/
function Evaluate(){
    let result = Sum(parseInt(txt1.value), 
                        parseInt(txt2.value));
    let node = document.createElement("p");
    node.innerText = result;
    document.body.appendChild(node);
}
txt1.addEventListener("change", Evaluate, false);
txt2.addEventListener("change", Evaluate, false);

let sum = 0;
function addToSum(value) {
    sum += value;
    document.getElementById("sum").innerText = "Current Sum: " + sum;
}
function getRandomColor() {
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);
    return `rgb(${r}, ${g}, ${b})`;
}

function creatbuttons(length) {
    let btn = document.createElement("button");
    for(let i = 0; i < length; i++) {
        const button = btn.cloneNode(true);
        button.addEventListener("click", function() {
            addToSum(i + 1);
        });
        button.innerText = "Button " + (i + 1);
        /* sinh màu */
        button.style.backgroundColor = getRandomColor();
        document.body.appendChild(button);
    }
}

creatbuttons(10);