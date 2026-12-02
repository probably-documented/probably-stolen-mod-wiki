---
item_id: 'agri_scent_wagua_essence'
mod: agri_expansion
title: ''
usage:
  - type: 'perfume'
    text: '调香机里的 C 位(精华)。与另一份精华同排是 CC 冲突,香气保留但整瓶带「腐烂Ⅰ」,估价减半、品质压到基础档;要提浓度别拿两份精华硬叠'
    source: '据 AgriPerfumeRules.cs:107-127,195-197,283-287;AgriPerfumeItems.cs:107'
  - type: 'perfume'
    text: '香气是果实 3、蜜甜 1,果实 3 已是单味上限。与油膏同排是 BC 融合:对方带木质时先走第 4 组(果实＋木质→花朵),对方只带辛辣、金属时果实这两味都搭不上,保留合并结果'
    source: '据 AgriPerfumeCatalog.cs:25,7-57;AgriPerfumeRules.cs:65-73'
  - type: 'scent-refine'
    text: '萃取机精加工每份花 10 mL 酸液,抹掉果实或蜜甜;抹掉蜜甜只留果实 3,适合只认果实的验收款,但至少要留一种香气'
    source: '据 AgriPerfumeProcessor.cs:260,304-315;AgriPerfumeRules.cs:242-265'
  - type: 'perfume'
    text: '甜果的验收下限是果实3/蜜甜2,本件果实正好 3、蜜甜只有 1,差的这一级蜜甜要靠别的原料补;晨市(青草3/果实2/蜜甜3)与醉乡(蜜甜5/木质3/烟熏3)也各差一味'
    source: '据 AgriPerfumeRules.cs:38,44,50'
sources:
  - source: '萃取机萃取'
    detail: '倭瓜投进萃取机,普通株记 10 点进度,小/大/巨大记 5/20/30,凑满 100 出一份,不耗电;普通工艺不耗酸液（据 AgriPerfumeMachines.cs:226;AgriPerfumeProcessor.cs:260,299;AgriPerfumeRules.cs:102-105）'
related:
  - 'wagua'
  - 'wagua_s'
  - 'wagua_l'
  - 'wagua_xl'
  - 'agri_scent_wagua_paste'
  - 'agri_scent_extractor'
notes: '价格 30,占 2×2 格,品类材料(据 AgriPerfumeItems.cs:74-77)。倭瓜是饲料作物,同一颗瓜还能喂牲畜换成长速度,压香料前先想清楚哪边更急(据数据)。'
---
