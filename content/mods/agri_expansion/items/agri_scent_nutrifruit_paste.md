---
item_id: 'agri_scent_nutrifruit_paste'
mod: agri_expansion
title: ''
usage:
  - type: 'perfume'
    text: '调香机里的 B 位(油膏)。与另一份油膏同排是 BB 叠加,两份共有的香气等级相加;与粉末同排是 BA 中和,同味相减;与精华同排是 BC 融合,按融合表把两味换成第三味'
    source: '据 AgriPerfumeRules.cs:107-127,129-200;AgriPerfumeItems.cs:107;AgriPerfumeManualText.cs:48'
  - type: 'perfume'
    text: '香气是果实 1、蜜甜 2、木质 1。验收单里要果实与蜜甜的有甜果(果实3/蜜甜2)、晚宴(花朵5/果实3/蜜甜2)、彩霞·归巢(青草3/果实2/蜜甜4/木质2);蜜甜 2 一份就够甜果与晚宴的下限,果实只有 1,归巢要的果实 2 还差一级'
    source: '据 AgriPerfumeCatalog.cs:42;AgriPerfumeRules.cs:38,40,57'
  - type: 'scent-refine'
    text: '在润化机开精加工,每份花 10 mL 碱液,可把果实、蜜甜或木质中的一味升一级或降一级,至少留一种香气;碱液不足会停机并保留原料与进度,不会拿普通货顶上'
    source: '据 AgriPerfumeProcessor.cs:260,304-315;AgriPerfumeRules.cs:242-265'
  - type: 'stack'
    text: '精加工后的油膏名称带「(精加工)」、香气档案也改过,与未精加工的那份不能叠放;两份都精加工且香气一致才行'
    source: '据 AgriPerfumeItems.cs:79,105-118'
sources:
  - source: '润化机压制'
    detail: '营养果投进润化机,小/普通/大/巨大分别记 5/10/20/30 点进度,凑满 100 出一份,即时、不耗电;普通工艺不碰液体,开精加工才每份扣 10 mL 碱液。据 AgriPerfumeMachines.cs:224,226;AgriPerfumeProcessor.cs:260,299;AgriPerfumeRules.cs:102-105'
  - source: '同作物的形态'
    detail: '营养果的香料只有粉末与油膏,没有精华;想要 C 位得换别的作物。据 AgriPerfumeCatalog.cs:41-42'
related:
  - 'agri_scent_nutrifruit_powder'
  - 'agri_scent_softener'
  - 'agri_perfume_1'
  - 'agri_perfume_4'
  - 'agri_perfume_20'
notes: '价格 30,占 2×2 格,品类材料(据 AgriPerfumeItems.cs:74-77)。果实的计价权重是 10,是八味里偏低的一味;它真正的价值在蜜甜,而蜜甜的权重 16 仅次于烟熏 22、辛辣 18(据 AgriPerfumeRules.cs:12)。'
---
