---
item_id: 'agri_scent_wine_berry_powder'
mod: agri_expansion
title: ''
usage:
  - type: 'perfume'
    text: '调香机里的 A 位(粉末)。与另一份粉末同排是 AA,取合并后的较高等级;与油膏同排是 AB 中和,同味相减;与精华同排是 AC 衬托,最弱减 1、最强加 1'
    source: '据 AgriPerfumeRules.cs:107-127,129-200;AgriPerfumeItems.cs:107;AgriPerfumeManualText.cs:48'
  - type: 'perfume'
    text: '香气是花朵 1、果实 2。验收单里同时要这两味的有晚宴(花朵5/果实3/蜜甜2)、浮金(花朵3/果实3/蜜甜4)、彩霞·百闻(花朵2/果实3/辛辣3/金属2);本品两味都只有 1—2 级,单靠它达不到任何一款的下限,只能当底料再靠别的粉末或精华往上抬'
    source: '据 AgriPerfumeCatalog.cs:54;AgriPerfumeRules.cs:40,52,62'
  - type: 'perfume'
    text: '荧光莓要先熟到能出汁才收:未成熟的果子投不进三台加工机,机器只认带正数熟度的荧光莓;同作物的油膏与精华都齐,想走 BB 叠加或 BC 融合也能凑出同作物的三形态'
    source: '据 AgriPerfumeItems.cs:284-289;AgriPerfumeCatalog.cs:54-56'
  - type: 'stack'
    text: '干燥机不出精加工货,粉末香气固定;叠放只认同一物品、同一香气档案与同一精加工状态'
    source: '据 AgriPerfumeItems.cs:79;AgriPerfumeProcessor.cs:40-50,164-173'
sources:
  - source: '干燥机压制'
    detail: '荧光莓投进干燥机,小/普通/大/巨大分别记 5/10/20/30 点进度,凑满 100 出一份,余量留到下次,即时、不耗电;同作物不同规格可混着凑。据 AgriPerfumeMachines.cs:224,226;AgriPerfumeProcessor.cs:260,299;AgriPerfumeRules.cs:102-105'
  - source: '作物状态'
    detail: '荧光莓的 BERRY_CONDITION_INT(熟度)必须大于 0 才算有效原料,否则这台机器连投料都不收;这一点与别的作物不同。据 AgriPerfumeItems.cs:284-289'
related:
  - 'agri_scent_wine_berry_paste'
  - 'agri_scent_wine_berry_essence'
  - 'agri_scent_dryer'
  - 'agri_perfume_3'
  - 'agri_perfume_15'
notes: '价格 30,占 2×2 格,品类材料(据 AgriPerfumeItems.cs:74-77)。花朵权重 14、果实 10;两味都浅,单瓶自调香水也卖不了高价,它的意义在于把「花朵＋青草」这条融合路线带进调香机(据 AgriPerfumeRules.cs:12,65-73)。'
---
