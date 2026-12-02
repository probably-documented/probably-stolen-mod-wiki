---
item_id: 'agri_scent_golden_ear_paste'
mod: agri_expansion
title: ''
usage:
  - type: 'perfume'
    text: '调香机里的 B 形态(油膏)。与另一份油膏同排是 BB 叠加,共有香气等级相加;与粉末同排是 AB 中和,同味取差值;与精华同排是 BC 融合,按融合表自上而下取第一组。第二步只看原始第 2、3 格的形态;每瓶各扣三格各 1 件,一轮 16 电、隔夜出货。'
    source: '据 AgriPerfumeRules.cs:107-127,129-200,202-214;AgriPerfumeManualText.cs:40,48;AgriPerfumeMachines.cs:117,127,164-173'
  - type: 'perfume'
    text: '香气是蜜甜 3、木质 2。和精华同排时按表自上而下:对方带青草与烟熏先走第 3 组(青草＋烟熏→木质),带果实走第 4 组(果实＋木质→花朵),都不带才轮到第 5 组(蜜甜＋木质→烟熏),扣 2 点变成蜜甜 1、烟熏 2。'
    source: '据 AgriPerfumeCatalog.cs:35;AgriPerfumeRules.cs:65-73,179-193'
  - type: 'perfume'
    text: '私藏要烟熏 4、醉乡要烟熏 3、密约要烟熏 3、干木要烟熏 2,它是最省事的烟熏来源;但它一进融合就把木质清零,想保留木质与蜜甜就别和精华同排。'
    source: '据 AgriPerfumeRules.cs:41,50,45,39'
  - type: 'scent-refine'
    text: '在润化机开精加工,每份花 10 mL 碱液,可把蜜甜或木质升一级或降一级;把蜜甜降到 0 后第 5 组融合不再触发,碱液不足会停机并保留原料与进度。'
    source: '据 AgriPerfumeProcessor.cs:260,302-315;AgriPerfumeRules.cs:242-265'
sources:
  - source: '润化机压制'
    detail: '黄金穗投进润化机,小/普通/大/巨大株分别记 5/10/20/30 点进度,凑满 100 点出一份,不耗电;普通工艺不碰液体,精加工才每份扣 10 mL 碱液,余量留在机器上。（据 AgriPerfumeMachines.cs:224,227;AgriPerfumeProcessor.cs:260,302-315,328-343;AgriPerfumeRules.cs:102-105）'
  - source: '黄金穗来源'
    detail: '由黄金穗种子在水培装置种出,单轮基础产量 4,每轮耗水 125、养分 280(范围 40)、矿物质 65;非多年生,收获固定返 1 颗种子,另有 6% 概率多返 1 颗;四档规格齐全。（据 AgriNextCatalog.cs:159-181,355-364;AgriSeedPropagationRules.cs:18）'
    probability: '6%'
related:
  - 'golden_ear'
  - 'golden_ear_s'
  - 'golden_ear_l'
  - 'golden_ear_xl'
  - 'golden_ear_seed'
  - 'agri_scent_golden_ear_powder'
  - 'agri_scent_softener'
notes: '价格 30,占 2×2 格,品类材料(据 AgriPerfumeItems.cs:74-77)。黄金穗只有粉末与油膏两态,没有精华(据 AgriPerfumeCatalog.cs:34-35)。它本身是奢侈食物、初始带美味Ⅲ,压成香料等于放弃食用与料理线(据 AgriCropHandbook.cs:39)。'
---
