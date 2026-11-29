---
item_id: 'visual_probe_20261031_three.17_kangtao_lychee'
mod: 'visual_probe_20261031_three'
usage:
  - type: 'eat'
    text: '食物本体: 热量 450, 荔枝风味融入合成奶冻的独立杯装甜品, 占 2×2; 品类只有 FOOD / TREAT, 非罐头非肉类, 开盖即食'
    source: '据 ItemCatalog.cs:663-669、ItemCatalog.cs:2070'
  - type: 'use'
    text: 'Chill=true: 冰箱原版判定为 false 时由 ChillablePatch 的 Postfix 返回 true, 这杯奶冻能冷藏; 杯装 2×2 与其他冷藏甜品一样不因冷藏改变价格'
    source: '据 ItemCatalog.cs:670、ChillablePatch.cs:5-11'
  - type: 'sell'
    text: '上柜零售: 标价取 d.Value = 65, 占 2×2 格; 与同门抹茶布丁同为康陶的高价甜品, 音效按软包装走 InitCartonBox'
    source: '据 ItemCatalog.cs:663、ItemCatalog.cs:2058-2063、ItemCatalog.cs:2082、ItemCatalog.cs:2095-2098'
sources:
  - source: '康陶食品带货'
    detail: '这件在康陶食品的成品名单里, 每趟按权重不重复抽 4-6 件(默认货量), 1-2 件原料另算; 权重 1. 首次到访不早于第 2 天, 之后默认每 7 天一次, 频率与货量都能在 mod 选项里改(据 NpcStock.cs:11-16,82-105、NpcRuntime.cs:364-388、NpcState.cs:90-101、NpcOptions.cs:24-25,28-30)'
    probability: '默认档下在康陶每趟 4-6 件里占 1 席'
  - source: '食物商贩换货'
    detail: '食物商贩的进货入口被挂上补丁后, 顾客带的单件原版 FOOD/BREVAGE 有机会换成 mod 物品; 换不换按件数配平, 换哪件按 Weight 抽, 这件 Weight 8(据 VendorSpawning.cs:76-99,401-475、BalancePolicy.cs:11-21、NpcOrdinaryPool.cs:10-22、ItemDef.cs:43-53)'
    probability: '每件原版食物报价约 50%(件数持平时)'
related:
  - 'visual_probe_20261031_three.18_kangtao_matcha'
  - 'visual_probe_20261031_three.15_kangtao_synth_sausage'
  - 'visual_probe_20261031_three.04_kangtao_curry'
  - 'visual_probe_20261031_three.npc_card_cheng'
notes: '价格 65, 占 2×2 格(宽 2 × 高 2), 热量 450, 非罐头非肉类, 商贩池权重 8; Chill=true. 康陶两款杯装甜品里它比抹茶便宜 5 元, 占格与热量相同; 与「有」机食品 55 / 68 的两袋甜品糊相比, 它用更小的 2×2 换更高的单价(据 ItemCatalog.cs:655-675、ItemCatalog.cs:676-696、ItemDef.cs:43-53).'
---
