'use strict';

// 文件名里的物品 id（导入计划 Task 11）。
//
// CMS 保存词条时按「物品 ID」一栏给文件命名；顶层 `slug: { lowercase: false }`
// 生效（0.271.0 实测：改完配置要把页面整个刷新一次），所以保存不会改掉大小写。
// 即便如此，手打的物品 ID 仍可能与真实 id 只差大小写（gear.maidDress 写成
// gear.maiddress）。文件名与真实 id 只差大小写时，构建仍应把它归到那件物品：
// 内容检查、补充层合并、正文读取都走这一个函数，跨平台（Windows 不区分大小写、
// CI 的 Linux 区分）行为一致。
//
// 还有一类：真实 id 带撇号（游戏源码里的 Maid'sTail），而文件名只允许英文、
// 数字、短横线、下划线、点和中文（内容检查 G）。这种文件名只能把撇号换成
// 短横线（maid-s-tail）。所以先按大小写不敏感匹配，再按「去掉标点后相等」
// 匹配一次，只接受唯一结果。
//
// 只接受唯一匹配：精确命中优先；简称命中多个 id 按有歧义处理，返回 null。

/** 只留字母、数字与中文，用于撇号/短横线等标点差异的兜底比较。 */
function normalizeId(text) {
  return String(text).toLowerCase().replace(/[^a-z0-9\u4e00-\u9fff]/g, '');
}

/**
 * @param {string} fileId 文件名里的 id（不含 .md）
 * @param {Iterable<string>} ids 数据里的真实物品 id
 * @returns {string|null} 命中的真实 id；没有命中或有歧义时为 null
 */
function resolveItemId(fileId, ids) {
  const all = [...ids];
  if (all.includes(fileId)) return fileId;
  const lower = fileId.toLowerCase();
  const matches = all.filter((id) => id.toLowerCase() === lower);
  if (matches.length === 1) return matches[0];
  if (matches.length > 1) return null;
  const norm = normalizeId(fileId);
  if (norm === '') return null;
  const loose = all.filter((id) => normalizeId(id) === norm);
  return loose.length === 1 ? loose[0] : null;
}

module.exports = { resolveItemId, normalizeId };
