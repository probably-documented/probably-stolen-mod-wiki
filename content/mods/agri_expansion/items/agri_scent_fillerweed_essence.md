---
item_id: 'agri_scent_fillerweed_essence'
mod: agri_expansion
title: ''
usage:
  - type: 'perfume'
    text: '调香机里的 C 位(精华)。与粉末同排是 CA 衬托,最弱减 1、最强加 1;与油膏同排是 BC 融合,按融合表把两味换成第三味;与另一份精华同排是 CC 冲突,香气保留但整瓶带「腐烂Ⅰ」,估价减半、品质压到底'
    source: '据 AgriPerfumeRules.cs:107-127,195-197,283-287;AgriPerfumeItems.cs:107;AgriPerfumeManualText.cs:48'
  - type: 'perfume'
    text: '香气是青草 2、辛辣 1。验收单里没有一款同时要这两味:荒行(青草3/木质3/烟熏2)差一级青草,觅梦(花朵2/辛辣3/烟熏3)差两级辛辣,所以它更像底料而不是主料。它与带金属的油膏同排时,辛辣＋金属正好是融合表第 6 组(→青草),能把那点金属转成青草'
    source: '据 AgriPerfumeCatalog.cs:53;AgriPerfumeRules.cs:51,47,65-73'
  - type: 'scent-refine'
    text: '在萃取机开精加工,每份花 10 mL 酸液,可整条抹掉青草或辛辣中的一味,至少留一种香气;抹掉青草只剩辛辣 1,抹掉辛辣只剩青草 2,两种都抹就不许处理'
    source: '据 AgriPerfumeProcessor.cs:260,304-315;AgriPerfumeRules.cs:242-265'
  - type: 'stack'
    text: '精加工后的精华名称带「(精加工)」、香气档案也改过,与未精加工的那份不能叠放;两份都精加工且香气一致才行'
    source: '据 AgriPerfumeItems.cs:79,105-118'
sources:
  - source: '萃取机萃取'
    detail: '填料草投进萃取机,小/普通/大/巨大分别记 5/10/20/30 点进度,凑满 100 出一份,即时、不耗电;普通工艺不碰液体,开精加工才每份扣 10 mL 酸液。据 AgriPerfumeMachines.cs:224,226;AgriPerfumeProcessor.cs:260,299;AgriPerfumeRules.cs:102-105'
  - source: '同作物的形态'
    detail: '填料草只有粉末与精华两态,没有油膏,所以 BC 融合只能配别的作物的油膏。据 AgriPerfumeCatalog.cs:52-53'
related:
  - 'agri_scent_fillerweed_powder'
  - 'agri_scent_extractor'
  - 'agri_scent_blender'
  - 'agri_perfume_10'
  - 'agri_perfume_14'
notes: '价格 30,占 2×2 格,品类材料(据 AgriPerfumeItems.cs:74-77)。青草权重 8、辛辣 18;这份两味都浅,当主料不够,当把金属转成青草的催化剂倒正合适(据 AgriPerfumeRules.cs:12,65-73)。'
---
