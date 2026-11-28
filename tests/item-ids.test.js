'use strict';

// resolveItemId：文件名里的物品 id 归到数据里的真实 id。
// 精确命中 > 大小写不敏感唯一命中 > 去掉标点后唯一命中（游戏 id 带撇号，
// 文件名只能写短横线）。有歧义一律返回 null（调用方当成纯手写物品处理）。

const { test } = require('node:test');
const assert = require('node:assert/strict');

const { resolveItemId, normalizeId } = require('../tools/build/item-ids.js');

const ids = ['gear.maidDress', 'Abyss\'sFlower', 'Maid\'sTail', 'ab', 'a-b'];

test('精确命中优先', () => {
  assert.equal(resolveItemId('Maid\'sTail', ids), 'Maid\'sTail');
  assert.equal(resolveItemId('gear.maidDress', ids), 'gear.maidDress');
});

test('只差大小写时唯一匹配', () => {
  assert.equal(resolveItemId('gear.maiddress', ids), 'gear.maidDress');
});

test('撇号换成短横线的文件名归到带撇号的真实 id', () => {
  assert.equal(resolveItemId('abyss-s-flower', ids), 'Abyss\'sFlower');
  assert.equal(resolveItemId('maid-s-tail', ids), 'Maid\'sTail');
});

test('去掉标点后撞多个 id 时按歧义返回 null', () => {
  // 'ab' 与 'a-b' 去掉标点后都是 'ab'
  assert.equal(resolveItemId('a-b', ['ab', 'a-b']), 'a-b'); // 精确命中仍优先
  assert.equal(resolveItemId('ab', ['ab', 'a-b']), 'ab'); // 精确命中
  assert.equal(resolveItemId('a_b', ['ab', 'a-b']), null); // 归一后两个都命中
});

test('没有命中的文件名返回 null 且不改大小写行为', () => {
  assert.equal(resolveItemId('nothing-here', ids), null);
  assert.equal(resolveItemId('abyss-s-flower-2', ids), null);
});

test('normalizeId 只留字母数字与中文', () => {
  assert.equal(normalizeId('Maid\'s Tail'), 'maidstail');
  assert.equal(normalizeId('a-b_c.d'), 'abcd');
});
