---
item_id: 'agri_scent_air_algae_powder'
mod: agri_expansion
title: ''
usage:
  - type: 'perfume'
    text: '《香水工艺说明书》的教学示例就是两份空气藻粉末加一份止血藤精华:两份粉末不叠加,精华衬托之后木质 1 退去、花朵 2 升到 3、青草仍为 2,正好压到温室花露(花朵3/青草2)的下限'
    source: '据 AgriPerfumeManualText.cs:42;AgriPerfumeRules.cs:37,161-177'
  - type: 'perfume'
    text: '调香机里的 A 位(粉末):与另一份粉末同排是 AA,取合并后的较高等级;与精华同排是 AC 衬托,最弱减 1、最强加 1;第二步的反应类型看原始第 2、3 份形态,摆位会改结果'
    source: '据 AgriPerfumeRules.cs:107-127;AgriPerfumeItems.cs:107;AgriPerfumeManualText.cs:48'
  - type: 'perfume'
    text: '香气是青草 2、木质 1。验收单里同时要这两味的有荒行(青草3/木质3/烟熏2)、彩霞·锈迹(青草2/木质4/烟熏3/金属2),还有要青草 3 与木质 2 的彩霞·青穗(另需花朵4、蜜甜2)'
    source: '据 AgriPerfumeCatalog.cs:19;AgriPerfumeRules.cs:51,61,56'
  - type: 'stack'
    text: '干燥机没有精加工,同批粉末香气一致就能叠;叠放只认同一物品的香气档案与精加工状态'
    source: '据 AgriPerfumeItems.cs:79;AgriPerfumeProcessor.cs:40-50'
sources:
  - source: '干燥机压制'
    detail: '空气藻投进干燥机,普通株记 10 点进度,小/大/巨大记 5/20/30,凑满 100 出一份,不耗电;同品种不同规格可以混着凑（据 AgriPerfumeMachines.cs:224,226;AgriPerfumeProcessor.cs:260,299;AgriPerfumeRules.cs:102-105）'
related:
  - 'air_algae'
  - 'air_algae_s'
  - 'air_algae_l'
  - 'air_algae_xl'
  - 'agri_scent_air_algae_essence'
  - 'agri_scent_hemostatic_vine_essence'
  - 'agri_scent_blender'
notes: '价格 30,占 2×2 格,品类材料(据 AgriPerfumeItems.cs:74-77)。空气藻从水培槽收获,本来是吸污水的藻团,压成香料后不再有别的用途(据数据)。空气藻只有粉末与精华两态(据 AgriPerfumeCatalog.cs:19-20)。入门想练手的话,这份粉末加止血藤精华是最省料的起手。'
---
