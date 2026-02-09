import colors from "colors";

const logger = (req, res, next) => {
  const method = req.method;
  const url = `${method} - ${req.protocol}://${req.get("host")}${req.originalUrl}`;

  switch (method) {
    case "GET":
      console.log(colors.green(url));
      break;
    case "POST":
      console.log(colors.yellow(url));
      break;
    case "PUT":
      console.log(colors.magenta(url));
      break;
    case "DELETE":
      console.log(colors.red(url));
      break;
    default:
      console.log(url);
  }
  next();
};

export default logger;
