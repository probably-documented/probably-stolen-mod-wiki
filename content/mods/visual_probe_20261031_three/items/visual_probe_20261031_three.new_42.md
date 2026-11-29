---
item_id: 'visual_probe_20261031_three.new_42'
mod: 'visual_probe_20261031_three'
usage:
  - type: 'eat'
    text: '食物本体: 热量 500, 在标准营养膏里拌烟熏香料与焦香油脂的调味膏, 占 2×3; 品类 FOOD / PROCESSED_FOOD / TREAT, 非罐头非肉类, 开袋即吸'
    source: '据 ProbableFoodPack/ItemCatalog.cs:1161-1181、ProbableFoodPack/ItemCatalog.cs:2070'
  - type: 'use'
    text: '香味只存在于描述: 物品侧补丁只挂了冷藏判定、名称与描述三段, 没有为烟熏香料注册气味、心情或额外回复效果; 它的参数除 Value 与文本外和标准营养膏一字不差'
    source: '据 ProbableFoodPack/ItemCatalog.cs:1161-1181、ProbableFoodPack/ItemModule.cs:32-49'
  - type: 'sell'
    text: '上柜零售: 标价取 d.Value = 21, 比标准营养膏贵 2 元, 与菌菇浓汤味、辣咖喱味同价; 纸盒软包装, 拿起放下走 InitCartonBox'
    source: '据 ProbableFoodPack/ItemCatalog.cs:1169-1179、ProbableFoodPack/ItemCatalog.cs:2058-2063、ProbableFoodPack/ItemCatalog.cs:2095-2098'
sources:
  - source: '食物商贩换货'
    detail: '普通食物商贩带单件原版 FOOD/BREVAGE 报价上门时按配平与权重决定是否换成 mod 食品; 这件权重 10, 抽中后整件替换并沿用原报价数量(据 ProbableFoodPack/VendorSpawning.cs:401-499、ProbableFoodPack/BalancePolicy.cs:11-21、ProbableFoodPack/NpcOrdinaryPool.cs:10-20、ProbableFoodPack/ItemDef.cs:43-53)'
    probability: '换货判定约 50%(mod 与原版件数持平时), 池内再按权重分摊'
  - source: 'F9 调试刷出'
    detail: '测试版在 F9 菜单的 Spawn 下按「Food / Roast Meat-Flavored Nutrient Paste」刷一件; 只有未退役定义会注册这个入口(据 ProbableFoodPack/ItemModule.cs:38-50、ProbableFoodPack/ItemModule.cs:78-122)'
related:
  - 'visual_probe_20261031_three.new_41'
  - 'visual_probe_20261031_three.new_43'
  - 'visual_probe_20261031_three.new_45'
  - 'visual_probe_20261031_three.ingredient_orbital_seasoning'
notes: '价格 21, 占 2×3 格(宽 2 × 高 3), 热量 500, 非罐头非肉类(Canned=false, Meat=false), 商贩池权重 10; Chill=false. 名字里有「烤肉」但定义 Meat=false, 也不带肉类售价; 四款营养膏里与 43/45 同为 21 元, 43 已退役; 它不在康陶食品货单里(据 ProbableFoodPack/ItemCatalog.cs:1161-1181、ProbableFoodPack/ItemCatalog.cs:1182-1224、ProbableFoodPack/NpcStock.cs:11-16).'
---
