---
item_id: 'agri_scent_podbean_powder'
mod: agri_expansion
title: ''
usage:
  - type: 'perfume'
    text: '调香机一排三格里的 A 位(粉末)。与另一份粉末同排是 AA 无反应,只保留合并后的较高等级,不叠加;它夹在中间时,第二步的反应类型仍按原始第 2、3 份的形态算,换位置会改结果'
    source: '据 AgriPerfumeRules.cs:107-127;AgriPerfumeItems.cs:107;AgriPerfumeManualText.cs:48'
  - type: 'perfume'
    text: '香气是蜜甜 1、木质 2。粉末之间加不浓,要推高这两味得靠油膏的 BB 叠加;与油膏同排是 AB 中和,共有香气取两边等级之差,反而会把蜜甜、木质抵掉'
    source: '据 AgriPerfumeCatalog.cs:13;AgriPerfumeRules.cs:107-127'
  - type: 'perfume'
    text: '验收单里同时要蜜甜与木质的有私藏(蜜甜2/木质5/烟熏4)和醉乡(蜜甜5/木质3/烟熏3);这两款都要烟熏,而烟熏只能靠融合表第 5 组(蜜甜＋木质→烟熏)在油膏与精华那一步换出来'
    source: '据 AgriPerfumeRules.cs:41,50,65-73'
  - type: 'stack'
    text: '只有香气档案与「是否精加工」都相同的两份才叠放。干燥机没有精加工,同批粉末都能叠在一起'
    source: '据 AgriPerfumeItems.cs:79;AgriPerfumeProcessor.cs:40-50,164-173'
sources:
  - source: '干燥机压制'
    detail: '把厚荚豆(小/普通/大/巨大四档都收)投进干燥机按启动,普通株记 10 点进度,小/大/巨大分别记 5/20/30,凑满 100 出一份,余量留到下次,不耗电（据 AgriPerfumeMachines.cs:224,226;AgriPerfumeProcessor.cs:260,299;AgriPerfumeRules.cs:102-105）'
  - source: '同品种混投'
    detail: '一台机器只认第一个能识别的品种,但同品种的不同规格可以混着凑进度,所以四档厚荚豆能一起压（据 AgriPerfumeProcessor.cs:294;AgriPerfumeManualText.cs:40）'
related:
  - 'podbean'
  - 'podbean_s'
  - 'podbean_l'
  - 'podbean_xl'
  - 'agri_scent_podbean_paste'
  - 'agri_scent_dryer'
notes: '价格 30,占 2×2 格,品类材料(据 AgriPerfumeItems.cs:74-77)。厚荚豆本身是食物,十件普通株才换一份粉末,先想清楚值不值。三态里粉末是唯一没有精加工的形态(据 AgriPerfumeProcessor.cs:44-50)。'
---
