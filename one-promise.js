const start = performance.now();
const a = Array.from({ length: 100 }, () => Array(100).fill(5));
const b = Array.from({ length: 100 }, () => Array(100).fill(2));

let c = [];

function middleloop(i, a, b) {
//   console.log("2");
  for (let j = 0; j < b.length; j++) {
    c[i][j] =  innerloop(i, j, a, b);
  }
}

function innerloop(i, j, a, b) {
  let sum = 0;
//   console.log("3");
  for (let k = 0; k < b.length; k++) {
    sum += a[i][k] * b[k][j];
  }
  return sum;
}

function outerloop(a, b) {
  for (let i = 0; i < a.length; i++) {
    c[i] = [];
    middleloop(i, a, b);
    // console.log("1");
  }
}

async function matrix(a, b){
    await outerloop(a, b);
}


// console.table(c);

const end = performance.now();
matrix(a, b);
console.log("Execution Time:", end - start, "ms");
