---
item_id: 'agri_scent_wine_gourd_essence'
mod: agri_expansion
title: ''
usage:
  - type: 'perfume'
    text: '调香机里的 C 形态(精华)。与另一份精华同排是 CC 冲突,香气照旧保留但整瓶带腐烂Ⅰ,估价减半、品质只能算基础档;与粉末同排是 AC 衬托,最弱减 1、最强加 1;与油膏同排是 BC 融合。位置只影响先后顺序与第二步用哪两份的形态。'
    source: '据 AgriPerfumeRules.cs:107-127,195-197,283-287;AgriPerfumeItems.cs:107;AgriPerfumeManualText.cs:48'
  - type: 'perfume'
    text: '香气是果实 3、蜜甜 2,正好等于甜果香水的验收线(果实3/蜜甜2);浮金(花朵3/果实3/蜜甜4)也同时要这两味。'
    source: '据 AgriPerfumeCatalog.cs:39;AgriPerfumeRules.cs:38,52,35-63'
  - type: 'perfume'
    text: '和油膏同排按表自上而下:对方带花朵与青草先走第 1 组,否则带木质走第 4 组(果实＋木质→花朵);果实＋木质排在蜜甜＋木质之前,所以同时带木质的油膏会先换成花朵。'
    source: '据 AgriPerfumeRules.cs:65-73,179-193'
  - type: 'scent-refine'
    text: '在萃取机开精加工,每份花 10 mL 酸液,抹掉果实或蜜甜中的一种;抹掉果实后只剩蜜甜 2,就跳出甜果的验收线;至少要留一种香气。'
    source: '据 AgriPerfumeProcessor.cs:260,285,302-315;AgriPerfumeRules.cs:242-265'
sources:
  - source: '萃取机萃取'
    detail: '酒葫芦投进萃取机,普通/大株分别记 10/20 点进度,凑满 100 点出一份,不耗电;普通工艺不碰液体,精加工才每份扣 10 mL 酸液,余量留在机器上。（据 AgriPerfumeMachines.cs:224,228;AgriPerfumeProcessor.cs:260,302-315,328-343;AgriPerfumeRules.cs:102-105）'
  - source: '酒葫芦来源'
    detail: '由酒葫芦种子在水培装置种出,单轮基础产量 3,每轮耗水 95、养分 200(范围 60)、矿物质 45;多年生,收后继续结果,不按次返种;只有普通与大两档。（据 AgriNextCatalog.cs:204-224,339-342,355-364;AgriSeedPropagationRules.cs:20）'
related:
  - 'wine_gourd'
  - 'wine_gourd_l'
  - 'wine_gourd_seed'
  - 'agri_scent_wine_gourd_paste'
  - 'agri_scent_extractor'
notes: '价格 30,占 2×2 格,品类材料(据 AgriPerfumeItems.cs:74-77)。酒葫芦只有油膏与精华两态,没有粉末(据 AgriPerfumeCatalog.cs:38-39)。果实 3 加蜜甜 2 与甜果的验收线一模一样,但它只是三格中的一份,另外两格不能添出第四种味道,否则只能算基础档(据 AgriPerfumeRules.cs:229-240)。'
---
