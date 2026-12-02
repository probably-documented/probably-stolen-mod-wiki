---
item_id: 'visual_probe_20261031_three.nicola_sakura'
mod: 'visual_probe_20261031_three'
usage:
  - type: 'eat'
    text: '饮料本体: 热量 350, 1×2 的一罐, 品类 FOOD / BREVAGE / TREAT, 非罐头非肉类; 描述里的「甜爽易饮」在定义里体现为 350 卡与 0 酒精, 没有任何风味加成字段'
    source: '据 ItemCatalog.cs:894-901、ItemCatalog.cs:2070'
  - type: 'sell'
    text: '上柜零售: 标价取 d.Value = 19, 与另外三款小可可乐、气泡真水(18)、笨笨猴(20)构成 18-20 元的饮料带; 1×2 只占两格, 窄罐不占地方'
    source: '据 ItemCatalog.cs:896-899、ItemCatalog.cs:2058-2063'
  - type: 'use'
    text: 'Chill=true, 冰箱能吃下它; AudioKind=0 是纸盒音效一档, 这条线上九款饮料全用 0, 只有 drink_ 系列另配了玻璃与铝罐'
    source: '据 ItemCatalog.cs:903-907、ChillablePatch.cs:5-11、ItemCatalog.cs:2083-2098'
  - type: 'mod'
    text: '换货池成员: 权重 8, 与原味(退役)不同, 这件还留在池子里, 顾客带原版饮料来报价时有机会被换成樱花装'
    source: '据 VendorSpawning.cs:401-480、ItemCatalog.cs:888-908、NpcOrdinaryPool.cs:10-19'
sources:
  - source: '食物商贩换货'
    detail: '池子里 83 件现役普通定义、总权重 724, 它占 8 点; 换不换先看 BalancePolicy 的件数配平, 换的时候才按权重抽, 所以同价的三款小可可乐会互相抢名额(据 NpcOrdinaryPool.cs:10-19、BalancePolicy.cs:11-22,36-70、VendorSpawning.cs:466-470)'
    probability: '每件原版食物报价约 50% 触发换货(mod 与原版数量持平时), 换货时按 8/724 抽中这件'
  - source: 'F9 调试刷出'
    detail: '测试版在 F9 菜单的 Spawn 下按「Food / NiCola Sakura」刷一件到背包; 退役的小可可乐原味没有这个入口(据 ItemModule.cs:38-50、ItemModule.cs:78-120)'
related:
  - 'visual_probe_20261031_three.nicola_original'
  - 'visual_probe_20261031_three.nicola_blue'
  - 'visual_probe_20261031_three.true_juice_strawberry_pouch'
  - 'visual_probe_20261031_three.npc_card_yin'
notes: '价格 19, 占 1×2 格(宽 1 × 高 2), 热量 350, 非罐头非肉类; 商贩池权重 8; Chill=true, IsDrink=true, AudioKind=0. 名称与描述来自 zh.csv:83-84. 名册里樱花主题只此一件, 康陶甜品线的花香是荔枝与抹茶两味, 不是同一个系列(据 ItemCatalog.cs:888-908、ItemCatalog.cs:641-696).'
---
