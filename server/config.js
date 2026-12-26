const path = require("path");
require("dotenv").config({ path: path.join(__dirname, ".env") });

const REQUIRED_ENV_VARS = ["MONGODB_URI", "STRIPE_SECRET_KEY", "JWT_SECRET"];

const missing = REQUIRED_ENV_VARS.filter((name) => !process.env[name]?.trim());

if (missing.length > 0) {
	console.error(
		`Missing required environment variable(s): ${missing.join(", ")}\n` +
			"Copy server/.env.example to server/.env and fill in the values."
	);
	process.exit(1);
}

module.exports = {
	mongodbUri: process.env.MONGODB_URI,
	stripeSecretKey: process.env.STRIPE_SECRET_KEY,
	jwtSecret: process.env.JWT_SECRET,
};
