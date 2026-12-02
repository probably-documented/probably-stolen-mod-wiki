---
item_id: 'agri_scent_dream_cap_powder'
mod: agri_expansion
title: ''
usage:
  - type: 'perfume'
    text: '调香机里的 A 位(粉末)。与另一份粉末同排是 AA,取合并后的较高等级;与油膏同排是 AB 中和,同味相减;与精华同排是 AC 衬托,最弱减 1、最强加 1;第二步的反应类型看原始第 2、3 份的形态'
    source: '据 AgriPerfumeRules.cs:107-127,129-200;AgriPerfumeItems.cs:107;AgriPerfumeManualText.cs:48'
  - type: 'perfume'
    text: '香气是青草 2、烟熏 2。验收单里同时要这两味的有荒行(青草3/木质3/烟熏2)、彩霞·锈迹(青草2/木质4/烟熏3/金属2):青草 2 正好压到锈迹的下限,烟熏 2 也够荒行与干木的烟熏下限(干木还要木质 3);荒行要的青草 3 还得再补一级'
    source: '据 AgriPerfumeCatalog.cs:44;AgriPerfumeRules.cs:39,51,61'
  - type: 'perfume'
    text: '与油膏同排是 AB 中和,与这一作物的油膏凑在一起会把青草、烟熏抵成差值,只剩一边多出来的那部分;想保留两味就别让粉末和油膏对着放,中间隔一份精华改走衬托或融合'
    source: '据 AgriPerfumeRules.cs:107-127;AgriPerfumeManualText.cs:48'
  - type: 'stack'
    text: '干燥机不出精加工货,粉末香气固定;叠放只认同一物品、同一香气档案与同一精加工状态'
    source: '据 AgriPerfumeItems.cs:79;AgriPerfumeProcessor.cs:40-50,164-173'
sources:
  - source: '干燥机压制'
    detail: '梦帽菇投进干燥机,小/普通/大/巨大分别记 5/10/20/30 点进度,凑满 100 出一份,余量留到下次,即时、不耗电;同作物不同规格可混着凑。据 AgriPerfumeMachines.cs:224,226;AgriPerfumeProcessor.cs:260,299;AgriPerfumeRules.cs:102-105'
  - source: '同作物的形态'
    detail: '梦帽菇只有粉末与油膏两态,没有精华;能进干燥机的只有梦帽菇本体(以及贴着食用梦帽菇贴图的那一支,它另记在 meal_cap 账上)。据 AgriPerfumeCatalog.cs:44-45;AgriPerfumeItems.cs:278-283'
related:
  - 'agri_scent_dream_cap_paste'
  - 'agri_scent_dryer'
  - 'agri_scent_blender'
  - 'agri_perfume_14'
  - 'agri_perfume_24'
notes: '价格 30,占 2×2 格,品类材料(据 AgriPerfumeItems.cs:74-77)。烟熏的计价权重是 22,仅次于金属 26,是八味里第二贵的一味(据 AgriPerfumeRules.cs:12)。梦帽菇的食用版本香气档案与它完全相同,但单独记一种账,两边进度不互通(据 AgriPerfumeCatalog.cs:44-47;AgriPerfumeItems.cs:278-283)。'
---
