---
item_id: 'agri_scent_podbean_paste'
mod: agri_expansion
title: ''
usage:
  - type: 'perfume'
    text: '调香机里的 B 位(油膏)。与另一份油膏同排是 BB 叠加,共有香气等级相加;同种作物的粉末与它同排反而是 AB 中和,蜜甜、木质会被抵成差值,别把同一作物的两种形态当成加浓'
    source: '据 AgriPerfumeRules.cs:107-127;AgriPerfumeItems.cs:107;AgriPerfumeManualText.cs:48'
  - type: 'perfume'
    text: '香气是蜜甜 2、木质 2,正好凑齐融合表第 5 组(蜜甜＋木质→烟熏)的两半。与精华同排时按 BC 融合,两味各扣同量换成烟熏,是私藏、醉乡、密约这类要烟熏的款的主要来路'
    source: '据 AgriPerfumeCatalog.cs:14;AgriPerfumeRules.cs:65-73,41,50,48'
  - type: 'scent-refine'
    text: '在润化机开精加工,每份花 10 mL 碱液,可把蜜甜或木质升一级或降一级;至少要留一种香气,碱液不足会停机并保留原料与进度,不会拿普通货顶上'
    source: '据 AgriPerfumeProcessor.cs:260,304-315;AgriPerfumeRules.cs:242-265'
  - type: 'stack'
    text: '精加工后的同一物品名称带「(精加工)」后缀、香气档案也改过,与未精加工的那份不能叠放;两份都精加工且香气一致才行'
    source: '据 AgriPerfumeItems.cs:79,105-118'
sources:
  - source: '润化机压制'
    detail: '厚荚豆投进润化机,普通株记 10 点进度,小/大/巨大记 5/20/30,凑满 100 出一份,不耗电;普通工艺不碰液体,开精加工才每份扣 10 mL 碱液（据 AgriPerfumeMachines.cs:226;AgriPerfumeProcessor.cs:260,304-315;AgriPerfumeRules.cs:102-105）'
related:
  - 'podbean'
  - 'podbean_s'
  - 'podbean_l'
  - 'podbean_xl'
  - 'agri_scent_podbean_powder'
  - 'agri_scent_softener'
notes: '价格 30,占 2×2 格,品类材料(据 AgriPerfumeItems.cs:74-77)。蜜甜与木质是八味里权重较高的两种(16 与 12),配不出功能款时按自调香水计价也不至于太亏(据 AgriPerfumeRules.cs:12)。厚荚豆只有粉末与油膏两态,没有精华(据 AgriPerfumeCatalog.cs:13-14)。'
---
