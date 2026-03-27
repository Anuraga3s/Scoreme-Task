const { v4: uuidv4 } = require('uuid');

exports.createState = () => {
  return {
    id: uuidv4(),
    status: "STARTED",
    history: ["STARTED"]
  };
};

exports.updateState = (state, newStatus) => {
  state.status = newStatus;
  state.history.push(newStatus);
};