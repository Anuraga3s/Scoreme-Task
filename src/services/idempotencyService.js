let store = {};

exports.check = (key) => store[key];

exports.save = (key, response) => {
  store[key] = response;
};