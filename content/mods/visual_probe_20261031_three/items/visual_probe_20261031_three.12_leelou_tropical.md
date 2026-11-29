---
item_id: 'visual_probe_20261031_three.12_leelou_tropical'
mod: 'visual_probe_20261031_three'
usage:
  - type: 'eat'
    text: '食物本体: 热量 210, 热带水果味麦丽豆, 非罐头非肉类; 品类 FOOD / TREAT, 与柠檬味那袋同热量同格位, 差别只在口味文本与贴图'
    source: '据 ItemCatalog.cs:558-564、ItemCatalog.cs:2070'
  - type: 'sell'
    text: '上柜零售: 标价取 d.Value = 37, 比柠檬味便宜 1 元, 占 2×3 格; 顾客带原版 FOOD 报价上门时按原版流程结算这件'
    source: '据 ItemCatalog.cs:558-561、ItemCatalog.cs:2058-2063'
  - type: 'use'
    text: 'Chill=false, 冰箱判定不受影响; 音效按纸盒处理; 「热带风情」只是风味描述, 定义里没有额外的情绪或体力效果'
    source: '据 ItemCatalog.cs:562-568、ItemDef.cs:6-35、ItemCatalog.cs:2095-2098'
sources:
  - source: '食物商贩换货'
    detail: '权重 8: 替换池里与柠檬味麦丽豆、三件全息小吃、可颂同权. 专门类顾客(农民、泥炭客)另有 10% 的来访命中, 命中后同一批里只换一次; 农民池还会排除营养果面粉本身(据 VendorSpawning.cs:437-461、FarmerVisitPolicy.cs:13-29、NpcOrdinaryPool.cs:10-22、ItemDef.cs:43-53)'
    probability: '每件原版食物报价约 50%(mod 与原版数量持平时); 农民一类顾客每次来访 10%'
  - source: 'F9 调试刷出'
    detail: '测试版在 F9 菜单的 Spawn 下按「Food / Leelou Beans Tropical Flavor」刷一件; 名称与描述先查 zh.csv, 查不到才用英文回退名(据 ItemModule.cs:38-50、ItemCatalog.cs:2055-2056、ItemCatalog.cs:2214-2221、Localization/zh.csv:51-52)'
related:
  - 'visual_probe_20261031_three.11_leelou_lemon'
  - 'visual_probe_20261031_three.true_juice_orange_pouch'
  - 'visual_probe_20261031_three.drink_ext_08'
  - 'visual_probe_20261031_three.14_allfoods_peach'
notes: '价格 37, 占 2×3 格(宽 2 × 高 3), 热量 210, 非罐头非肉类, 商贩池权重 8; Chill=false. 与柠檬味一起构成「麦丽豆」这条两件的小线, 两件都定在 210 卡, 是名册里食物类最低的一档(据 ItemCatalog.cs:550-570、ItemDef.cs:43-53).'
---
