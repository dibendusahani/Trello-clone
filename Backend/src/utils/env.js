exports.validateEnv = () => {
  const required = [
    "DB_HOST",
    "DB_USER",
    "DB_PASSWORD",
    "DB_NAME",
    "PORT"
  ];

  required.forEach((key) => {
    if (!process.env[key]) {
      console.error(`❌ Missing env variable: ${key}`);
      process.exit(1);
    }
  });
};
