const Result = require("./result");

class Handler {
  constructor(bmiCalcService) {
    this.handleCalculation = (event, context, callback) => {
      try {
        let weight = event.queryStringParameters.weight;
        let height = event.queryStringParameters.height;
        if (isNaN(weight) || isNaN(height)) {
          return new Result.BadRequest_400("Weight and Height must be numbers");
        }
        let bmiResult = this.bmiCalcService.performBmiCalculation(
          weight,
          height
        );
        return new Result.OK_200(bmiResult);
      } catch (e) {
        return new Result.InternalServerError_500(e);
      }
    };
    this.bmiCalcService = bmiCalcService;
  }
}
exports.Handler = Handler;
