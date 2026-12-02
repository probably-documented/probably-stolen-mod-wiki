---
item_id: 'agri_scent_acid_pod_powder'
mod: agri_expansion
title: ''
usage:
  - type: 'perfume'
    text: '调香机里的 A 形态(粉末)。两份粉末同排是 AA 无反应,同味取较高等级;与油膏同排是 AB 中和,同味取差值;与精华同排是 AC 衬托,最弱减 1、最强加 1。第二步的反应类型只看原始第 2、3 格的形态;每瓶各扣三格各 1 件,一轮 16 电、隔夜出货,每排 1 瓶。'
    source: '据 AgriPerfumeRules.cs:107-127,129-200,202-214;AgriPerfumeManualText.cs:40,48;AgriPerfumeMachines.cs:117,127,164-173'
  - type: 'perfume'
    text: '香气是果实 2、辛辣 2,都是验收单上的常客:晨市要果实 2、甜果要果实 3、彩霞·百闻要果实 3 与辛辣 3、冷铬要辛辣 3。粉末不参与融合,只负责把这两味带进整排。'
    source: '据 AgriPerfumeCatalog.cs:30;AgriPerfumeRules.cs:35-63'
  - type: 'stack'
    text: '干燥机没有精加工,同批粉末香气档案一致,可以叠成一摞;叠放只比香气编码与精加工标记,和别的形态混放不行。'
    source: '据 AgriPerfumeItems.cs:79,105-118;AgriPerfumeProcessor.cs:40-50'
sources:
  - source: '干燥机压制'
    detail: '酸囊果投进干燥机,小/普通/大株分别记 5/10/20 点进度,凑满 100 点出一份,不耗电;余量留在机器上,清空设备会丢弃未完成进度,不同品种分开记账。（据 AgriPerfumeMachines.cs:224,226;AgriPerfumeProcessor.cs:260,299,328-343,425-431;AgriPerfumeRules.cs:102-105）'
  - source: '酸囊果来源'
    detail: '由酸囊果种子在水培装置种出,单轮基础产量 4,每轮耗水 100、养分 250(范围 50)、矿物质 60;非多年生,收获固定返 1 颗种子,另有 10% 概率多返 1 颗。只有小/普通/大三档,没有巨大规格。（据 AgriNextCatalog.cs:119-138,355-364;AgriSeedPropagationRules.cs:16）'
    probability: '10%'
related:
  - 'acid_pod'
  - 'acid_pod_s'
  - 'acid_pod_l'
  - 'acid_pod_seed'
  - 'agri_scent_acid_pod_essence'
  - 'agri_scent_dryer'
notes: '价格 30,占 2×2 格,品类材料(据 AgriPerfumeItems.cs:74-77)。酸囊果只有粉末与精华两态,没有油膏(据 AgriPerfumeCatalog.cs:30-31);辛辣的权重 18、果实 10,配不出功能款时按自调香水计价,辛辣这份更值钱(据 AgriPerfumeRules.cs:12)。它本身还能搅出含酸液体,压成粉末就只走香料线(据 AgriCropHandbook.cs:39)。'
---
