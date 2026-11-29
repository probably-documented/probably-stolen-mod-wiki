---
item_id: 'visual_probe_20261031_three.coffee_syn_milk'
mod: 'visual_probe_20261031_three'
usage:
  - type: 'eat'
    text: '饮料本体: 热量 350, 2×2 的杯装奶咖; 品类 FOOD / BREVAGE / PROCESSED_FOOD / TREAT, 是这批里仅有的两件带 PROCESSED_FOOD 的饮品之一(另一件是金牌鲜奶奶昔)'
    source: '据 ItemCatalog.cs:917-925、ItemCatalog.cs:2070'
  - type: 'use'
    text: '冷藏: Chill=true, 冰箱原判定为 false 时由补丁接手返回 true; 同批所有饮品都带这个标记, 没有例外'
    source: '据 ItemCatalog.cs:924、ChillablePatch.cs:5-11'
  - type: 'sell'
    text: '上柜零售: 标价取 d.Value = 21, 占 2×2 格; 它不在康陶的成品名单、也不在饮冰室的酒水单里, 所以柜台上的货只能来自换货或旧存档'
    source: '据 ItemCatalog.cs:917-921、ItemCatalog.cs:2058-2082、NpcStock.cs:11-20'
  - type: 'use'
    text: '「早班、夜班都有一杯」只是描述: ItemDef 里没有时段、提神或增益字段, 建物品只走 FoodItemHelper.InitFoodItem, 喝下去不附带任何状态'
    source: '据 ItemDef.cs:5-41、ItemCatalog.cs:2064-2071'
sources:
  - source: '食物商贩换货'
    detail: 'Weight 8 属低权重档, 与两款可乐、全息小吃同权; 顾客带单件原版 FOOD/BREVAGE 报价时触发, 换不换由 mod 与原版的件数配平决定(据 VendorSpawning.cs:401-480、BalancePolicy.cs:11-22、NpcOrdinaryPool.cs:10-19、ItemDef.cs:43-53)'
    probability: '每件原版食物报价约 50%(mod 与原版数量持平时)'
  - source: 'F9 调试刷出'
    detail: '测试版在 F9 菜单的 Spawn 下按「Food / Synthetic Milk Coffee」刷一件到背包; 退役物品不注册这个入口, 背包放不下时余量会被销毁(据 ItemModule.cs:38-50、ItemModule.cs:78-120)'
related:
  - 'visual_probe_20261031_three.dairing_dairy_milkshake'
  - 'visual_probe_20261031_three.drink_ext_23'
  - 'visual_probe_20261031_three.drink_ext_24'
  - 'visual_probe_20261031_three.new_80'
notes: '价格 21, 占 2×2 格(宽 2 × 高 2), 热量 350, 非罐头非肉类(Canned=false, Meat=false), 商贩池权重 8; Chill=true, IsDrink=true, AudioKind=0(纸盒音效). 名称与描述来自 zh.csv:85-86. 21 元比两款可乐贵 1 到 2 元, 占格却是 2×2, 比可乐与四款罐装/瓶装茶饮都宽, 只小于 2×3 的奶昔; 与 63 元的奶昔同挂 PROCESSED_FOOD(据 ItemCatalog.cs:909-929、ItemDef.cs:43-53).'
---
