let logs = [];

exports.log = (requestId, data) => {
  logs.push({
    requestId,
    data,
    timestamp: new Date().toISOString()
  });
};

exports.getLogs = () => logs;