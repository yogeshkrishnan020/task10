for (let i = 1; i <= 30; i++) {
  if (i % 2 == 0 && i % 7 == 0) {
    console.log(`${i} Multiple of 2 & 7`);
  } else if (i % 2 == 0) {
    console.log(`${i} Multiple of 2`);
  } else if (i % 7 == 0) {
    console.log(`${i} Multiple of 7`);
  } else {
    console.log(`${i}`);
  }
}