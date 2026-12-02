const jwtSecret = process.env.JWT_SECRET;

if (!jwtSecret || !jwtSecret.trim()) {
  throw new Error("JWT_SECRET environment variable is required");
}

export default jwtSecret;
