---
item_id: 'visual_probe_20261031_three.drink_ext_14'
mod: 'visual_probe_20261031_three'
usage:
  - type: 'eat'
    text: '直接喝: 热量 160, 是本批最高的一件; 无酒精, 走 FoodItemHelper.InitFoodItem, Canned=false 且 Meat=false, 按普通食品初始化'
    source: '据 AdditionalDrinkCatalog.cs:279-291、ItemCatalog.cs:2068-2071'
  - type: 'use'
    text: '冷藏与音效: Chill=true 能进冰箱; AudioKind=1 走玻璃瓶音效. 「即饮」只是描述, 没有冲调或加热流程'
    source: '据 AdditionalDrinkCatalog.cs:285-289、ItemCatalog.cs:2083-2086、ChillablePatch.cs:5-11'
  - type: 'limit'
    text: '饮冰室名额: 扩展软饮算在无酒精一侧, 顾玉京一趟最多带 4 件软饮; 它不能像酒那样占用酒类的 3 个名额'
    source: '据 NpcStock.cs:24-29,57-59、NpcRuntime.cs:767-799'
  - type: 'sell'
    text: '商贩替换: 只在 1% 的扩展饮品分支里出现; 无酒精所以权重不乘 1.18, 与同类软饮一样按 1 计'
    source: '据 NpcOrdinaryPool.cs:8-19、VendorSpawning.cs:453-479、ItemDef.cs:43-53'
sources:
  - source: '顾玉京(饮冰室)带货'
    detail: '饮品池里的软饮之一, 单趟无酒精上限 4 件; 买入修正 -9, 赠出桂花糕后 -18, 整摊 8% 批发(据 NpcStock.cs:24-29,46-59、NpcRuntime.cs:607,769、NpcCakeState.cs:71-77)'
    probability: '每趟 2-4 件或 5-7 件, 单件出现率待补充'
  - source: '食物商贩换货'
    detail: '顾客带来的单件原版食品触发替换后, 还要过 1% 才轮到扩展饮品池; 农民等专门顾客的替换不走这层(据 VendorSpawning.cs:411-479、NpcOrdinaryPool.cs:10-19)'
related:
  - 'visual_probe_20261031_three.drink_ext_15'
  - 'visual_probe_20261031_three.drink_ext_24'
  - 'visual_probe_20261031_three.ingredient_beta_wheat_flour'
  - 'visual_probe_20261031_three.npc_card_yin'
notes: '价格 38, 占 1×2 格(宽 1 × 高 2), 热量 160, 非罐头非肉类, 商贩池权重 1; Chill=true, IsDrink=true, AudioKind=1(玻璃). 名称与描述来自 zh.csv:215-216. 38 元是本批最低价, 160 卡是本批最高热量; 扩展软饮里只比合成香草奶油汽水(35 元)贵; 同批配料里另有一件转基因β-小麦粉, 名称里的 β 谷物与它相呼应(据 AdditionalDrinkCatalog.cs:271-292、ItemDef.cs:43-53).'
---
