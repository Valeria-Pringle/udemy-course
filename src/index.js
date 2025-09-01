const Handler = require("./api/Handlers").Handler;
const BmiCalcService = require("./service/BmiCalcService").BmiCalcService;
const handler = new Handler(new BmiCalcService());

exports.performBmiCalculation = handler.performBmiCalculation;
