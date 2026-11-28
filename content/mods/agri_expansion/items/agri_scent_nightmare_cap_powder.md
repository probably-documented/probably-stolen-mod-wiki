---
item_id: 'agri_scent_nightmare_cap_powder'
mod: agri_expansion
title: ''
usage:
  - type: 'perfume'
    text: '调香机里的 A 位(粉末)。与另一份粉末同排是 AA,取合并后的较高等级;与油膏同排是 AB 中和,同味相减;与精华同排是 AC 衬托,最弱减 1、最强加 1'
    source: '据 AgriPerfumeRules.cs:107-127,129-200;AgriPerfumeItems.cs:107;AgriPerfumeManualText.cs:48'
  - type: 'perfume'
    text: '香气是辛辣 2、烟熏 3,烟熏已是单味上限。密约(木质4/辛辣2/烟熏3)的辛辣与烟熏下限一份就同时压到,只差木质 4 要靠别的料;觅梦(花朵2/辛辣3/烟熏3)与彩霞·锻火(木质3/辛辣3/烟熏2/金属3)都还各差一级辛辣'
    source: '据 AgriPerfumeCatalog.cs:48;AgriPerfumeRules.cs:45,47,59'
  - type: 'perfume'
    text: '融合表里没有以烟熏或辛辣为产物的组;它真正怕的是同作物的精华——梦魇帽菇精华带辛辣与金属,与它同排是 BC 融合,第 6 组(辛辣＋金属→青草)会把这两种味合成青草'
    source: '据 AgriPerfumeRules.cs:65-73;AgriPerfumeCatalog.cs:48-49'
  - type: 'stack'
    text: '干燥机不出精加工货,粉末香气固定;叠放只认同一物品、同一香气档案与同一精加工状态'
    source: '据 AgriPerfumeItems.cs:79;AgriPerfumeProcessor.cs:40-50,164-173'
sources:
  - source: '干燥机压制'
    detail: '梦魇帽菇投进干燥机,小/普通/大/巨大分别记 5/10/20/30 点进度,凑满 100 出一份,余量留到下次,即时、不耗电;同作物不同规格可混着凑。据 AgriPerfumeMachines.cs:224,226;AgriPerfumeProcessor.cs:260,299;AgriPerfumeRules.cs:102-105'
  - source: '同作物的形态'
    detail: '梦魇帽菇只有粉末与精华两态,没有油膏,所以 C 位那条融合路线只能配别的作物的油膏。据 AgriPerfumeCatalog.cs:48-49'
related:
  - 'agri_scent_nightmare_cap_essence'
  - 'agri_scent_dryer'
  - 'agri_scent_blender'
  - 'agri_perfume_8'
  - 'agri_perfume_10'
notes: '价格 30,占 2×2 格,品类材料(据 AgriPerfumeItems.cs:74-77)。辛辣的计价权重 18、烟熏 22,两味都在八味前排,配不出功能款时按自调香水也能卖上价(据 AgriPerfumeRules.cs:12,276-281)。'
---
