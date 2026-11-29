---
item_id: 'visual_probe_20261031_three.new_45'
mod: 'visual_probe_20261031_three'
usage:
  - type: 'eat'
    text: '食物本体: 热量 500, 复合咖喱香料调味的浓稠营养糊, 占 2×3; 品类 FOOD / PROCESSED_FOOD / TREAT, 非罐头非肉类, 开袋即吸'
    source: '据 ProbableFoodPack/ItemCatalog.cs:1204-1224、ProbableFoodPack/ItemCatalog.cs:2070'
  - type: 'use'
    text: '与康陶咖喱餐(04_kangtao_curry, 33 元 / 800 卡)不是同一件: 那件是咖喱酱裹蛋白块的罐头餐, 这件只是调味膏, 定义里没有蛋白块或配菜, 两者之间也没有配方联系'
    source: '据 ProbableFoodPack/ItemCatalog.cs:1204-1224、ProbableFoodPack/ItemCatalog.cs:405-422'
  - type: 'sell'
    text: '上柜零售: 标价取 d.Value = 21, 与烤肉味、菌菇浓汤味同价, 比标准营养膏贵 2 元; 2×3 竖放, 软包装走纸盒音效'
    source: '据 ProbableFoodPack/ItemCatalog.cs:1212-1222、ProbableFoodPack/ItemCatalog.cs:2058-2063、ProbableFoodPack/ItemCatalog.cs:2095-2098'
sources:
  - source: '食物商贩换货'
    detail: '普通食物商贩把顾客带来的单件原版 FOOD/BREVAGE 报价换成本包食品时, 按 SpawnWeight 从池里抽; 这件权重 10, 与菌丝培根、标准营养膏同档(据 ProbableFoodPack/VendorSpawning.cs:401-499、ProbableFoodPack/BalancePolicy.cs:11-21、ProbableFoodPack/NpcOrdinaryPool.cs:10-20、ProbableFoodPack/ItemDef.cs:43-53)'
    probability: '换货判定约 50%(mod 与原版件数持平时), 池内再按权重分摊'
  - source: 'F9 调试刷出'
    detail: '测试版在 F9 菜单的 Spawn 下按「Food / Spicy Curry Nutrient Paste」刷一件; 只有未退役定义会注册这个入口(据 ProbableFoodPack/ItemModule.cs:38-50、ProbableFoodPack/ItemModule.cs:78-122)'
related:
  - 'visual_probe_20261031_three.new_41'
  - 'visual_probe_20261031_three.new_42'
  - 'visual_probe_20261031_three.new_43'
  - 'visual_probe_20261031_three.ingredient_mala_seasoning'
notes: '价格 21, 占 2×3 格(宽 2 × 高 3), 热量 500, 非罐头非肉类(Canned=false, Meat=false), 商贩池权重 10; Chill=false. 描述说辛辣味道掩盖原料气味, 但定义里没有辣度或心情字段, 效果只在文本; 四款营养膏里与 42 同为 21 元, 43 已退役, 41 保持 19 元; 不在康陶食品货单里(据 ProbableFoodPack/ItemCatalog.cs:1204-1224、ProbableFoodPack/ItemDef.cs:5-41、ProbableFoodPack/NpcStock.cs:11-16).'
---
