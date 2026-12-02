---
item_id: 'visual_probe_20261031_three.new_103'
mod: 'visual_probe_20261031_three'
usage:
  - type: 'eat'
    text: '食物本体: 热量 450, 2×3 竖袋; 品类 FOOD / TREAT, 带肉类标记, 非罐头. 描述里的「只以少量盐调味」没有对应字段, 实际与另两款吃法相同'
    source: '据 ProbableFoodPack/ItemCatalog.cs:1563-1583、ProbableFoodPack/ItemCatalog.cs:2070'
  - type: 'sell'
    text: '柜台标价取 d.Value = 20, 落在名册最低一档: 只高于 15 元的水与基础茶、19 元的速食披萨与可乐; 2×3 竖袋与另两款同形'
    source: '据 ProbableFoodPack/ItemCatalog.cs:1569-1580、ProbableFoodPack/ItemCatalog.cs:2058-2063'
  - type: 'limit'
    text: '权重 6 让它在换货池里比 10-12 权重的主食与甜品难出现得多; 作为原味款也没有额外获取途径, 不在康陶食品货单里'
    source: '据 ProbableFoodPack/ItemCatalog.cs:1565-1581、ProbableFoodPack/NpcStock.cs:11-16'
sources:
  - source: '食物商贩换货'
    detail: '普通商贩带原版单件 FOOD/BREVAGE 报价上门时, 先按件数配平决定换不换, 再按 SpawnWeight 抽具体哪件; 这件权重 6, 与香辣、榴莲两款相同, 是同池里最低的一档(据 ProbableFoodPack/VendorSpawning.cs:401-499、ProbableFoodPack/BalancePolicy.cs:11-21、ProbableFoodPack/NpcOrdinaryPool.cs:10-19、ProbableFoodPack/ItemDef.cs:43-53)'
    probability: '每件原版食物报价约 50%(mod 与原版件数持平时), 命中后还要在池里按权重再抽'
  - source: 'F9 调试刷出'
    detail: '测试版在 F9 菜单的 Spawn 下按「Food / Original Earthworm Jerky」刷一件; 只有未退役的物品注册这个入口(据 ProbableFoodPack/ItemModule.cs:38-50、ProbableFoodPack/ItemModule.cs:78-122)'
related:
  - 'visual_probe_20261031_three.new_101'
  - 'visual_probe_20261031_three.new_102'
  - 'visual_probe_20261031_three.new_50'
  - 'visual_probe_20261031_three.04_soy_paste'
notes: '价格 20, 占 2×3 格(宽 2 × 高 3), 热量 450, 非罐头肉类(Canned=false, Meat=true), 商贩池权重 6; Chill=false. 三款蚯蚓干的热量、体积、权重完全一致, 它是最便宜的 20 元款, 与 20 元的即食豆面营养糊(04)、昆虫蛋白棒(new_50)同处最低价位段; 20 元也不是全场最低, 真水与基准茶饮都卖 15 元(据 ProbableFoodPack/ItemCatalog.cs:1563-1583、ProbableFoodPack/ItemDef.cs:43-53).'
---
