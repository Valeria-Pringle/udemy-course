class BmiCalcService {
  performBmiCalculation(w, h) {
    if (h === 0) {
      throw new Error("Height cannot be zero");
    }

    let weight = parseFloat(w, 10);
    let height = parseFloat(h, 10);
    return ((weight / height / height) * 10000).toFixed(2);
  }
}

module.exports = { BmiCalcService };
