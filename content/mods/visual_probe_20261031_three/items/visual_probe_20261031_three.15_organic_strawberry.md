---
item_id: 'visual_probe_20261031_three.15_organic_strawberry'
mod: 'visual_probe_20261031_three'
usage:
  - type: 'eat'
    text: '食物本体: 热量 450, 草莓、奶酪与饼底风味融合的甜品糊, 软包占 2×3; 品类只有 FOOD / TREAT, 非罐头非肉类, 挤着吃, 不用切片'
    source: '据 ItemCatalog.cs:621-627、ItemCatalog.cs:2070'
  - type: 'use'
    text: 'Chill=true: 机器冰箱原版判 false 时补丁接手返回 true, 所以这袋甜品糊能冷藏; 同门香草焦糖那袋与康陶两款奶冻也都是这个标记'
    source: '据 ItemCatalog.cs:628、ChillablePatch.cs:5-11'
  - type: 'sell'
    text: '上柜零售: 标价取 d.Value = 55, 比全食品那两杯 25 元的甜品贵一倍多; 占 2×3 格, Canned=false, 音效按软包装走 InitCartonBox'
    source: '据 ItemCatalog.cs:621、ItemCatalog.cs:2058-2063、ItemCatalog.cs:2082、ItemCatalog.cs:2095-2098'
sources:
  - source: '康陶食品带货'
    detail: '康陶食品的成品名单里有它, 每趟按权重不重复抽 4-6 件(默认货量), 另加 1-2 件原料; 它在名单里权重 1. 首次到访不早于第 2 天, 之后默认每 7 天一次, 也可在 mod 选项里把频率调成 10 天或 4 天(据 NpcStock.cs:11-16,82-105、NpcRuntime.cs:364-388、NpcState.cs:90-101、NpcOptions.cs:24,28-30,60)'
    probability: '默认档下在康陶每趟 4-6 件里占 1 席'
  - source: '食物商贩换货'
    detail: '顾客上门报价时, 补丁会把单件原版 FOOD/BREVAGE 按件数配平替换成 mod 物品, 抽哪件看 Weight; 这件 Weight 8, 与香草焦糖、康陶荔枝、康陶抹茶同档(据 VendorSpawning.cs:76-99,401-475、BalancePolicy.cs:11-21、NpcOrdinaryPool.cs:10-22、ItemDef.cs:43-53)'
    probability: '每件原版食物报价约 50%(件数持平时)'
related:
  - 'visual_probe_20261031_three.16_organic_caramel'
  - 'visual_probe_20261031_three.10_orgiatic_omniflave'
  - 'visual_probe_20261031_three.13_allfoods_strawberry'
  - 'visual_probe_20261031_three.06_holobites_peach'
notes: '价格 55, 占 2×3 格(宽 2 × 高 3), 热量 450, 非罐头非肉类, 商贩池权重 8; Chill=true. 「有」机食品甜品糊一线: 草莓芝士蛋糕 55、香草焦糖 68, 都比全食品那两杯 25 元的贵一倍以上, 热量却同为 450; 名字里带「有」机, 但定义里没有额外的品质标签(据 ItemCatalog.cs:613-633、ItemCatalog.cs:634-654、ItemDef.cs:43-53).'
---
