---
item_id: 'visual_probe_20261031_three.10_pierre_croissant'
mod: 'visual_probe_20261031_three'
usage:
  - type: 'eat'
    text: '食物本体: 热量 400, 层层酥皮的可颂, 非罐头非肉类; 品类 FOOD / TREAT, 分量介于甜品糊(250)与营养糊(550)之间'
    source: '据 ItemCatalog.cs:516-522、ItemCatalog.cs:2070'
  - type: 'sell'
    text: '上柜零售: 标价取 d.Value = 25, 占 3×1 的横条, 是这一批里唯一只有一格高的食物, 货架排布最省纵向空间'
    source: '据 ItemCatalog.cs:516-519、ItemCatalog.cs:2058-2063'
  - type: 'use'
    text: 'Canned=false、Chill=false, 音效按纸盒处理; 名字里的「皮埃尔式早餐」只是文本, 定义里没有早餐时段或店铺限定, 任何时段都能吃'
    source: '据 ItemCatalog.cs:520-527、ItemDef.cs:5-41、ItemCatalog.cs:2095-2098'
sources:
  - source: '食物商贩换货'
    detail: '这件权重 8, 与三件全息小吃、两件麦丽豆同档, 低于营养糊与军用口粮: 原版单件 FOOD/BREVAGE 报价被替换时, 权重越低越不容易被抽中. 替换由件数配平控制, 不会把整桌原版食物一次换光(据 VendorSpawning.cs:401-475、BalancePolicy.cs:11-21、NpcOrdinaryPool.cs:10-22、ItemDef.cs:43-53)'
    probability: '每件原版食物报价约 50%(mod 与原版数量持平时)'
  - source: 'F9 调试刷出'
    detail: '测试版在 F9 菜单的 Spawn 下按「Food / Pierre''s Croissant」刷一件; 退役定义没有这个入口(据 ItemModule.cs:38-50、ItemModule.cs:78-120)'
related:
  - 'visual_probe_20261031_three.new_37'
  - 'visual_probe_20261031_three.new_73'
  - 'visual_probe_20261031_three.08_rammmmen'
  - 'visual_probe_20261031_three.13_allfoods_strawberry'
notes: '价格 25, 占 3×1 格(宽 3 × 高 1), 热量 400, 非罐头非肉类, 商贩池权重 8; Chill=false. 名称与描述来自 zh.csv:47-48; 与 19 元的菌菇蒸包(new_37)、50 元的营养膏夹心甜甜圈(new_73)同属烘焙点心, 但这件热量居中(据 ItemCatalog.cs:508-528、ItemDef.cs:43-53).'
---
