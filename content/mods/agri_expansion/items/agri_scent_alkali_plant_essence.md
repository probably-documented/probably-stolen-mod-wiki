---
item_id: 'agri_scent_alkali_plant_essence'
mod: agri_expansion
title: ''
usage:
  - type: 'perfume'
    text: '调香机里的 C 形态(精华)。与另一份精华同排是 CC 冲突,香气照旧保留但整瓶带腐烂Ⅰ,估价减半、品质只能算基础档;与粉末同排是 AC 衬托,最弱减 1、最强加 1;与油膏同排是 BC 融合。位置只影响先后顺序与第二步用哪两份的形态。'
    source: '据 AgriPerfumeRules.cs:107-127,195-197,283-287;AgriPerfumeItems.cs:107;AgriPerfumeManualText.cs:48'
  - type: 'perfume'
    text: '香气是青草 3、辛辣 2。和油膏同排时按表自上而下:对方带花朵先走第 1 组(花朵＋青草→果实),带烟熏走第 3 组(青草＋烟熏→木质),带金属走第 6 组(辛辣＋金属→青草);一轮只融一组,越靠前的组越优先。'
    source: '据 AgriPerfumeCatalog.cs:33;AgriPerfumeRules.cs:65-73,179-193'
  - type: 'scent-refine'
    text: '在萃取机开精加工,每份花 10 mL 酸液,抹掉青草或辛辣中的一种;抹掉辛辣后只剩青草 3,抹掉青草后只剩辛辣 2,至少要留一种香气。'
    source: '据 AgriPerfumeProcessor.cs:260,285,302-315;AgriPerfumeRules.cs:242-265'
sources:
  - source: '萃取机萃取'
    detail: '碱蓬投进萃取机,小/普通/大株分别记 5/10/20 点进度,凑满 100 点出一份,不耗电;普通工艺不碰液体,精加工才每份扣 10 mL 酸液,余量留在机器上。（据 AgriPerfumeMachines.cs:224,228;AgriPerfumeProcessor.cs:260,302-315,328-343;AgriPerfumeRules.cs:102-105）'
  - source: '碱蓬来源'
    detail: '由碱蓬种子在水培装置种出,单轮基础产量 3,每轮耗水 70、养分 140(范围 100)、矿物质 40;非多年生,收获固定返 1 颗种子,另有 13% 概率多返 1 颗;栽培还会带来 0.35 的污染系数。（据 AgriNextCatalog.cs:139-158,331-334,355-364;AgriSeedPropagationRules.cs:17）'
    probability: '13%'
related:
  - 'alkali_plant'
  - 'alkali_plant_s'
  - 'alkali_plant_l'
  - 'alkali_plant_seed'
  - 'agri_scent_alkali_plant_powder'
  - 'agri_scent_extractor'
notes: '价格 30,占 2×2 格,品类材料(据 AgriPerfumeItems.cs:74-77)。碱蓬只有粉末与精华两态,没有油膏(据 AgriPerfumeCatalog.cs:32-33)。青草 3 是荒行、彩霞·望汐、彩霞·青穗的门槛,辛辣 2 对冷铬、铁痕、密约、彩霞·锻火这类要辛辣的款有用(据 AgriPerfumeRules.cs:51,58,56,42,53,45,59)。'
---
