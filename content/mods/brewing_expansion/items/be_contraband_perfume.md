---
item_id: 'be_contraband_perfume'
mod: 'brewing_expansion'
usage:
  - type: 'use'
    text: '在自己的店里对瓶子使用一次, 不用对着客人: 从各条罪证记录里依次扣, 合计最多扣 20000 点; 一瓶 5 次, 用一次少一次, 用完瓶子消失'
    source: '据 RemainingConsumables.cs:72-121,134-163;RemainingItems.cs:254'
  - type: 'drag-target'
    text: '同种香水可以互相合并: 把一瓶拖到另一瓶上, 剩余次数补进没满 5 次的那瓶, 溢出的部分留在原瓶'
    source: '据 RemainingItems.cs:254'
  - type: 'sell'
    text: '基础价 30000, 每用掉一次价值降 6000, 剩余次数越少卖得越便宜'
    source: '据 RemainingItems.cs:254,318-326'
  - type: 'limit'
    text: '违禁等级 4（CRITICAL）: 治安部安检翻到会按最高档处理, 没解锁「安检宽限」升级时直接进逮捕对话'
    source: '据 RemainingItems.cs:255-258;ContrabandHelper.cs:81-91,211-222'
sources:
  - source: '四十七酿酒商店'
    detail: '摆在店里 12,13 号货架, 基础价 30000; 每次进店都会补一件, 同一趟买走之后不会再有第二件（据 FormalShopLayout.cs:73;FormalShop.cs:282-320）'
related:
  - 'be_freedom_perfume'
  - 'be_trade_perfume'
  - 'be_advanced_yeast_reactor'
  - 'be_compact_smuggler_bay'
notes: '价格 30000, 占 2×2 格; 5 次用量, 每次折价 6000, 违禁等级 4。(据 RemainingItems.cs:95,254-257)'
---
