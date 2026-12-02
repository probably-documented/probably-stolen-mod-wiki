---
item_id: 'visual_probe_20261031_three.new_55'
mod: 'visual_probe_20261031_three'
usage:
  - type: 'eat'
    text: '食物本体: 热量 850, 2×3 六格, 每格约 142 卡; 品类只有 FOOD / TREAT, 少了同批其它口粮都带的 PROCESSED_FOOD 标签, 非罐头非肉类'
    source: '据 ItemCatalog.cs:1359-1370、ItemCatalog.cs:2070'
  - type: 'use'
    text: '「自热」没有对应机制: ItemDef 里没有加热字段, Create 只把热量 / 罐头 / 肉类三项交给 FoodItemHelper, 拆袋就能吃, 不消耗热水也不生成热源'
    source: '据 ItemDef.cs:5-41、ItemCatalog.cs:2064-2071'
  - type: 'sell'
    text: '上柜零售: 标价取 d.Value = 35; 它不在康陶成品名单里, 摊位拿不到, 只能自己卖换来的货'
    source: '据 ItemCatalog.cs:1359、NpcStock.cs:11-16'
  - type: 'mod'
    text: '换货池里的份量担当: Weight 10, 850 卡在六格, 适合当店里最便宜的大份热食替代品, 定价只有长途运输口粮包的一半'
    source: '据 ItemCatalog.cs:1359-1369、ItemDef.cs:43-53、VendorSpawning.cs:401-480'
sources:
  - source: '食物商贩换货'
    detail: 'Weight 10 非酒, 换货权重 10; 池子只收未退役且 SpawnWeight > 0 的定义, 这件在池里(据 NpcOrdinaryPool.cs:10-19、ItemDef.cs:43-53)'
    probability: '每件原版食物报价约 50%(mod 与原版数量持平时)'
  - source: 'F9 调试刷出'
    detail: "测试版 F9 菜单 Spawn 下「Food / Miner's Self-Heating Stew Pack」刷一件; 调试项按英文 fallback 名逐个注册, 退役物品不注册(据 ItemModule.cs:38-50、ItemModule.cs:78-121)"
related:
  - 'visual_probe_20261031_three.new_54'
  - 'visual_probe_20261031_three.new_58'
  - 'visual_probe_20261031_three.new_56'
  - 'visual_probe_20261031_three.ingredient_mala_seasoning'
notes: '价格 35, 占 2×3 格(宽 2 × 高 3), 热量 850, 非罐头非肉类, 商贩池权重 10; Chill=false, IsDrink=false, AudioKind=0. 每元约 24.3 卡, 只输给合成脂肪能量块、殖民者应急餐罐和真空冷食餐块这三件「小件高密」; 本批十件里只有它、冻干米粥袋、军用脱水果干块、营养膏夹心甜甜圈只带 FOOD / TREAT, 其余六件都多一个 PROCESSED_FOOD; 名称与描述来自 zh.csv:127-128(据 ItemCatalog.cs:1351-1371、ItemDef.cs:43-53).'
---
