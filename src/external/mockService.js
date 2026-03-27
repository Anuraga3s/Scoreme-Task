exports.callExternalAPI = async () => {

  await new Promise(resolve => setTimeout(resolve, 500));

  if (Math.random() < 0.4) {
    throw new Error("External service failed");
  }

  return { success: true };
};