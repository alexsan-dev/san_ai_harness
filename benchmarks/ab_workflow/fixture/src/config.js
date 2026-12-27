export function getJwtSecret() {
  return process.env.JWT_SECRET || 'dev-insecure-fallback-secret-9988';
}
