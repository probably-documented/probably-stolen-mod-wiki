---
item_id: 'visual_probe_20261031_three.drink_ext_19'
mod: 'visual_probe_20261031_three'
usage:
  - type: 'eat'
    text: '直接喝: 热量 80, 无酒精, 走 FoodItemHelper.InitFoodItem; 「冰茶」只是名称, 与冷藏判定无关'
    source: '据 AdditionalDrinkCatalog.cs:389-394、ItemCatalog.cs:2068-2071'
  - type: 'use'
    text: '冷藏与音效: Chill=true 能进冰箱; AudioKind=1 走玻璃瓶音效, 1×2 的瓶身在柜台上一格宽就够'
    source: '据 AdditionalDrinkCatalog.cs:395-400、ItemCatalog.cs:2083-2086、ChillablePatch.cs:5-11'
  - type: 'limit'
    text: '饮冰室名额: 算无酒精软饮, 单趟最多 4 件; 与它同池的还有咖啡、汽水与另外几款茶'
    source: '据 NpcStock.cs:24-29,57-59、NpcRuntime.cs:767-799'
  - type: 'sell'
    text: '商贩替换: 扩展饮品分支的候选之一, 权重 1; 普通商贩只换原版食品, 不会把它当常备货'
    source: '据 NpcOrdinaryPool.cs:8-19、VendorSpawning.cs:411-479、ItemDef.cs:43-53'
sources:
  - source: '顾玉京(饮冰室)带货'
    detail: '饮品池的软饮, 单趟无酒精上限 4 件; 买入修正 -9, 赠出桂花糕后 -18, 整摊 8% 批发(据 NpcStock.cs:24-29,46-59、NpcRuntime.cs:607,769、NpcCakeState.cs:71-77)'
    probability: '每趟 2-4 件或 5-7 件, 单件出现率待补充'
  - source: '食物商贩换货'
    detail: '替换触发后还要过 1% 的扩展饮品判定, 再按权重 1 抽取; 只对单件、未装袋的原版 FOOD/BREVAGE 生效(据 VendorSpawning.cs:411-479、NpcOrdinaryPool.cs:10-19)'
related:
  - 'visual_probe_20261031_three.drink_ext_16'
  - 'visual_probe_20261031_three.drink_ext_18'
  - 'visual_probe_20261031_three.drink_ext_23'
  - 'visual_probe_20261031_three.drink_07'
notes: '价格 48, 占 1×2 格(宽 1 × 高 2), 热量 80, 非罐头非肉类, 商贩池权重 1; Chill=true, IsDrink=true, AudioKind=1(玻璃). 名称与描述来自 zh.csv:225-226. 与真咖美式、天穹特选原叶红茶同为 48 元; 热量 80 比两款零热量茶高, 比 β-谷物奶茶低 80; 比酸梅汤贵 6 元(据 AdditionalDrinkCatalog.cs:381-402、ItemDef.cs:43-53).'
---
