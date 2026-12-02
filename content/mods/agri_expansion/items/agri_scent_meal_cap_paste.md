---
item_id: 'agri_scent_meal_cap_paste'
mod: agri_expansion
title: ''
usage:
  - type: 'perfume'
    text: '调香机里的 B 位(油膏)。与另一份油膏同排是 BB 叠加,共有香气等级相加;与粉末同排是 BA 中和,同味取差值;与精华同排是 BC 融合,按融合表把两味换成第三味'
    source: '据 AgriPerfumeRules.cs:107-127,129-200;AgriPerfumeItems.cs:107;AgriPerfumeManualText.cs:48'
  - type: 'perfume'
    text: '香气是蜜甜 1、木质 2、烟熏 2,与梦帽菇油膏逐项相同;蜜甜＋木质正好是融合表第 5 组(→烟熏),与带这两味的精华同排时取较弱的一份扣掉换成烟熏。要蜜甜与烟熏的私藏(蜜甜2/木质5/烟熏4)、醉乡(蜜甜5/木质3/烟熏3)、暗流(果实2/木质3/烟熏3)都能拿它当底料,但三款都还要别的料补木质与烟熏'
    source: '据 AgriPerfumeCatalog.cs:47;AgriPerfumeRules.cs:65-73,41,50,54'
  - type: 'scent-refine'
    text: '在润化机开精加工,每份花 10 mL 碱液,可把蜜甜、木质或烟熏中的一味升一级或降一级,至少留一种香气;碱液不足会停机并保留原料与进度'
    source: '据 AgriPerfumeProcessor.cs:260,304-315;AgriPerfumeRules.cs:242-265'
  - type: 'stack'
    text: '精加工后的油膏名称带「(精加工)」、香气档案也改过,与未精加工的那份不能叠放;两份都精加工且香气一致才行'
    source: '据 AgriPerfumeItems.cs:79,105-118'
sources:
  - source: '润化机压制'
    detail: '食用梦帽菇投进润化机,小/普通/大/巨大分别记 5/10/20/30 点进度,凑满 100 出一份,即时、不耗电;普通工艺不碰液体,开精加工才每份扣 10 mL 碱液。据 AgriPerfumeMachines.cs:224,226;AgriPerfumeProcessor.cs:260,299;AgriPerfumeRules.cs:102-105'
  - source: '作物身份'
    detail: '它走的是梦帽菇物品的 meal_cap 贴图分支,被单独当成 meal_cap 作物记账,所以进度不与梦帽菇油膏互通,香气却完全一样。据 AgriPerfumeItems.cs:278-283;AgriPerfumeCatalog.cs:46-47'
related:
  - 'agri_scent_meal_cap_powder'
  - 'agri_scent_dream_cap_paste'
  - 'agri_scent_softener'
  - 'agri_perfume_4'
  - 'agri_perfume_13'
notes: '价格 30,占 2×2 格,品类材料(据 AgriPerfumeItems.cs:74-77)。与梦帽菇油膏香气一致、账本分开;调香机里两者可互换,但加工进度不能互相抵账(据 AgriPerfumeCatalog.cs:46-47;AgriPerfumeProcessor.cs:288)。'
---
