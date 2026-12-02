---
item_id: 'agri_scent_air_algae_essence'
mod: agri_expansion
title: ''
usage:
  - type: 'perfume'
    text: '调香机里的 C 位(精华)。与另一份精华同排是 CC 冲突,香气保留但整瓶带「腐烂Ⅰ」,只算基础档、估价减半;与粉末同排是 AC 衬托,最弱减 1、最强加 1'
    source: '据 AgriPerfumeRules.cs:107-127,195-197,283-287;AgriPerfumeItems.cs:107'
  - type: 'perfume'
    text: '香气是花朵 1、青草 3。与油膏同排是 BC 融合:对方若带青草,先触发第 1 组(花朵＋青草→果实);若只带木质,则要看第 4 组(果实＋木质→花朵)有没有果实可用,融合表自上而下只取第一组'
    source: '据 AgriPerfumeCatalog.cs:20;AgriPerfumeRules.cs:65-73'
  - type: 'scent-refine'
    text: '萃取机精加工每份花 10 mL 酸液,抹掉花朵或青草中的一味;抹掉花朵就只剩青草 3,对上只认青草的款更干净,但至少要留一种香气'
    source: '据 AgriPerfumeProcessor.cs:260,304-315;AgriPerfumeRules.cs:242-265'
  - type: 'perfume'
    text: '验收单里要花朵与青草的有温室花露(花朵3/青草2)、忘忧(花朵3/青草3/果实2)、彩霞·青穗(花朵4/青草3/蜜甜2/木质2);本件花朵只有 1,花朵那一味得靠别的原料或融合补'
    source: '据 AgriPerfumeRules.cs:37,49,56'
sources:
  - source: '萃取机萃取'
    detail: '空气藻投进萃取机,普通株记 10 点进度,小/大/巨大记 5/20/30,凑满 100 出一份,不耗电;普通工艺不耗酸液,精加工才每份扣 10 mL（据 AgriPerfumeMachines.cs:226;AgriPerfumeProcessor.cs:260,299;AgriPerfumeRules.cs:102-105）'
related:
  - 'air_algae'
  - 'air_algae_s'
  - 'air_algae_l'
  - 'air_algae_xl'
  - 'agri_scent_air_algae_powder'
  - 'agri_scent_extractor'
notes: '价格 30,占 2×2 格,品类材料(据 AgriPerfumeItems.cs:74-77)。说明书的教学示例用的是止血藤精华(花朵2/青草2),不是这一份;两者香气接近但不等价,照着示例做别随手替换(据 AgriPerfumeManualText.cs:42)。'
---
