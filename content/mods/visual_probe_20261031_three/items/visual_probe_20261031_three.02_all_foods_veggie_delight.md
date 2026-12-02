---
item_id: 'visual_probe_20261031_three.02_all_foods_veggie_delight'
mod: 'visual_probe_20261031_three'
usage:
  - type: 'eat'
    text: '食物本体: 热量 500, 植物原料做的即食餐, 非罐头、非肉类; 品类是 FOOD / PROCESSED_FOOD / TREAT, 直接按原版进食流程吃掉'
    source: '据 ItemCatalog.cs:94-99、ItemCatalog.cs:2070'
  - type: 'sell'
    text: '上柜零售: 标价取 d.Value = 33, 占 1×4 格的细长盒, 摆上柜台按原版 FOOD 流程卖给顾客'
    source: '据 ItemCatalog.cs:93-97、ItemCatalog.cs:2058-2063'
  - type: 'limit'
    text: '退役: 定义里 Retired = true, SpawnWeight 为 0, 不进商贩报价池, 也不出现在 F9 调试菜单; 只能从旧存档里已有的实例得到'
    source: '据 ItemCatalog.cs:87、ItemDef.cs:43-53、NpcOrdinaryPool.cs:12、ItemModule.cs:41-50'
sources:
  - source: '旧存档遗留'
    detail: '注册时不过滤 Retired, 所以它仍占一个物品 id 与贴图, 读旧档时不会变成空物品; 新开局没有正常刷出渠道(据 ItemCatalog.cs:2032-2040、ItemDef.cs:86-105)'
related:
  - 'visual_probe_20261031_three.01_all_foods_meat_delight'
  - 'visual_probe_20261031_three.01_allfoods_meatworld'
  - 'visual_probe_20261031_three.05_allfoods_corn'
  - 'visual_probe_20261031_three.14_allfoods_peach'
notes: '价格 33, 占 1×4 格(宽 1 × 高 4), 热量 500, 非罐头非肉类(Canned=false, Meat=false); 字面量 Weight 10, 退役后刷出权重为 0. Chill=false. 全食品这条线的蔬食款, 已退役(据 ItemCatalog.cs:86-104、ItemDef.cs:43-53).'
---
