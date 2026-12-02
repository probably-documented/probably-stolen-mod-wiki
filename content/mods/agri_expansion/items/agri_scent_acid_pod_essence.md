---
item_id: 'agri_scent_acid_pod_essence'
mod: agri_expansion
title: ''
usage:
  - type: 'perfume'
    text: '调香机里的 C 形态(精华)。与另一份精华同排是 CC 冲突,香气照旧保留但整瓶带腐烂Ⅰ,估价减半、品质只能算基础档;与粉末同排是 AC 衬托,最弱减 1、最强加 1;与油膏同排是 BC 融合。位置只影响先后顺序与第二步用哪两份的形态。'
    source: '据 AgriPerfumeRules.cs:107-127,195-197,283-287;AgriPerfumeItems.cs:107;AgriPerfumeManualText.cs:48'
  - type: 'perfume'
    text: '香气是青草 1、果实 3、辛辣 1。和油膏同排时按表自上而下能对上三种:对方带花朵先走第 1 组(花朵＋青草→果实),带烟熏走第 3 组(青草＋烟熏→木质),带木质走第 4 组(果实＋木质→花朵),只带金属则走第 6 组(辛辣＋金属→青草);一轮只融一组。'
    source: '据 AgriPerfumeCatalog.cs:31;AgriPerfumeRules.cs:65-73,179-193'
  - type: 'scent-refine'
    text: '在萃取机开精加工,每份花 10 mL 酸液,抹掉青草、果实或辛辣中的一种;抹掉辛辣后只剩青草 1 与果实 3,抹掉青草后只剩果实 3 与辛辣 1,至少要留一种香气。'
    source: '据 AgriPerfumeProcessor.cs:260,285,302-315;AgriPerfumeRules.cs:242-265'
sources:
  - source: '萃取机萃取'
    detail: '酸囊果投进萃取机,小/普通/大株分别记 5/10/20 点进度,凑满 100 点出一份,不耗电;普通工艺不碰液体,精加工才每份扣 10 mL 酸液,余量留在机器上。（据 AgriPerfumeMachines.cs:224,228;AgriPerfumeProcessor.cs:260,302-315,328-343;AgriPerfumeRules.cs:102-105）'
  - source: '酸囊果来源'
    detail: '由酸囊果种子在水培装置种出,单轮基础产量 4,每轮耗水 100、养分 250(范围 50)、矿物质 60;非多年生,收获固定返 1 颗种子,另有 10% 概率多返 1 颗;只有小/普通/大三档。（据 AgriNextCatalog.cs:119-138,355-364;AgriSeedPropagationRules.cs:16）'
    probability: '10%'
related:
  - 'acid_pod'
  - 'acid_pod_s'
  - 'acid_pod_l'
  - 'acid_pod_seed'
  - 'agri_scent_acid_pod_powder'
  - 'agri_scent_extractor'
notes: '价格 30,占 2×2 格,品类材料(据 AgriPerfumeItems.cs:74-77)。酸囊果只有粉末与精华两态,没有油膏(据 AgriPerfumeCatalog.cs:30-31)。青草＋果实两味同时上桌的款不少,晨市、忘忧、彩霞·归巢、彩霞·望汐都要(据 AgriPerfumeRules.cs:44,49,57,58)。'
---
