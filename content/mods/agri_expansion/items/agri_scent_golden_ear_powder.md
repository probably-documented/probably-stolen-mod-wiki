---
item_id: 'agri_scent_golden_ear_powder'
mod: agri_expansion
title: ''
usage:
  - type: 'perfume'
    text: '调香机里的 A 形态(粉末)。两份粉末同排是 AA 无反应,同味取较高等级;与油膏同排是 AB 中和,同味取差值;与精华同排是 AC 衬托,最弱减 1、最强加 1。第二步的反应类型只看原始第 2、3 格的形态;每瓶各扣三格各 1 件,一轮 16 电、隔夜出货,每排 1 瓶。'
    source: '据 AgriPerfumeRules.cs:107-127,129-200,202-214;AgriPerfumeManualText.cs:40,48;AgriPerfumeMachines.cs:117,127,164-173'
  - type: 'perfume'
    text: '香气是蜜甜 2、木质 1。蜜甜＋木质这一组融合只在油膏与精华同排时才触发,粉末形态碰不到;它负责把这两味原样带进整排,醉乡要蜜甜 5 与木质 3、私藏要蜜甜 2 与木质 5,都拿它打底。'
    source: '据 AgriPerfumeCatalog.cs:34;AgriPerfumeRules.cs:65-73,50,41'
  - type: 'stack'
    text: '干燥机没有精加工,同批粉末香气档案一致,可以叠成一摞;叠放只比香气编码与精加工标记,和别的形态混放不行。'
    source: '据 AgriPerfumeItems.cs:79,105-118;AgriPerfumeProcessor.cs:40-50'
sources:
  - source: '干燥机压制'
    detail: '黄金穗投进干燥机,小/普通/大/巨大株分别记 5/10/20/30 点进度,凑满 100 点出一份,不耗电;余量留在机器上,清空设备会丢弃未完成进度,不同品种分开记账。（据 AgriPerfumeMachines.cs:224,226;AgriPerfumeProcessor.cs:260,299,328-343,425-431;AgriPerfumeRules.cs:102-105）'
  - source: '黄金穗来源'
    detail: '由黄金穗种子在水培装置种出,单轮基础产量 4,每轮耗水 125、养分 280(范围 40)、矿物质 65;非多年生,收获固定返 1 颗种子,另有 6% 概率多返 1 颗;四档规格齐全。（据 AgriNextCatalog.cs:159-181,355-364;AgriSeedPropagationRules.cs:18）'
    probability: '6%'
related:
  - 'golden_ear'
  - 'golden_ear_s'
  - 'golden_ear_l'
  - 'golden_ear_xl'
  - 'golden_ear_seed'
  - 'agri_scent_golden_ear_paste'
  - 'agri_scent_dryer'
notes: '价格 30,占 2×2 格,品类材料(据 AgriPerfumeItems.cs:74-77)。黄金穗只有粉末与油膏两态,没有精华(据 AgriPerfumeCatalog.cs:34-35)。它本身是奢侈食物,初始带美味Ⅲ、营养丰富Ⅰ,直接出售或打包更值钱,压成香料等于放弃食用与料理线(据 AgriCropHandbook.cs:39;AgriNextCatalog.cs:159-181)。'
---
