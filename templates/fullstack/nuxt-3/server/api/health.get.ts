export default defineEventHandler(() => {
  return {
    status: 'ok',
    framework: 'nuxt',
    major: 3,
    timestamp: new Date().toISOString(),
  };
});
