---
item_id: 'visual_probe_20261031_three.new_52'
mod: 'visual_probe_20261031_three'
usage:
  - type: 'eat'
    text: '食物本体: 热量 800, 只占 2×1 两格, 平均每格 400 卡, 整个名册里只有全食品人造黄油块(700 卡/格)比它更密; 品类 FOOD / PROCESSED_FOOD / TREAT, 非罐头非肉类, 拆开直接啃'
    source: '据 ItemCatalog.cs:1296-1307、ItemCatalog.cs:2070'
  - type: 'use'
    text: '旧档形状会被收窄: 读档时 RestoreSnackTypeAfterLoad 调 RestoreEnergyBlockFootprint, 这个函数只认 new_52, 把旧存档里 2×2 满格的老形状换成 2×1 并保留原有变换; 新造出来的物品一开始就是 2×1'
    source: '据 ItemCatalog.cs:2102-2126、ItemCatalog.cs:2175-2193'
  - type: 'sell'
    text: '上柜零售: 标价取 d.Value = 28; 它不在康陶食品的成品名单里, 摊位上不会出现, 只能卖自家柜台从换货得来的那几块'
    source: '据 ItemCatalog.cs:1296,2058、NpcStock.cs:11-16'
  - type: 'use'
    text: '拿放手感是纸盒: AudioKind = 0 且 Canned = false, 走 InitCartonBox; Chill = false, 冰箱的 IsChillable 补丁查完定义后仍返回 false, 放不进冷藏'
    source: '据 ItemCatalog.cs:1301-1306、ItemCatalog.cs:2083-2098、ChillablePatch.cs:5-11'
sources:
  - source: '食物商贩换货'
    detail: 'Weight 10 且非酒, SpawnWeight 就是 10, 在按权重抽取的池子里属标准档; 只有顾客带单件原版 FOOD / BREVAGE 来报价时才触发, mod 件数追平原版后就不再替换(据 VendorSpawning.cs:401-480、BalancePolicy.cs:11-22、NpcOrdinaryPool.cs:10-19、ItemDef.cs:43-53)'
    probability: '每件原版食物报价约 50%(mod 与原版数量持平时)'
  - source: 'F9 调试刷出'
    detail: '测试版在 F9 菜单的 Spawn 下按「Food / Synthetic Fat Energy Block」刷一件到背包; 背包放不下时余量会被销毁(据 ItemModule.cs:38-50、ItemModule.cs:78-121)'
related:
  - 'visual_probe_20261031_three.new_57'
  - 'visual_probe_20261031_three.new_54'
  - 'visual_probe_20261031_three.new_55'
  - 'visual_probe_20261031_three.ingredient_allfoods_margarine'
notes: '价格 28, 占 2×1 格(宽 2 × 高 1), 热量 800, 非罐头非肉类(Canned=false, Meat=false), 商贩池权重 10; Chill=false, IsDrink=false, AudioKind=0. 本批十件里每元换到的热量最高(约 28.6 卡/元), 也是除人造黄油原料外单格热量最高的一件, 与 26 元的真空冷食餐块同属「小件高密」口粮; 名称与描述来自 zh.csv:121-122(据 ItemCatalog.cs:1288-1308、ItemDef.cs:43-53).'
---
