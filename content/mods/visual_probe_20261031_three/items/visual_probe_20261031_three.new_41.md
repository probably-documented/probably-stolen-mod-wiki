---
item_id: 'visual_probe_20261031_three.new_41'
mod: 'visual_probe_20261031_three'
usage:
  - type: 'eat'
    text: '食物本体: 热量 500, 谷物与蛋白原料打成的均匀膏体, 占 2×3; 品类 FOOD / PROCESSED_FOOD / TREAT, 非罐头非肉类, 撕开吸嘴直接吸'
    source: '据 ProbableFoodPack/ItemCatalog.cs:1140-1160、ProbableFoodPack/ItemCatalog.cs:2070'
  - type: 'use'
    text: '口味家族的基础款: 与烤肉味(42)、菌菇浓汤味(43)、辣咖喱味(45)共用同一段创建代码, 形状 2×3、热量 500、重量 10 完全一致, 差别只在 Value 与描述键, 并排上柜时只能靠图标分辨'
    source: '据 ProbableFoodPack/ItemCatalog.cs:1140-1224、ProbableFoodPack/ItemCatalog.cs:2051-2100'
  - type: 'sell'
    text: '上柜零售: 标价取 d.Value = 19, 是四款营养膏里唯一的 19 元, 另三款各 21; 顾客按原版 FOOD 流程结算'
    source: '据 ProbableFoodPack/ItemCatalog.cs:1148-1158、ProbableFoodPack/ItemCatalog.cs:2058-2063'
sources:
  - source: '食物商贩换货'
    detail: '普通食物商贩上门报价时会把单件原版 FOOD/BREVAGE 换成 mod 食品, 换不换按件数配平, 换哪件按 SpawnWeight; 这件权重 10, 与菌丝培根、麻婆豆腐同档(据 ProbableFoodPack/VendorSpawning.cs:401-499、ProbableFoodPack/BalancePolicy.cs:11-21、ProbableFoodPack/NpcOrdinaryPool.cs:10-20、ProbableFoodPack/ItemDef.cs:43-53)'
    probability: '换货判定约 50%(mod 与原版件数持平时), 池内再按权重分摊'
  - source: 'F9 调试刷出'
    detail: '测试版在 F9 菜单的 Spawn 下按「Food / Standard Nutrient Paste」刷一件; 只有未退役定义会注册这个入口(据 ProbableFoodPack/ItemModule.cs:38-50、ProbableFoodPack/ItemModule.cs:78-122)'
related:
  - 'visual_probe_20261031_three.new_42'
  - 'visual_probe_20261031_three.new_43'
  - 'visual_probe_20261031_three.new_45'
  - 'visual_probe_20261031_three.ingredient_nutrifruit_flour'
notes: '价格 19, 占 2×3 格(宽 2 × 高 3), 热量 500, 非罐头非肉类(Canned=false, Meat=false), 商贩池权重 10; Chill=false. 四款营养膏里只有它保持 19 元, 42/43/45 都是 21 元, 其中 43 已在测试版本里退役; 与 buck_a_slice(19 元 / 450 卡 / 2×3)同价, 但热量多 50(据 ProbableFoodPack/ItemCatalog.cs:1140-1160、ProbableFoodPack/ItemCatalog.cs:1161-1224、ProbableFoodPack/ItemCatalog.cs:20-40、ProbableFoodPack/ItemDef.cs:43-53).'
---
