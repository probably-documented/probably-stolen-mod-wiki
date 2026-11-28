# 完整示例

下面是一件中性物品的词条, 只示范结构, 内容不要照抄.

```markdown
---
item_id: 'sample_item'
mod: 'demo_mod'
usage:
  - type: 'use'
    text: '使用后恢复 10 点体力.'
    source: '据 SampleItem.cs:42'
  - type: 'sell'
    text: '可以卖给普通商人, 基础价 10.'
    source: '据 SampleCatalog.cs:18'
sources:
  - source: '商店进货'
    detail: '出现在日用品池的随机货架上.(据 SampleCatalog.cs:18)'
    probability: '每天 1 件'
related:
  - 'sample_material'
  - 'sample_tool'
  - 'demo_shop'
notes: '占地 1x1; 价格 10.(据 SampleItem.cs:12)'
---

```

要点:

- `item_id` 与文件名一致.
- `usage` 至少两条, 每条带 `source`.
- `sources` 的 `source` 是来源名, 出处写在 `detail` 末尾.
- `related` 引用三件真实存在的物品.
- `notes` 放数值和限制, 也带出处.
- 正文留空, 不放图片.
