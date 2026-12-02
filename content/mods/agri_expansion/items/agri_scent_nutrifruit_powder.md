---
item_id: 'agri_scent_nutrifruit_powder'
mod: agri_expansion
title: ''
usage:
  - type: 'perfume'
    text: '调香机里的 A 位(粉末)。与另一份粉末同排是 AA,取合并后的较高等级;与油膏同排是 AB 中和,同味等级相减取差值;与精华同排是 AC 衬托,最弱减 1、最强加 1;第二步的反应类型看原始第 2、3 份的形态,换摆位会改结果'
    source: '据 AgriPerfumeRules.cs:107-127,129-200;AgriPerfumeItems.cs:107;AgriPerfumeManualText.cs:48'
  - type: 'perfume'
    text: '香气是蜜甜 2、木质 2。验收单里同时要这两味的有私藏(蜜甜2/木质5/烟熏4)、醉乡(蜜甜5/木质3/烟熏3)、彩霞·归巢(青草3/果实2/蜜甜4/木质2);这份的蜜甜 2 一份就压到私藏的下限,木质还差 3 级,烟熏完全没有,得靠别的料补'
    source: '据 AgriPerfumeCatalog.cs:41;AgriPerfumeRules.cs:41,50,57'
  - type: 'perfume'
    text: '同种作物的油膏与它同排是 AB 中和:两边都有的蜜甜、木质会被抵成差值,只有一边有的味道才留下。想加浓不能指望「粉末＋油膏」,要靠另一份粉末(AA 取高)或两份油膏(BB 相加)'
    source: '据 AgriPerfumeRules.cs:107-127;AgriPerfumeManualText.cs:48'
  - type: 'stack'
    text: '干燥机没有精加工这一档,出来的粉末香气固定;叠放只认同一物品、同一香气档案,精加工状态也要一致'
    source: '据 AgriPerfumeItems.cs:79;AgriPerfumeProcessor.cs:40-50,164-173'
sources:
  - source: '干燥机压制'
    detail: '营养果投进干燥机,小/普通/大/巨大分别记 5/10/20/30 点进度,凑满 100 出一份,余量留到下次,即时、不耗电;同种作物的不同规格可混着凑,不同作物分别记账。据 AgriPerfumeMachines.cs:224,226;AgriPerfumeProcessor.cs:260,299;AgriPerfumeRules.cs:102-105'
  - source: '同作物的形态'
    detail: '营养果在这条线上只有粉末与油膏两态,没有精华,所以它永远占不到调香机的 C 位。据 AgriPerfumeCatalog.cs:41-42'
related:
  - 'agri_scent_nutrifruit_paste'
  - 'agri_scent_dryer'
  - 'agri_scent_blender'
  - 'agri_perfume_4'
  - 'agri_perfume_13'
notes: '价格 30,占 2×2 格,品类材料(据 AgriPerfumeItems.cs:74-77)。蜜甜与木质的计价权重是 16 与 12,配不出功能款时按自调香水计价也不至于太亏(据 AgriPerfumeRules.cs:12,276-281)。'
---
