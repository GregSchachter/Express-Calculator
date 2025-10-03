const express = require("express");
const { arrayBuffer } = require("stream/consumers");

const app = express();

function mean(arr) {
  if (arr.length === 0) {
    return 0;
  }
  let sum = 0;
  for (let i = 0; i < arr.length; i++) {
    sum += arr[i];
  }
  let avg = sum / arr.length;
  return avg;
}

function median(arr) {
  const sorted = arr.sort((a, b) => a - b);
  if (sorted.length % 2 === 0) {
    let idx = sorted.length / 2;
    let med = mean([sorted[idx], sorted[idx - 1]]);
    return med;
  } else {
    let idx = Math.floor(sorted.length / 2);
    let med = sorted[idx];
    return med;
  }
}

function mode(arr) {
  let tempObj = {};
  for (const num of arr) {
    tempObj[num] = (tempObj[num] || 0) + 1;
  }

  let maxFreq = 0;
  for (const key in tempObj) {
    if (tempObj[key] > maxFreq) {
      maxFreq = tempObj[key];
    }
  }

  const modes = [];
  for (const idx in tempObj) {
    if (tempObj[idx] === maxFreq) {
      modes.push(Number(idx));
    }
  }

  return modes;
}

app.get("/mean", (req, res) => {
  const nums = req.query.nums;
  const numsArr = nums.split(",").map((n) => {
    if (Number.isNaN(Number(n))) {
      res.send(`404 Error ${n} is not a number`);
      return;
    } else {
      return Number(n);
    }
  });
  let avg = mean(numsArr);
  const response = { operation: "mean", value: avg };
  res.status(404).send({ response });
});

app.get("/median", (req, res) => {
  const nums = req.query.nums;
  const numsArr = nums.split(",").map((n) => {
    if (Number.isNaN(Number(n))) {
      res.send(`404 Error ${n} is not a number`);
      return;
    } else {
      return Number(n);
    }
  });
  let med = median(numsArr);
  const response = { operation: "median", value: med };
  res.send({ response });
});

app.get("/mode", (req, res) => {
  const nums = req.query.nums;
  const numsArr = nums.split(",").map((n) => {
    if (Number.isNaN(Number(n))) {
      res.send(`404 Error ${n} is not a number`);
      return;
    } else {
      return Number(n);
    }
  });
  let mde = mode(numsArr);
  const response = { operation: "mode", value: mde };
  res.send({ response });
});

app.get("/all", (req, res) => {
  const nums = req.query.nums;
  const numsArr = nums.split(",").map((n) => {
    if (Number.isNaN(Number(n))) {
      res.send(`404 Error ${n} is not a number`);
      return;
    } else {
      return Number(n);
    }
  });
  let avg = mean(numsArr);
  let med = median(numsArr);
  let mde = mode(numsArr);
  const response = { operation: "all", mean: avg, median: med, mode: mde };
  res.send({ response });
});

app.listen(3000, () => {
  console.log("Server Started");
});

module.exports = {
  mean,
  median,
  mode,
};
