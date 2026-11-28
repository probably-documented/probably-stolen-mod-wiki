---
item_id: 'agri_scent_nightmare_cap_essence'
mod: agri_expansion
title: ''
usage:
  - type: 'perfume'
    text: '调香机里的 C 位(精华)。与粉末同排是 CA 衬托,最弱减 1、最强加 1;与油膏同排是 BC 融合,按融合表把两味换成第三味;与另一份精华同排是 CC 冲突,香气保留但整瓶带「腐烂Ⅰ」,估价减半、品质压到底'
    source: '据 AgriPerfumeRules.cs:107-127,195-197,283-287;AgriPerfumeItems.cs:107;AgriPerfumeManualText.cs:48'
  - type: 'perfume'
    text: '香气是辛辣 3、烟熏 1、金属 2。辛辣 3 是单味上限,冷铬(辛辣3/金属5)的辛辣下限一份就够,金属还得再堆 3 级;彩霞·锻火(木质3/辛辣3/烟熏2/金属3)缺的金属与烟熏、彩霞·析晶(花朵2/蜜甜2/辛辣4/金属3)缺的辛辣 4 都不是它单独能填的'
    source: '据 AgriPerfumeCatalog.cs:49;AgriPerfumeRules.cs:42,59,60'
  - type: 'perfume'
    text: '与油膏同排时,辛辣＋金属是融合表第 6 组(→青草),碰上同时带这两味的油膏会把辛辣、金属换成青草;换到哪一组取决于合并后香气同时命中表里靠前的那一组,不是自己说了算'
    source: '据 AgriPerfumeRules.cs:65-73;AgriPerfumeManualText.cs:50,52'
  - type: 'scent-refine'
    text: '在萃取机开精加工,每份花 10 mL 酸液,可整条抹掉辛辣、烟熏或金属中的一味,至少留一种香气;酸液不足会停机并保留原料与进度,不会拿普通货顶上'
    source: '据 AgriPerfumeProcessor.cs:260,304-315;AgriPerfumeRules.cs:242-265'
sources:
  - source: '萃取机萃取'
    detail: '梦魇帽菇投进萃取机,小/普通/大/巨大分别记 5/10/20/30 点进度,凑满 100 出一份,即时、不耗电;普通工艺不碰液体,开精加工才每份扣 10 mL 酸液。据 AgriPerfumeMachines.cs:224,226;AgriPerfumeProcessor.cs:260,299;AgriPerfumeRules.cs:102-105'
  - source: '同作物的形态'
    detail: '梦魇帽菇没有油膏态;要凑 BC 融合,得拿别的作物的油膏来配它。据 AgriPerfumeCatalog.cs:48-49'
related:
  - 'agri_scent_nightmare_cap_powder'
  - 'agri_scent_extractor'
  - 'agri_scent_blender'
  - 'agri_perfume_5'
  - 'agri_perfume_8'
notes: '价格 30,占 2×2 格,品类材料(据 AgriPerfumeItems.cs:74-77)。金属的计价权重 26 是八味最高,辛辣 18 次之;精加工抹掉辛辣后会剩烟熏 1/金属 2,更贴冷铬那种只要金属的款,但两瓶精华同排必烂,别用 CC 去凑浓度(据 AgriPerfumeRules.cs:12,195-197,283-287)。'
---
