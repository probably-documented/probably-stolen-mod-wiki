---
item_id: 'agri_scent_magnet_flower_essence'
mod: agri_expansion
title: ''
usage:
  - type: 'perfume'
    text: '调香机里的 C 形态(精华)。与另一份精华同排是 CC 冲突,香气照旧保留但整瓶带腐烂Ⅰ,估价减半、品质只能算基础档;与粉末同排是 AC 衬托,最弱减 1、最强加 1;与油膏同排是 BC 融合。三格按形态定反应,位置只影响先后顺序与第二步用哪两份的形态。'
    source: '据 AgriPerfumeRules.cs:107-127,195-197,283-287;AgriPerfumeItems.cs:107;AgriPerfumeManualText.cs:48'
  - type: 'perfume'
    text: '香气是花朵 3、果实 1、金属 2。和油膏同排时按表自上而下:对方带青草走第 1 组(花朵＋青草→果实)、带辛辣走第 2 组(花朵＋辛辣→蜜甜)、带木质走第 4 组(果实＋木质→花朵);和粉末同排的衬托则会把果实 1 抹掉、把花朵 3 抬到 4。'
    source: '据 AgriPerfumeCatalog.cs:29;AgriPerfumeRules.cs:65-73,161-177'
  - type: 'scent-refine'
    text: '在萃取机开精加工,每份花 10 mL 酸液,把花朵、果实或金属整条抹掉,至少要留一种香气;抹到空会判无效,酸液不足同样停机并保留原料。'
    source: '据 AgriPerfumeProcessor.cs:260,285,302-315;AgriPerfumeRules.cs:242-265'
sources:
  - source: '萃取机萃取'
    detail: '磁流花投进萃取机,小/普通/大株分别记 5/10/20 点进度,凑满 100 点出一份,不耗电;普通工艺不碰液体,精加工才每份扣 10 mL 酸液,余量留在机器上。（据 AgriPerfumeMachines.cs:224,228;AgriPerfumeProcessor.cs:260,302-315,328-343;AgriPerfumeRules.cs:102-105）'
  - source: '磁流花来源'
    detail: '由磁流花种子在水培装置种出,单轮基础产量 4,每轮耗水 75、养分 160(范围 75)、矿物质 45;非多年生,收获固定返 1 颗种子,另有 9% 概率多返 1 颗;满溢的磁流花不能做香料。（据 AgriNextCatalog.cs:99-118,355-364;AgriSeedPropagationRules.cs:15;AgriPerfumeItems.cs:263-267）'
    probability: '9%'
related:
  - 'magnet_flower'
  - 'magnet_flower_s'
  - 'magnet_flower_l'
  - 'magnet_flower_seed'
  - 'agri_scent_magnet_flower_powder'
  - 'agri_scent_magnet_flower_paste'
  - 'agri_scent_extractor'
notes: '价格 30,占 2×2 格,品类材料(据 AgriPerfumeItems.cs:74-77)。磁流花三态齐全,精华是唯一会互相冲突的形态,两份同排就带腐烂;抹香是它独有的改谱手段,抹掉金属后只剩花朵与果实,更适合浮金这类花＋果的款(据 AgriPerfumeRules.cs:52,242-265)。'
---
