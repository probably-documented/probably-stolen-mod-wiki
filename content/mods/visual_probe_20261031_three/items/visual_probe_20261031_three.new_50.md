---
item_id: 'visual_probe_20261031_three.new_50'
mod: 'visual_probe_20261031_three'
usage:
  - type: 'eat'
    text: '食物本体: 热量 400, 昆虫蛋白粉拌谷物与种子烘压的紧实蛋白棒, 占 3×1; 品类只有 FOOD / TREAT, 非罐头非肉类, 直接啃'
    source: '据 ProbableFoodPack/ItemCatalog.cs:1246-1266、ProbableFoodPack/ItemCatalog.cs:2070'
  - type: 'sell'
    text: '上柜零售: 标价取 d.Value = 20, 是 3×1 长条里最便宜的成品; 同尺寸的咖喱豆腐条(06)23、皮埃尔可颂(10)25、昆虫香肠(09)29、菌丝培根(08)35, 它更像随手零食'
    source: '据 ProbableFoodPack/ItemCatalog.cs:1254-1264、ProbableFoodPack/ItemCatalog.cs:2058-2063'
  - type: 'use'
    text: '同样是虫蛋白, 蟋蟀肉丸(13)标了 Meat=true, 这根蛋白棒 Meat=false: 定义把它当烘干零食而不是肉制品, 因此不参与肉类相关判定'
    source: '据 ProbableFoodPack/ItemCatalog.cs:1246-1266、ProbableFoodPack/ItemCatalog.cs:1077-1097'
sources:
  - source: '食物商贩换货'
    detail: '普通食物商贩带原版单件 FOOD/BREVAGE 报价上门时按配平与权重抽取; 这件权重 10, 与菌丝培根同档, 抽中后沿用原报价数量(据 ProbableFoodPack/VendorSpawning.cs:401-499、ProbableFoodPack/BalancePolicy.cs:11-21、ProbableFoodPack/NpcOrdinaryPool.cs:10-20、ProbableFoodPack/ItemDef.cs:43-53)'
    probability: '换货判定约 50%(mod 与原版件数持平时), 池内再按权重分摊'
  - source: 'F9 调试刷出'
    detail: '测试版在 F9 菜单的 Spawn 下按「Food / Savory Insect Protein Bar」刷一件; 只有未退役定义会注册这个入口(据 ProbableFoodPack/ItemModule.cs:38-50、ProbableFoodPack/ItemModule.cs:78-122)'
related:
  - 'visual_probe_20261031_three.new_09'
  - 'visual_probe_20261031_three.new_13'
  - 'visual_probe_20261031_three.new_48'
notes: '价格 20, 占 3×1 格(宽 3 × 高 1), 热量 400, 非罐头非肉类(Canned=false, Meat=false), 商贩池权重 10; Chill=false. 三件虫蛋白食品里它最便宜、热量最低(昆虫香肠 09 是 29 元 / 700 卡, 蟋蟀肉丸 13 是 29 元 / 700 卡); 品类比两者少 PROCESSED_FOOD, 只有 FOOD / TREAT; 不在康陶食品货单与旧存档 3×2 修正名单里(据 ProbableFoodPack/ItemCatalog.cs:1246-1266、ProbableFoodPack/ItemCatalog.cs:1056-1097、ProbableFoodPack/NpcStock.cs:11-16).'
---
