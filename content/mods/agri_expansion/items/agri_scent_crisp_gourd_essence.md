---
item_id: 'agri_scent_crisp_gourd_essence'
mod: agri_expansion
title: ''
usage:
  - type: 'perfume'
    text: '调香机里的 C 位(精华)。与另一份精华同排是 CC 冲突,香气照旧保留但整瓶带「腐烂Ⅰ」,估价减半、品质只能算基础档;别为了凑浓度把两份精华放在同一排'
    source: '据 AgriPerfumeRules.cs:107-127,195-197,283-287;AgriPerfumeItems.cs:107'
  - type: 'perfume'
    text: '与粉末同排是 AC 衬托:最弱香气减 1、最强加 1;只有一种香气时不变。与油膏同排是 BC 融合,本件的青草 3、果实 1 分别能对上融合表第 1 组(花朵＋青草→果实)和第 4 组(果实＋木质→花朵),表按自上而下取第一组'
    source: '据 AgriPerfumeCatalog.cs:16;AgriPerfumeRules.cs:65-73,161-177'
  - type: 'scent-refine'
    text: '萃取机精加工每份花 10 mL 酸液,把青草或果实整条抹掉;必须至少留一种香气,抹到空会自动判无效,酸液不足同样停机保留原料'
    source: '据 AgriPerfumeProcessor.cs:260,304-315;AgriPerfumeRules.cs:242-265'
  - type: 'perfume'
    text: '验收单里要青草与果实两味的有晨市(青草3/果实2/蜜甜3)和忘忧(花朵3/青草3/果实2),本件带的正是这两味;晨市还差一味蜜甜,忘忧还差花朵'
    source: '据 AgriPerfumeRules.cs:44,49'
sources:
  - source: '萃取机萃取'
    detail: '脆节瓜投进萃取机,普通株记 10 点进度,小/大/巨大记 5/20/30,凑满 100 出一份,不耗电;普通工艺不耗酸液,精加工才每份扣 10 mL（据 AgriPerfumeMachines.cs:226;AgriPerfumeProcessor.cs:260,299;AgriPerfumeRules.cs:102-105）'
related:
  - 'crisp_gourd'
  - 'crisp_gourd_s'
  - 'crisp_gourd_l'
  - 'crisp_gourd_xl'
  - 'agri_scent_crisp_gourd_paste'
  - 'agri_scent_extractor'
notes: '价格 30,占 2×2 格,品类材料(据 AgriPerfumeItems.cs:74-77)。精华是三态里唯一会互相冲突的形态,两份同排就带腐烂;精加工抹香是它独有的改谱手段,但抹完只剩一味时选择面会很窄(据 AgriPerfumeRules.cs:107-127,242-265)。'
---
