# 输出契约

这是新 mod 的最低结构, 不是模板. 高于最低标准的章节, 字段和写法都不受限制.
机器检查只覆盖"稳定项", 其余靠人工抽查.

## 文件树

```text
content/mods/<modId>/
  _index.md
  items/<文件名>.md
  mechanics/<文件名>.md
  redirects.yaml            (可选)
content/sections/<别名>.md  (需要新分区时)
```

## Mod 页

- frontmatter 有 `title`.
- 正文至少有五节: 简介, 收录内容, 快速入口, 版本说明, 相关页面.
- 收录内容表至少链到一个机制页; 物品行可以写"本页物品图鉴".
- 简介写两三句话, 不照抄整段 manifest; 去掉群号和安装步骤.

## 物品词条

- 数据里的每件物品一份; 差分已经在声明层折叠, 不为折叠掉的件另建词条.
- frontmatter 六键: `item_id`, `mod`, `usage`, `sources`, `related`, `notes`.
- `item_id` 与文件名按去标点规则一致.
- `usage` 每条有 `text` 和 `source`.
- `sources` 每条有 `source` 和 `detail`.
- `related` 只引用数据里存在的 id.
- 正文不嵌图片; 不写绝对路径.

## 机制页

- frontmatter 有 `title` 和 `mod`.
- 至少一篇; 一篇讲一个独立机制主题.
- 平均不少于 2000 字.
- 有触发条件, 运作流程, 数值一览; 数值表每行带来源.
- 推不出的写"待补充", 不臆造.

## 机检与写作约定

机器检查 ( `workflow.js verify` 的 contract 项 ) 只查:

- Mod 页存在, 有 `title`, 有五节;
- 数据里的每件物品有词条;
- 词条六键齐全, `item_id` 与文件名一致, `mod` 等于 modId;
- `usage` 和 `sources` 的每条都有必填字段;
- `related` 是列表, 引用的 id 都在全站数据里;
- 正文没有图片;
- 至少一篇机制页, frontmatter 有 `title` 和 `mod`.

以下只作为写作约定, 不机检:

- 机制页文件名前缀;
- 物品图鉴链接的具体地址;
- 数值表来源的格式;
- 覆盖率与深度 (交给 `entries-report`).

## 标准样例

七个社区 mod 的 Mod 页, 机制页和物品词条就是样例. 新 mod 照它们的结构写,
内容按自己的源码和 README 来.

## 范围

- 契约面向新接入的 mod. 老 mod 的 Mod 页可能是 CMS 空壳 (只有 frontmatter),
  不要拿它去体检老页面; 老 mod 的维护走它自己的流程.
- 工具按数据里的每件物品计算覆盖率. 只想收一部分物品时, 在声明层折叠,
  不在 ledger 里另加排除清单.
