---
item_id: 'agri_scent_fillerweed_powder'
mod: agri_expansion
title: ''
usage:
  - type: 'perfume'
    text: '调香机里的 A 位(粉末)。与另一份粉末同排是 AA,取合并后的较高等级;与精华同排是 AC 衬托,最弱减 1、最强加 1——青草 3 站在最强位会被推到 4,木质 1 则退到 0 消失;衬托只认现有的香气,不挑零级味'
    source: '据 AgriPerfumeRules.cs:107-127,161-177;AgriPerfumeItems.cs:107;AgriPerfumeManualText.cs:48,52'
  - type: 'perfume'
    text: '香气是青草 3、木质 1,青草已是单味上限。荒行(青草3/木质3/烟熏2)、彩霞·青穗(花朵4/青草3/蜜甜2/木质2)、彩霞·望汐(青草3/果实2/木质3/金属3)的青草下限一份就压到;荒行的木质 3、青穗的木质 2 都还要补'
    source: '据 AgriPerfumeCatalog.cs:52;AgriPerfumeRules.cs:51,56,58'
  - type: 'perfume'
    text: '与同作物的精华(青草2/辛辣1)同排是 AC 衬托:合并后青草 3 最强,木质 1 与辛辣 1 并列最弱,并列按「花朵→青草→果实→蜜甜→木质→辛辣→烟熏→金属」取靠前的木质,于是木质退到 0、青草升到 4,辛辣仍留 1。它没有油膏态,同作物凑不出 BB 叠加或 BC 融合,想要那两类反应只能换别的作物'
    source: '据 AgriPerfumeRules.cs:65-73,107-127;AgriPerfumeCatalog.cs:52-53'
  - type: 'stack'
    text: '干燥机不出精加工货,粉末香气固定;叠放只认同一物品、同一香气档案与同一精加工状态'
    source: '据 AgriPerfumeItems.cs:79;AgriPerfumeProcessor.cs:40-50,164-173'
sources:
  - source: '干燥机压制'
    detail: '填料草投进干燥机,小/普通/大/巨大分别记 5/10/20/30 点进度,凑满 100 出一份,余量留到下次,即时、不耗电;同作物不同规格可混着凑。据 AgriPerfumeMachines.cs:224,226;AgriPerfumeProcessor.cs:260,299;AgriPerfumeRules.cs:102-105'
  - source: '同作物的形态'
    detail: '填料草只有粉末与精华两态,没有油膏,所以调香机的 B 位永远空着,只能用别的作物的油膏。据 AgriPerfumeCatalog.cs:52-53'
related:
  - 'agri_scent_fillerweed_essence'
  - 'agri_scent_dryer'
  - 'agri_scent_blender'
  - 'agri_perfume_14'
  - 'agri_perfume_21'
notes: '价格 30,占 2×2 格,品类材料(据 AgriPerfumeItems.cs:74-77)。青草权重 8 是八味里最低,单卖香料不如去凑功能款;烟熏 22、金属 26 才是值钱的味(据 AgriPerfumeRules.cs:12)。填料草也是料理机的菜类原料与打包餐的配料,别全压了(据 AgriFoodMachine.cs:164)。'
---
