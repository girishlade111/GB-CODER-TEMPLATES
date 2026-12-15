'use strict';

module.exports = (app) => {
  const { router, controller } = app;
  router.get('/', controller.home.index);
  router.get('/api/health', controller.home.health);
  router.get('/api/items', controller.items.index);
  router.post('/api/items', controller.items.create);
};
