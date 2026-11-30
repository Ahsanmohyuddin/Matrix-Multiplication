const satart = performance.now();
const a = Array.from({ length: 3 }, () => Array(3).fill(5));
const b = Array.from({ length: 3 }, () => Array(3).fill(2));

let c = [];
function outerloop(a, b) {
  for (let i = 0; i < a.length; i++) {
    c[i] = [];
    middleloop(i, a, b);
  }
}
function middleloop(i, a, b) {
  console.log("two loop");
  for (let j = 0; j < b.length; j++) {
    
    c[i][j] = innerloop(i, j, a, b);
  }
}
function innerloop(i, j, a, b) {
  let sum = 0;
  console.log("Ahsan");
  for (let k = 0; k < b.length; k++) {
    sum += a[i][k] * b[k][j];
  }
  return sum;
}

outerloop(a, b);
console.table(c);
console.log("Execution Time:", end - satart, "ms");
