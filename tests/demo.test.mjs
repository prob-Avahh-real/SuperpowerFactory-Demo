import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

test('MoodMap / SuperpowerFactory core entry pages and deployment configs exist', () => {
  for (const rel of [
    'index.html',
    'business-pro-rich-routes.html',
    'wishing-pool.html',
    'points-mall.html',
    'knowledge-base.html',
    'admin-dashboard.html',
    'vercel.json',
    'tailwind.config.js',
  ]) {
    assert.ok(fs.existsSync(path.join(ROOT, rel)), `missing ${rel}`);
  }

  const vercel = JSON.parse(fs.readFileSync(path.join(ROOT, 'vercel.json'), 'utf8'));
  assert.equal(typeof vercel, 'object');
});

test('index.html and 12-emotion route experience contain non-empty interactive content', () => {
  const indexHtml = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  assert.match(indexHtml, /龙华/);
  assert.match(indexHtml, /<!DOCTYPE html>/i);

  const routesHtml = fs.readFileSync(path.join(ROOT, 'business-pro-rich-routes.html'), 'utf8');
  assert.ok(routesHtml.length > 5000, 'rich routes page should contain full interactive route data');
  assert.match(routesHtml, /路线|心情/);

  const wishingHtml = fs.readFileSync(path.join(ROOT, 'wishing-pool.html'), 'utf8');
  assert.match(wishingHtml, /wishing_pool_wishes/);
  assert.match(wishingHtml, /function\s+openWish\s*\(/);
  assert.match(wishingHtml, /function\s+getWishStatus\s*\(/);
});
