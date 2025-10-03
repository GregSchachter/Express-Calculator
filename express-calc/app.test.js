const { mean, median, mode } = require("./app");

test("Get the mean", () => {
  expect(mean([1, 2, 3, 4])).toEqual(2.5);
});

test("Mean of empty array", () => {
  expect(mean([])).toEqual(0);
});

test("Get the median of even number", () => {
  expect(median([1, 2, 3, 4])).toEqual(2.5);
});

test("Get the median of odd number", () => {
  expect(median([1, 2, 3])).toEqual(2);
});

test("Get the mode", () => {
  expect(mode([1, 2, 3, 3])).toEqual([3]);
});

test("Get the mode of duplicate", () => {
  expect(mode([1, 2, 3, 3, 2])).toEqual([2, 3]);
});
