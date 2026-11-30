A = "B";
console.log("A");
setTimeout(() => {
    console.log("D");
    A = "C";
  }, 4000);
setTimeout(() => console.log(A), 4000);
Promise.resolve("C").then(console.log);
//CALL STACK

console.log("E");

// A E C D B
