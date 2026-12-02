---
item_id: 'visual_probe_20261031_three.new_102'
mod: 'visual_probe_20261031_three'
usage:
  - type: 'eat'
    text: '食物本体: 热量 450, 2×3 竖袋; 品类 FOOD / TREAT, 带肉类标记, 非罐头. 口味写成榴莲, 但热量与咬感字段和三款统一口径'
    source: '据 ProbableFoodPack/ItemCatalog.cs:1542-1562、ProbableFoodPack/ItemCatalog.cs:2070'
  - type: 'sell'
    text: '柜台标价取 d.Value = 23, 是蚯蚓干里最贵的一件; 比原味贵 3 元, 比香辣味贵 2 元, 差别只写在名称与描述上'
    source: '据 ProbableFoodPack/ItemCatalog.cs:1548-1559、ProbableFoodPack/ItemCatalog.cs:2058-2063'
  - type: 'limit'
    text: '标价是三款里最高, 权重却和另两款一样是 6: 价格不进入 SpawnWeight, 抽取时不占便宜; 也没有 PROCESSED_FOOD 类型'
    source: '据 ProbableFoodPack/ItemCatalog.cs:1544-1560、ProbableFoodPack/ItemDef.cs:43-53'
sources:
  - source: '食物商贩换货'
    detail: '普通商贩带原版单件 FOOD/BREVAGE 报价上门时按件数配平与 SpawnWeight 抽取; 这件权重 6, 与香辣、原味两款同档, 在名册里属于最难被抽到的一档(据 ProbableFoodPack/VendorSpawning.cs:401-499、ProbableFoodPack/BalancePolicy.cs:11-21、ProbableFoodPack/NpcOrdinaryPool.cs:10-19、ProbableFoodPack/ItemDef.cs:43-53)'
    probability: '每件原版食物报价约 50%(mod 与原版件数持平时), 命中后还要在池里按权重再抽'
  - source: 'F9 调试刷出'
    detail: '测试版在 F9 菜单的 Spawn 下按「Food / Durian-Flavored Earthworm Jerky」刷一件; 只有未退役的物品注册这个入口(据 ProbableFoodPack/ItemModule.cs:38-50、ProbableFoodPack/ItemModule.cs:78-122)'
related:
  - 'visual_probe_20261031_three.new_101'
  - 'visual_probe_20261031_three.new_103'
  - 'visual_probe_20261031_three.new_50'
  - 'visual_probe_20261031_three.new_13'
notes: '价格 23, 占 2×3 格(宽 2 × 高 3), 热量 450, 非罐头肉类(Canned=false, Meat=true), 商贩池权重 6; Chill=false. 它是整份名册里唯一带榴莲字样的物品, 但源码不会因为「气味浓烈」给它任何负面或正面效果; 三款蚯蚓干同权同热量, 价格从 20 到 23(据 ProbableFoodPack/ItemCatalog.cs:1542-1562、ProbableFoodPack/ItemDef.cs:43-53).'
---
