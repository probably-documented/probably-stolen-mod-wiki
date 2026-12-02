---
item_id: 'visual_probe_20261031_three.nicola_blue'
mod: 'visual_probe_20261031_three'
usage:
  - type: 'eat'
    text: '饮料本体: 热量 350, 1×2 的一罐; 品类 FOOD / BREVAGE / TREAT, 非罐头非肉类, 吃法与别的碳酸饮料一样, 区别只在 psfood.nicola_blue 的贴图与文案'
    source: '据 ItemCatalog.cs:852-859、ItemCatalog.cs:2055-2070'
  - type: 'sell'
    text: '上柜零售: 标价取 d.Value = 19, 与另外三款小可可乐、西柚灵乐玉米柠檬同价; 1×2 占格, 一排柜台能摆下好几罐'
    source: '据 ItemCatalog.cs:854-857、ItemCatalog.cs:2058-2063'
  - type: 'use'
    text: 'Chill=true, 能放进机器冰箱; AudioKind=0 走纸盒音效, 描述里「醒目的罐身」在音效上听不出来'
    source: '据 ItemCatalog.cs:861-865、ChillablePatch.cs:5-11、ItemCatalog.cs:2083-2098'
  - type: 'mod'
    text: '换货池成员: 未退役且权重 8, 顾客带原版单件 FOOD/BREVAGE 来报价时可能被整件换掉, 换上来的就是它这种小罐; 描述里的「醒目的罐身」是文案, 定义里没有对应字段'
    source: '据 VendorSpawning.cs:401-480、NpcOrdinaryPool.cs:10-19、ItemDef.cs:43-53'
sources:
  - source: '食物商贩换货'
    detail: '池子是全部未退役、SpawnWeight > 0 的定义再排掉 27 条 drink_ext_, 现役普通项 83 件、权重合计 724; 这件 8 点约占 1.1%, 与外星虫味、合成奶咖、全息小吃同档(据 NpcOrdinaryPool.cs:10-19、BalancePolicy.cs:36-70、ItemCatalog.cs:846-866)'
    probability: '每件原版食物报价约 50% 触发换货(mod 与原版数量持平时), 换货时按 8/724 抽中这件'
  - source: 'F9 调试刷出'
    detail: '测试版在 F9 菜单的 Spawn 下按「Food / NiCola Blue」刷一件到背包; 只有未退役定义注册这个入口, 背包放不下时余量会被销毁(据 ItemModule.cs:38-50、ItemModule.cs:78-120)'
related:
  - 'visual_probe_20261031_three.nicola_fire'
  - 'visual_probe_20261031_three.nicola_sakura'
  - 'visual_probe_20261031_three.nicola_original'
  - 'visual_probe_20261031_three.spunky_monkey'
notes: '价格 19, 占 1×2 格(宽 1 × 高 2), 热量 350, 非罐头非肉类; 商贩池权重 8; Chill=true, IsDrink=true, AudioKind=0. 名称与描述来自 zh.csv:79-80. 四款小可可乐参数完全相同, 蓝色装是其中未退役的三罐之一; 19 元比笨笨猴便宜 1 元、比气泡真水贵 1 元(据 ItemCatalog.cs:846-866、ItemDef.cs:43-53).'
---
