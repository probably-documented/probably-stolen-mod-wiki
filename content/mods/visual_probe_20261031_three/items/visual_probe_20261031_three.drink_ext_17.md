---
item_id: 'visual_probe_20261031_three.drink_ext_17'
mod: 'visual_probe_20261031_three'
usage:
  - type: 'eat'
    text: '直接喝: 热量字段是 0, 走 InitFoodItem 后等于零热量, 128 元买不到任何卡路里; 无酒精, 非罐头非肉类'
    source: '据 AdditionalDrinkCatalog.cs:345-350、ItemCatalog.cs:2068-2071'
  - type: 'use'
    text: '冷藏与音效: Chill=true 能进冰箱; AudioKind=1 走玻璃瓶音效. 「冷萃」只是描述, 没有对应的制作步骤或配方'
    source: '据 AdditionalDrinkCatalog.cs:351-356、ItemCatalog.cs:2083-2086、ChillablePatch.cs:5-11'
  - type: 'limit'
    text: '饮冰室名额: 无酒精软饮单趟最多 4 件; 它 128 元的价位意味着同样占一个名额, 却比多数茶饮贵得多'
    source: '据 NpcStock.cs:24-29,57-59、NpcRuntime.cs:767-799'
  - type: 'sell'
    text: '商贩替换: 只在 1% 扩展饮品分支参与, 权重 1; 商贩不会主动进货, 只能从替换里出现'
    source: '据 NpcOrdinaryPool.cs:8-19、VendorSpawning.cs:411-479、ItemDef.cs:43-53'
sources:
  - source: '顾玉京(饮冰室)带货'
    detail: '饮品池里的软饮, 单趟无酒精上限 4 件; 买入修正 -9, 赠出桂花糕后 -18, 整摊 8% 批发(据 NpcStock.cs:24-29,46-59、NpcRuntime.cs:607,769、NpcCakeState.cs:71-77)'
    probability: '每趟 2-4 件或 5-7 件, 单件出现率待补充'
  - source: '食物商贩换货'
    detail: '非专门顾客 1% 判定落到扩展饮品池时, 与其余软饮按权重 1 竞争; 只换单件原版食品报价(据 VendorSpawning.cs:411-479、NpcOrdinaryPool.cs:10-19)'
related:
  - 'visual_probe_20261031_three.drink_ext_18'
  - 'visual_probe_20261031_three.drink_ext_20'
  - 'visual_probe_20261031_three.drink_ext_21'
  - 'visual_probe_20261031_three.npc_card_yin'
notes: '价格 128, 占 1×2 格(宽 1 × 高 2), 热量 0, 非罐头非肉类, 商贩池权重 1; Chill=true, IsDrink=true, AudioKind=1(玻璃). 名称与描述来自 zh.csv:221-222. 128 元是本批软饮最高价, 也是 27 款扩展软饮里的最高价, 比第二贵的 β-薰衣草真牛奶茶(88)还高 40 元; 与伯爵红茶、洋甘菊茶同为零热量(据 AdditionalDrinkCatalog.cs:337-358、ItemDef.cs:43-53).'
---
