---
item_id: 'visual_probe_20261031_three.drink_ext_20'
mod: 'visual_probe_20261031_three'
usage:
  - type: 'eat'
    text: '直接喝: 热量 0, 无酒精, 走 FoodItemHelper.InitFoodItem; 「不含咖啡因」「舒缓」都没有对应字段, 睡前喝也不会改变任何状态'
    source: '据 AdditionalDrinkCatalog.cs:413-418、ItemCatalog.cs:2068-2071'
  - type: 'use'
    text: '冷藏与音效: Chill=true, 与所有饮品一样靠补丁进冰箱; AudioKind=1 是玻璃瓶音效'
    source: '据 AdditionalDrinkCatalog.cs:417-422、ItemCatalog.cs:2083-2086、ChillablePatch.cs:5-11'
  - type: 'limit'
    text: '饮冰室名额: 无酒精软饮单趟最多 4 件; 它是池子里 78 元的中高价茶, 与 58 元的伯爵红茶占同样的名额'
    source: '据 NpcStock.cs:24-29,57-59、NpcRuntime.cs:767-799'
  - type: 'sell'
    text: '商贩替换: 只在 1% 扩展饮品分支出现, 权重 1; 想稳定拿到只能等顾玉京上门'
    source: '据 NpcOrdinaryPool.cs:8-19、VendorSpawning.cs:411-479、ItemDef.cs:43-53'
sources:
  - source: '顾玉京(饮冰室)带货'
    detail: '饮品池的软饮之一, 单趟无酒精上限 4 件; 买入修正 -9, 赠出桂花糕后 -18, 整摊 8% 批发(据 NpcStock.cs:24-29,46-59、NpcRuntime.cs:607,769、NpcCakeState.cs:71-77)'
    probability: '每趟 2-4 件或 5-7 件, 单件出现率待补充'
  - source: '食物商贩换货'
    detail: '非专门顾客的 1% 判定落到扩展饮品池后才参与抽取; 只换单件、未装袋的原版食品, 换不换还要看件数配平(据 VendorSpawning.cs:411-479、NpcOrdinaryPool.cs:10-19、BalancePolicy.cs:11-22)'
related:
  - 'visual_probe_20261031_three.drink_ext_17'
  - 'visual_probe_20261031_three.drink_ext_18'
  - 'visual_probe_20261031_three.drink_ext_27'
  - 'visual_probe_20261031_three.npc_card_yin'
notes: '价格 78, 占 1×2 格(宽 1 × 高 2), 热量 0, 非罐头非肉类, 商贩池权重 1; Chill=true, IsDrink=true, AudioKind=1(玻璃). 名称与描述来自 zh.csv:227-228. 78 元在扩展软饮里排第三, 只低于茉莉银针 128 与 β-薰衣草真牛奶茶 88; 比同为零热量的伯爵红茶贵 20 元, 也高于 58 元的白昼薄荷花草茶(据 AdditionalDrinkCatalog.cs:403-424、ItemDef.cs:43-53).'
---
