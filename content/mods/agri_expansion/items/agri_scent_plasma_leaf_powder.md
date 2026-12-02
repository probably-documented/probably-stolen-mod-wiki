---
item_id: 'agri_scent_plasma_leaf_powder'
mod: agri_expansion
title: ''
usage:
  - type: 'perfume'
    text: '调香机里的 A 位(粉末)。两份粉末同排是 AA 无反应,取合并后的较高等级;它夹在中间时第二步仍按原始第 2、3 份形态选反应,顺序换一换结果就不同'
    source: '据 AgriPerfumeRules.cs:107-127;AgriPerfumeItems.cs:107;AgriPerfumeManualText.cs:48'
  - type: 'perfume'
    text: '香气是青草 2、金属 1。与精华同排是 AC 衬托:最弱香气减 1、最强加 1,只有一种香气时不变;与油膏同排是 AB 中和,取差值'
    source: '据 AgriPerfumeCatalog.cs:17;AgriPerfumeRules.cs:107-127,161-177'
  - type: 'perfume'
    text: '验收单里同时要青草与金属的有彩霞·望汐(青草3/果实2/木质3/金属3)和彩霞·锈迹(青草2/木质4/烟熏3/金属2);铁痕要的是木质 2、辛辣 3、金属 3,金属这一味也对得上'
    source: '据 AgriPerfumeRules.cs:58,61,53'
  - type: 'stack'
    text: '干燥机没有精加工,同批粉末香气档案一致,可以叠成一摞;要和别的形态混放不行,叠放只比同一件物品的香气与精加工状态'
    source: '据 AgriPerfumeItems.cs:79;AgriPerfumeProcessor.cs:40-50'
sources:
  - source: '干燥机压制'
    detail: '电浆草叶投进干燥机,普通株记 10 点进度,小/大/巨大记 5/20/30,凑满 100 出一份,不耗电;一株与另一株只按品种认,规格可混（据 AgriPerfumeMachines.cs:224,226;AgriPerfumeProcessor.cs:260,299;AgriPerfumeRules.cs:102-105）'
related:
  - 'plasma_leaf'
  - 'plasma_leaf_s'
  - 'plasma_leaf_l'
  - 'plasma_leaf_xl'
  - 'agri_scent_plasma_leaf_essence'
  - 'agri_scent_dryer'
notes: '价格 30,占 2×2 格,品类材料(据 AgriPerfumeItems.cs:74-77)。电浆草叶本身能拖到可充电电池或涡轮上充能,压成粉末就不能再当电池用,叶片有限时得先分用途(据数据)。电浆草没有油膏,只有粉末与精华(据 AgriPerfumeCatalog.cs:17-18)。'
---
