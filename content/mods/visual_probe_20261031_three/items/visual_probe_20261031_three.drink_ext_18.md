---
item_id: 'visual_probe_20261031_three.drink_ext_18'
mod: 'visual_probe_20261031_three'
usage:
  - type: 'eat'
    text: '直接喝: 热量 0, 无酒精, 走 FoodItemHelper.InitFoodItem; 佛手柑香气只写在描述里, 没有气味或心情加成'
    source: '据 AdditionalDrinkCatalog.cs:367-372、ItemCatalog.cs:2068-2071'
  - type: 'use'
    text: '冷藏与音效: Chill=true, 冰箱判定被补丁接手后放行; AudioKind=1 是玻璃瓶音效, 与同批茶饮一致'
    source: '据 AdditionalDrinkCatalog.cs:373-378、ItemCatalog.cs:2083-2086、ChillablePatch.cs:5-11'
  - type: 'limit'
    text: '饮冰室名额: 无酒精软饮单趟最多 4 件; 它在候选池里与另外 26 款扩展饮并列, 抽中与否只看随机'
    source: '据 NpcStock.cs:24-29,57-59、NpcRuntime.cs:767-799'
  - type: 'sell'
    text: '商贩替换: 只有 1% 的扩展饮品分支才会抽到它; 权重 1, 没有酒精加成, 与同价茶饮机会相同'
    source: '据 NpcOrdinaryPool.cs:8-19、VendorSpawning.cs:453-479、ItemDef.cs:43-53'
sources:
  - source: '顾玉京(饮冰室)带货'
    detail: '饮品池的软饮之一, 单趟无酒精上限 4 件; 买入修正 -9, 赠出桂花糕后 -18, 整摊 8% 批发(据 NpcStock.cs:24-29,46-59、NpcRuntime.cs:607,769、NpcCakeState.cs:71-77)'
    probability: '每趟 2-4 件或 5-7 件, 单件出现率待补充'
  - source: '食物商贩换货'
    detail: '顾客带单件、未装袋的原版食品来报价, 且 1% 判定命中扩展饮品池时才参与; 替换数按件数配平, 不额外多给(据 VendorSpawning.cs:411-479、NpcOrdinaryPool.cs:10-19、BalancePolicy.cs:11-22)'
related:
  - 'visual_probe_20261031_three.drink_ext_17'
  - 'visual_probe_20261031_three.drink_ext_19'
  - 'visual_probe_20261031_three.drink_ext_27'
notes: '价格 58, 占 1×2 格(宽 1 × 高 2), 热量 0, 非罐头非肉类, 商贩池权重 1; Chill=true, IsDrink=true, AudioKind=1(玻璃). 名称与描述来自 zh.csv:223-224. 与白昼薄荷花草茶同为 58 元, 比茉莉银针便宜 70 元, 比蜜桃冰茶贵 10 元; 零热量与茉莉银针、洋甘菊茶同档(据 AdditionalDrinkCatalog.cs:359-380、ItemDef.cs:43-53).'
---
