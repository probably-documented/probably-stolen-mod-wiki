---
item_id: 'agri_scent_hemostatic_vine_essence'
mod: agri_expansion
title: ''
usage:
  - type: 'perfume'
    text: '说明书教学示例的第三份:两份空气藻粉末加这一份精华,两步反应后木质 1 退去、花朵 2 升到 3、青草仍为 2,达到温室花露(花朵3/青草2)的下限;这一步靠的是粉末配精华的 AC 衬托,最弱减 1、最强加 1'
    source: '据 AgriPerfumeManualText.cs:42;AgriPerfumeRules.cs:37,161-177'
  - type: 'perfume'
    text: '调香机里的 C 位(精华)。与另一份精华同排是 CC 冲突,香气保留但整瓶带「腐烂Ⅰ」,估价减半、只算基础档;要提浓度别用两份精华硬叠'
    source: '据 AgriPerfumeRules.cs:107-127,195-197,283-287;AgriPerfumeItems.cs:107'
  - type: 'perfume'
    text: '香气是花朵 2、青草 2。与油膏同排是 BC 融合:对方带青草先走第 1 组(花朵＋青草→果实),对方带辛辣则走第 2 组(花朵＋辛辣→蜜甜);融合表自上而下只取第一组符合的'
    source: '据 AgriPerfumeCatalog.cs:23;AgriPerfumeRules.cs:65-73;AgriPerfumeManualText.cs:52'
  - type: 'scent-refine'
    text: '萃取机精加工每份花 10 mL 酸液,抹掉花朵或青草;抹掉花朵只剩青草 2,能更干净地对上只要青草的款,但抹到空会被判无效,至少要留一种香气'
    source: '据 AgriPerfumeProcessor.cs:260,304-315;AgriPerfumeRules.cs:242-265'
sources:
  - source: '萃取机萃取'
    detail: '止血藤投进萃取机,普通株记 10 点进度,小/大/巨大记 5/20/30,凑满 100 出一份,不耗电;普通工艺按说明书示例走不耗酸液（据 AgriPerfumeMachines.cs:226;AgriPerfumeProcessor.cs:260,299;AgriPerfumeRules.cs:102-105）'
related:
  - 'hemostatic_vine'
  - 'hemostatic_vine_s'
  - 'hemostatic_vine_l'
  - 'hemostatic_vine_xl'
  - 'agri_scent_hemostatic_vine_powder'
  - 'agri_scent_hemostatic_vine_paste'
  - 'agri_scent_air_algae_powder'
  - 'agri_scent_blender'
notes: '价格 30,占 2×2 格,品类材料(据 AgriPerfumeItems.cs:74-77)。开花朵与青草两味的验收款有温室花露、忘忧、彩霞·青穗,本件是这三味的共同底子(据 AgriPerfumeRules.cs:37,49,56)。'
---
