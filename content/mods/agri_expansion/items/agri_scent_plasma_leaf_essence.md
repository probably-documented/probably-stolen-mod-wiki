---
item_id: 'agri_scent_plasma_leaf_essence'
mod: agri_expansion
title: ''
usage:
  - type: 'perfume'
    text: '调香机里的 C 位(精华)。与另一份精华同排是 CC 冲突,香气保留但整瓶带「腐烂Ⅰ」,估价减半、品质压到底;精华之间不要叠着用'
    source: '据 AgriPerfumeRules.cs:107-127,195-197,283-287;AgriPerfumeItems.cs:107'
  - type: 'perfume'
    text: '香气是辛辣 1、金属 3,金属 3 已是单味上限(整套 48 种原料最高就是 3)。与油膏融合时,这两味正好是融合表第 6 组(辛辣＋金属→青草)的两半,碰上带辛辣或金属的油膏会换成青草'
    source: '据 AgriPerfumeCatalog.cs:18,9-56;AgriPerfumeRules.cs:65-73'
  - type: 'scent-refine'
    text: '萃取机精加工每份花 10 mL 酸液,可整条抹掉辛辣或金属;抹掉辛辣只留金属 3,能更干净地对上只要金属的款,但至少要留一种香气'
    source: '据 AgriPerfumeProcessor.cs:260,304-315;AgriPerfumeRules.cs:242-265'
  - type: 'perfume'
    text: '验收单里要辛辣与金属的有冷铬(辛辣3/金属5)、铁痕(木质2/辛辣3/金属3)、彩霞·锻火与彩霞·析晶、彩霞·百闻;本件的金属够浓,辛辣只有 1,辛辣那一味得另外补'
    source: '据 AgriPerfumeRules.cs:42,53,59,60,62'
sources:
  - source: '萃取机萃取'
    detail: '电浆草叶投进萃取机,普通株记 10 点进度,小/大/巨大记 5/20/30,凑满 100 出一份,不耗电;普通工艺不耗酸液（据 AgriPerfumeMachines.cs:226;AgriPerfumeProcessor.cs:260,299;AgriPerfumeRules.cs:102-105）'
related:
  - 'plasma_leaf'
  - 'plasma_leaf_s'
  - 'plasma_leaf_l'
  - 'plasma_leaf_xl'
  - 'agri_scent_plasma_leaf_powder'
  - 'agri_scent_extractor'
notes: '价格 30,占 2×2 格,品类材料(据 AgriPerfumeItems.cs:74-77)。金属的计价权重是八味里最高的 26,即使配不出功能款,按自调香水算也能卖出不低的价格(据 AgriPerfumeRules.cs:12,276-281)。电浆草叶还能给电池充能,别全压成香料(据数据)。'
---
