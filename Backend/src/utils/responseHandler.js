const successResponse = (data, message = 'Success', statusCode = 200) => {
  return {
    success: true,
    message,
    data,
    statusCode,
  };
};

const errorResponse = (message = 'Error', statusCode = 500, data = null) => {
  return {
    success: false,
    message,
    statusCode,
    data,
  };
};

module.exports = {
  successResponse,
  errorResponse,
};
