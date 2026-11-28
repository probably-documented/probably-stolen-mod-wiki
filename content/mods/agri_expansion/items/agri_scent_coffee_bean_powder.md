---
item_id: 'agri_scent_coffee_bean_powder'
mod: agri_expansion
title: ''
usage:
  - type: 'perfume'
    text: '调香机里的 A 位(粉末)。与另一份粉末同排是 AA,取合并后的较高等级;与油膏同排是 AB 中和,同味相减;与精华同排是 AC 衬托,最弱减 1、最强加 1'
    source: '据 AgriPerfumeRules.cs:107-127,129-200;AgriPerfumeItems.cs:107;AgriPerfumeManualText.cs:48'
  - type: 'perfume'
    text: '香气是木质 2、烟熏 3,烟熏是单味上限。干木(木质3/烟熏2)、荒行(青草3/木质3/烟熏2)、暗流(果实2/木质3/烟熏3)的烟熏下限一份都够,醉乡(蜜甜5/木质3/烟熏3)的烟熏也够;但木质只有 2,三款都差 1 级'
    source: '据 AgriPerfumeCatalog.cs:50;AgriPerfumeRules.cs:39,50,51,54'
  - type: 'perfume'
    text: '与同作物的油膏同排是 AB 中和:两边都有的木质、烟熏会被抵成差值,只剩一边多出来的部分;它没有精华态,想保留两味就别拿同作物的油膏对着放'
    source: '据 AgriPerfumeRules.cs:107-127;AgriPerfumeCatalog.cs:50-51'
  - type: 'stack'
    text: '干燥机不出精加工货,粉末香气固定;叠放只认同一物品、同一香气档案与同一精加工状态'
    source: '据 AgriPerfumeItems.cs:79;AgriPerfumeProcessor.cs:40-50,164-173'
sources:
  - source: '干燥机压制'
    detail: '咖啡豆投进干燥机,小/普通/大/巨大分别记 5/10/20/30 点进度,凑满 100 出一份,余量留到下次,即时、不耗电;同作物不同规格可混着凑。据 AgriPerfumeMachines.cs:224,226;AgriPerfumeProcessor.cs:260,299;AgriPerfumeRules.cs:102-105'
  - source: '同作物的形态'
    detail: '咖啡豆只有粉末与油膏两态,没有精华。据 AgriPerfumeCatalog.cs:50-51'
related:
  - 'agri_scent_coffee_bean_paste'
  - 'agri_scent_dryer'
  - 'agri_scent_blender'
  - 'agri_perfume_2'
  - 'agri_perfume_17'
notes: '价格 30,占 2×2 格,品类材料(据 AgriPerfumeItems.cs:74-77)。烟熏权重 22、木质 12,这份的烟熏 3 是满级,配不出功能款时按自调香水也值一笔(据 AgriPerfumeRules.cs:12,276-281)。咖啡豆本身还能做夜班黑咖与牧场奶咖,压成香料前想一想(据 AgriDrinkRules.cs:15;AgriLivestockCooking.cs:32)。'
---
