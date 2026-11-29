---
item_id: 'visual_probe_20261031_three.new_101'
mod: 'visual_probe_20261031_three'
usage:
  - type: 'eat'
    text: '食物本体: 热量 450, 2×3 的竖袋; 品类只有 FOOD / TREAT, 没有 PROCESSED_FOOD, 带肉类标记(Meat=true), 非罐头'
    source: '据 ProbableFoodPack/ItemCatalog.cs:1521-1541、ProbableFoodPack/ItemCatalog.cs:2070'
  - type: 'sell'
    text: '柜台标价取 d.Value = 21, 在蚯蚓干里居中; 2×3 竖条与另外两款同形, 摆一起时靠贴图区分口味'
    source: '据 ProbableFoodPack/ItemCatalog.cs:1527-1538、ProbableFoodPack/ItemCatalog.cs:2058-2063'
  - type: 'limit'
    text: '权重 6 是名册最低档, 又没有 PROCESSED_FOOD 类型, 普通商贩换货是它唯一正常来源; 名字里的「香辣」只是文本, 源码没有辣度或调味字段'
    source: '据 ProbableFoodPack/ItemCatalog.cs:1523-1540、ProbableFoodPack/ItemDef.cs:43-53'
sources:
  - source: '食物商贩换货'
    detail: '普通商贩带原版单件 FOOD/BREVAGE 报价上门时, 按件数配平决定是否换成本包物品, 换哪件按 SpawnWeight 抽; 这件权重 6, 与另两款蚯蚓干同档, 明显低于 10-12 的主食与甜品(据 ProbableFoodPack/VendorSpawning.cs:401-499、ProbableFoodPack/BalancePolicy.cs:11-21、ProbableFoodPack/NpcOrdinaryPool.cs:10-19、ProbableFoodPack/ItemDef.cs:43-53)'
    probability: '每件原版食物报价约 50%(mod 与原版件数持平时), 命中后还要在池里按权重再抽'
  - source: 'F9 调试刷出'
    detail: '测试版在 F9 菜单的 Spawn 下按「Food / Spicy Earthworm Jerky」刷一件; 只有未退役的物品注册这个入口(据 ProbableFoodPack/ItemModule.cs:38-50、ProbableFoodPack/ItemModule.cs:78-122)'
related:
  - 'visual_probe_20261031_three.new_102'
  - 'visual_probe_20261031_three.new_103'
  - 'visual_probe_20261031_three.new_50'
  - 'visual_probe_20261031_three.ingredient_mala_seasoning'
notes: '价格 21, 占 2×3 格(宽 2 × 高 3), 热量 450, 非罐头肉类(Canned=false, Meat=true), 商贩池权重 6; Chill=false. 三款蚯蚓干除价格与描述外字段完全一致, 它居中(原味 20、榴莲味 23); 三款都不在康陶食品的货单里(据 ProbableFoodPack/ItemCatalog.cs:1521-1541、ProbableFoodPack/NpcStock.cs:11-16、ProbableFoodPack/ItemDef.cs:43-53).'
---
