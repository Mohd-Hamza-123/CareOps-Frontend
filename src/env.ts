const requiredEnv = (key: string, value: string | undefined) => {
  if (!value) {
    throw new Error(`Missing environment variable: ${key}`);
  }
  return value;
};

export const env = {
  API_URL: requiredEnv("API_URL", process.env.API_URL),
  
};