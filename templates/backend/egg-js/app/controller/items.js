'use strict';

const { Controller } = require('egg');

const items = [
  { id: 1, title: 'Load Egg Convention Router', layer: 'router', done: true },
  { id: 2, title: 'Resolve Controller Actions', layer: 'controller', done: true },
  { id: 3, title: 'Add Egg Service Layer', layer: 'service', done: false },
];
let nextId = items.length + 1;

class ItemsController extends Controller {
  async index() {
    this.ctx.body = { count: items.length, items };
  }

  async create() {
    const { ctx } = this;
    const body = ctx.request.body || {};
    const title = typeof body.title === 'string' ? body.title.trim() : '';
    if (!title) {
      ctx.status = 400;
      ctx.body = { error: 'Field "title" is required' };
      return;
    }
    const created = {
      id: nextId++,
      title,
      layer: typeof body.layer === 'string' && body.layer.trim() ? body.layer.trim() : 'general',
      done: Boolean(body.done),
    };
    items.push(created);
    ctx.status = 201;
    ctx.body = created;
  }
}

module.exports = ItemsController;
