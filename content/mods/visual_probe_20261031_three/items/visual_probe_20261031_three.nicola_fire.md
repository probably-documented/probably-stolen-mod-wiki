---
item_id: 'visual_probe_20261031_three.nicola_fire'
mod: 'visual_probe_20261031_three'
usage:
  - type: 'eat'
    text: '饮料本体: 热量 350, 1×2 的一罐; 品类 FOOD / BREVAGE / TREAT, 非罐头非肉类, 与蓝 / 樱花两款同参数, 变化只在 psfood.nicola_fire 的贴图与描述'
    source: '据 ItemCatalog.cs:871-879、ItemCatalog.cs:2051-2071'
  - type: 'sell'
    text: '上柜零售: 标价取 d.Value = 19; 同为 350 卡的外星虫味可乐要 20 元, 火焰装便宜 1 元, 是这一排里更划算的一罐'
    source: '据 ItemCatalog.cs:875、ItemCatalog.cs:2058-2063、ItemCatalog.cs:811-813'
  - type: 'use'
    text: 'Chill=true, 由补丁把定义里的可冷藏标记写回 IsChillable, 所以能进冰箱; 音效 AudioKind=0 按纸盒, 不是铝罐'
    source: '据 ItemCatalog.cs:882-886、ChillablePatch.cs:5-11、ItemCatalog.cs:2083-2098'
  - type: 'mod'
    text: '换货池成员: 权重 8, 顾客带原版单件食物报价时按件数配平决定换不换, 换上了就变成这罐; 与它同池的还有蓝装、樱花装与西柚灵乐'
    source: '据 VendorSpawning.cs:401-480、BalancePolicy.cs:11-22、NpcOrdinaryPool.cs:10-19'
sources:
  - source: '食物商贩换货'
    detail: '换货只对原版、单件、无父容器的 FOOD/BREVAGE 下手, mod 自己的物品不参与; 候选是 83 件现役普通定义, 这件权重 8 约占总权重 724 的 1.1%(据 VendorSpawning.cs:410-425、ItemCatalog.cs:867-887、NpcOrdinaryPool.cs:10-19)'
    probability: '每件原版食物报价约 50% 触发换货(mod 与原版数量持平时), 换货时按 8/724 抽中这件'
  - source: 'F9 调试刷出'
    detail: '测试版在 F9 菜单的 Spawn 下按「Food / NiCola Fire」刷一件; 退役定义没有这个入口, 这件仍在售所以有(据 ItemModule.cs:38-50、ItemModule.cs:78-120)'
related:
  - 'visual_probe_20261031_three.nicola_blue'
  - 'visual_probe_20261031_three.nicola_sakura'
  - 'visual_probe_20261031_three.nicola_original'
  - 'visual_probe_20261031_three.cirrus_cola_alien_bug'
notes: '价格 19, 占 1×2 格(宽 1 × 高 2), 热量 350, 非罐头非肉类; 商贩池权重 8; Chill=true, IsDrink=true, AudioKind=0. 名称与描述来自 zh.csv:81-82. 描述里「货架上最先抢走目光」没有对应字段, 与另外两款小可可乐在数据上完全一致(据 ItemCatalog.cs:867-887、ItemDef.cs:43-53).'
---
