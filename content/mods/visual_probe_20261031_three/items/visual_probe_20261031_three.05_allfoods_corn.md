---
item_id: 'visual_probe_20261031_three.05_allfoods_corn'
mod: 'visual_probe_20261031_three'
usage:
  - type: 'eat'
    text: '食物本体: 热量 450, 玉米风味营养浓汤罐头, 非肉类; 带 FOOD / PROCESSED_FOOD / TREAT 三类, 开罐即食'
    source: '据 ItemCatalog.cs:433-438、ItemCatalog.cs:2070'
  - type: 'sell'
    text: '上柜零售: 标价取 d.Value = 23, 2×2 罐头; 顾客买走按原版 FOOD 流程结算'
    source: '据 ItemCatalog.cs:432-436、ItemCatalog.cs:2058-2063'
  - type: 'use'
    text: '包装按罐头处理(Canned=true), 音效走 InitCannedFood; 虽叫浓汤, IsDrink=false, 不按饮品处理, 也不进饮品货池'
    source: '据 ItemCatalog.cs:437-440、ItemCatalog.cs:2091-2093、NpcOrdinaryPool.cs:9-20'
sources:
  - source: '食物商贩换货'
    detail: '食物商贩上门报价时, 原版单件 FOOD/BREVAGE 会按配平被换成本包食物, 再按 Weight 抽一件; 这件 Weight 10, 属于池里的标准权重(据 VendorSpawning.cs:401-475、BalancePolicy.cs:11-21、NpcOrdinaryPool.cs:10-22、ItemDef.cs:43-53)'
    probability: '每件原版食物报价约 50%(mod 与原版数量持平时)'
  - source: 'F9 调试刷出'
    detail: '测试版可在 F9 菜单的 Spawn 下按「Food / All Foods Country Fresh Canned Corn-Flavored Nutrient Soup」刷一件; 退役物品没有这个入口(据 ItemModule.cs:38-50、ItemModule.cs:78-120)'
related:
  - 'visual_probe_20261031_three.01_allfoods_meatworld'
  - 'visual_probe_20261031_three.02_all_foods_veggie_delight'
  - 'visual_probe_20261031_three.13_allfoods_strawberry'
  - 'visual_probe_20261031_three.ingredient_allfoods_margarine'
notes: '价格 23, 占 2×2 格(宽 2 × 高 2), 热量 450, 罐头非肉类(Canned=true, Meat=false), 商贩池权重 10; Chill=false, IsDrink=false. 全食品这条线的低价罐头, 与 23 块的咖喱豆腐条同价, 但这条是罐头汤(据 ItemCatalog.cs:426-443、ItemDef.cs:43-53).'
---
