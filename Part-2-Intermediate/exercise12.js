let ages = [12, 20, 25, 15, 30];

let adults = ages.filter(function (age) {
  return age >= 18;
});

console.log(adults); // [20, 25, 30]
