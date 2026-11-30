const start = performance.now();
const a = Array.from({ length: 100 }, () => Array(100).fill(5));
const b = Array.from({ length: 100 }, () => Array(100).fill(2));

let c = [];

async function middleloop(i, a, b) {
  // console.log("2");
  for (let j = 0; j < b.length; j++) {
    c[i][j] = await innerloop(i, j, a, b);
  }
}

function innerloop(i, j, a, b) {
  let sum = 0;
  // console.log("3");
  for (let k = 0; k < b.length; k++) {
    sum += a[i][k] * b[k][j];
  }
  return sum;
}

async function outerloop(a, b) {
  for (let i = 0; i < a.length; i++) {
    c[i] = [];
    await middleloop(i, a, b);
    // console.log("1");
  }
}


await outerloop(a, b);

const end = performance.now();
// console.table(c);

console.log("Execution Time:", end - start, "ms");
