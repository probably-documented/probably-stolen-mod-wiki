---
item_id: 'agri_scent_kotton_fiber_powder'
mod: agri_expansion
title: ''
usage:
  - type: 'perfume'
    text: '调香机里的 A 位(粉末)。与另一份粉末同排是 AA,取合并后的较高等级;与精华同排是 AC 衬托,最弱减 1、最强加 1——木质 3 站在最强位,会被推到 4,代价是最弱的那味退 1;衬托只认现有的香气,不挑零级味'
    source: '据 AgriPerfumeRules.cs:107-127,161-177;AgriPerfumeItems.cs:107;AgriPerfumeManualText.cs:48,52'
  - type: 'perfume'
    text: '香气是青草 1、木质 3。木质 3 已是单味上限(整套 48 种原料没有任何一味超过 3)。验收单里要木质的有干木(木质3/烟熏2)、荒行(青草3/木质3/烟熏2)、彩霞·望汐(青草3/果实2/木质3/金属3)、彩霞·锈迹(青草2/木质4/烟熏3/金属2);干木与荒行的木质下限一份就压到,锈迹要的木质 4 份内堆不出来'
    source: '据 AgriPerfumeCatalog.cs:43;AgriPerfumeRules.cs:39,51,58,61'
  - type: 'perfume'
    text: '同种作物的油膏与它同排是 AB 中和:青草 1 与油膏里的青草相减会直接抹掉,木质也会被抵低。韧棉只有粉末一态,没有油膏可选,也就不存在「同作物两形态叠着加浓」这种做法'
    source: '据 AgriPerfumeRules.cs:107-127;AgriPerfumeCatalog.cs:43'
  - type: 'stack'
    text: '干燥机不出精加工货,粉末香气固定;叠放只认同一物品、同一香气档案与同一精加工状态'
    source: '据 AgriPerfumeItems.cs:79;AgriPerfumeProcessor.cs:40-50,164-173'
sources:
  - source: '干燥机压制'
    detail: '韧棉投进干燥机,小/普通/大/巨大分别记 5/10/20/30 点进度,凑满 100 出一份,余量留到下次,即时、不耗电;同作物不同规格可混着凑。据 AgriPerfumeMachines.cs:224,226;AgriPerfumeProcessor.cs:260,299;AgriPerfumeRules.cs:102-105'
  - source: '同作物的形态'
    detail: '韧棉在香水线上只有粉末一态,既没有油膏也没有精华,调香机里只能放 A 位。据 AgriPerfumeCatalog.cs:43'
related:
  - 'agri_scent_dryer'
  - 'agri_scent_blender'
  - 'agri_perfume_2'
  - 'agri_perfume_14'
  - 'agri_perfume_21'
notes: '价格 30,占 2×2 格,品类材料(据 AgriPerfumeItems.cs:74-77)。木质的计价权重是 12,且这份的木质 3 是满级,即使配不出功能款,按自调香水也能卖出一笔(据 AgriPerfumeRules.cs:12,276-281)。韧棉本身是高级布料与绷带的主料,要不要压成香料得自己权衡(据数据与 AgriCropHandbook.cs:39)。'
---
