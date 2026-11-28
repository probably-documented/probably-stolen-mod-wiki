---
item_id: 'agri_scent_iron_fruit_powder'
mod: agri_expansion
title: ''
usage:
  - type: 'perfume'
    text: '调香机里的 A 位(粉末)。两份粉末同排是 AA 无反应,取合并后的较高等级;夹在中间时第二步仍按原始第 2、3 份形态选反应,摆位会改结果'
    source: '据 AgriPerfumeRules.cs:107-127;AgriPerfumeItems.cs:107;AgriPerfumeManualText.cs:48'
  - type: 'perfume'
    text: '香气是木质 1、金属 3,金属 3 已是单味上限。与精华同排是 AC 衬托,最弱减 1、最强加 1;与油膏同排是 AB 中和,取差值'
    source: '据 AgriPerfumeCatalog.cs:26,7-57;AgriPerfumeRules.cs:107-127,161-177'
  - type: 'perfume'
    text: '验收单里要木质与金属的有冷铬(辛辣3/金属5)、铁痕(木质2/辛辣3/金属3)、彩霞·锻火(木质3/辛辣3/烟熏2/金属3)、彩霞·析晶(花朵2/蜜甜2/辛辣4/金属3)、彩霞·百闻(花朵2/果实3/辛辣3/金属2);本件金属够 3,木质只有 1'
    source: '据 AgriPerfumeRules.cs:42,53,59,60,62'
  - type: 'stack'
    text: '干燥机没有精加工,同批粉末香气一致就能叠;精加工只在润化机与萃取机上有,所以这份粉末永远是普通档案'
    source: '据 AgriPerfumeItems.cs:79;AgriPerfumeProcessor.cs:40-50,164-173'
sources:
  - source: '干燥机压制'
    detail: '铁果投进干燥机,普通株记 10 点进度,小/大/巨大记 5/20/30,凑满 100 出一份,不耗电;余量留到下次接着凑（据 AgriPerfumeMachines.cs:224,226;AgriPerfumeProcessor.cs:260,299;AgriPerfumeRules.cs:102-105）'
related:
  - 'iron_fruit'
  - 'iron_fruit_s'
  - 'iron_fruit_l'
  - 'iron_fruit_xl'
  - 'agri_scent_dryer'
  - 'agri_scent_blender'
notes: '价格 30,占 2×2 格,品类材料(据 AgriPerfumeItems.cs:74-77)。铁果只有粉末一种形态,没有油膏与精华,想做融合表那几步只能拿别的作物配(据 AgriPerfumeCatalog.cs:26);果肉粗硬不适合吃,压香料是它比较正经的出路(据数据)。'
---
