---
item_id: 'agri_scent_hemostatic_vine_paste'
mod: agri_expansion
title: ''
usage:
  - type: 'perfume'
    text: '调香机里的 B 位(油膏)。与另一份油膏同排是 BB 叠加,共有香气相加;与粉末同排是 AB 中和,取差值。三味里想让哪一味变浓,就配同味的另一份油膏'
    source: '据 AgriPerfumeRules.cs:107-127;AgriPerfumeItems.cs:107;AgriPerfumeManualText.cs:48'
  - type: 'perfume'
    text: '香气是花朵 1、青草 1、木质 2。与精华同排是 BC 融合,对方带青草就先触发第 1 组(花朵＋青草→果实),带果实时则是第 4 组(果实＋木质→花朵),各扣同量换成第三种'
    source: '据 AgriPerfumeCatalog.cs:22;AgriPerfumeRules.cs:65-73'
  - type: 'scent-refine'
    text: '润化机精加工每份花 10 mL 碱液,可把花朵、青草或木质中的一种升一级或降一级;把木质升到 3 能更贴近要木质 3 的款,但至少得留一种香气'
    source: '据 AgriPerfumeProcessor.cs:260,304-315;AgriPerfumeRules.cs:242-265'
  - type: 'stack'
    text: '精加工后的同名物品带「(精加工)」后缀、香气档案也变了,与未精加工的那份不能叠;两份都改过且改法一致才叠得上'
    source: '据 AgriPerfumeItems.cs:79,105-118'
sources:
  - source: '润化机压制'
    detail: '止血藤投进润化机,普通株记 10 点进度,小/大/巨大记 5/20/30,凑满 100 出一份,不耗电;普通工艺不碰液体（据 AgriPerfumeMachines.cs:226;AgriPerfumeProcessor.cs:260,299;AgriPerfumeRules.cs:102-105）'
related:
  - 'hemostatic_vine'
  - 'hemostatic_vine_s'
  - 'hemostatic_vine_l'
  - 'hemostatic_vine_xl'
  - 'agri_scent_hemostatic_vine_powder'
  - 'agri_scent_hemostatic_vine_essence'
  - 'agri_scent_softener'
notes: '价格 30,占 2×2 格,品类材料(据 AgriPerfumeItems.cs:74-77)。三味都很淡(1/1/2),单看不算突出,价值在于它同时握有花朵、青草、木质,能配合融合表第 1、4、5 组里的三组(据 AgriPerfumeRules.cs:65-73)。'
---
