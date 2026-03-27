exports.evaluate = (data, rules) => {
  let results = [];

  for (let rule of rules) {
    const fieldValue = data[rule.field];
    let passed = false;

    switch (rule.operator) {
      case ">":
        passed = fieldValue > rule.value;
        break;
      case "<":
        passed = fieldValue < rule.value;
        break;
      case "==":
        passed = fieldValue == rule.value;
        break;
    }

    results.push({ rule: rule.name, passed });
  }

  return {
    passed: results.every(r => r.passed),
    details: results
  };
};