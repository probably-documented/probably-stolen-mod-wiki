---
item_id: 'agri_scent_alkali_plant_powder'
mod: agri_expansion
title: ''
usage:
  - type: 'perfume'
    text: '调香机里的 A 形态(粉末)。两份粉末同排是 AA 无反应,同味取较高等级;与油膏同排是 AB 中和,同味取差值;与精华同排是 AC 衬托,最弱减 1、最强加 1(两种香气等级相同则先减再加,最后不变)。第二步只看原始第 2、3 格的形态;每瓶各扣三格各 1 件,一轮 16 电、隔夜出货。'
    source: '据 AgriPerfumeRules.cs:107-127,129-200,202-214;AgriPerfumeManualText.cs:40,48,52;AgriPerfumeMachines.cs:117,127,164-173'
  - type: 'perfume'
    text: '香气是青草 2、金属 2。彩霞·望汐要青草 3 与金属 3、彩霞·锈迹要青草 2 与金属 2,两味同时上桌的款都靠它打底;金属 2 也够得着铁痕、锁痕的门槛。'
    source: '据 AgriPerfumeCatalog.cs:32;AgriPerfumeRules.cs:58,61,53,48'
  - type: 'stack'
    text: '干燥机没有精加工,同批粉末香气档案一致,可以叠成一摞;叠放只比香气编码与精加工标记,和别的形态混放不行。'
    source: '据 AgriPerfumeItems.cs:79,105-118;AgriPerfumeProcessor.cs:40-50'
sources:
  - source: '干燥机压制'
    detail: '碱蓬投进干燥机,小/普通/大株分别记 5/10/20 点进度,凑满 100 点出一份,不耗电;余量留在机器上,清空设备会丢弃未完成进度,不同品种分开记账。（据 AgriPerfumeMachines.cs:224,226;AgriPerfumeProcessor.cs:260,299,328-343,425-431;AgriPerfumeRules.cs:102-105）'
  - source: '碱蓬来源'
    detail: '由碱蓬种子在水培装置种出,单轮基础产量 3,每轮耗水 70、养分 140(范围 100)、矿物质 40;非多年生,收获固定返 1 颗种子,另有 13% 概率多返 1 颗;栽培还会带来 0.35 的污染系数,水培池要留净化余量。（据 AgriNextCatalog.cs:139-158,331-334,355-364;AgriSeedPropagationRules.cs:17）'
    probability: '13%'
related:
  - 'alkali_plant'
  - 'alkali_plant_s'
  - 'alkali_plant_l'
  - 'alkali_plant_seed'
  - 'agri_scent_alkali_plant_essence'
  - 'agri_scent_dryer'
notes: '价格 30,占 2×2 格,品类材料(据 AgriPerfumeItems.cs:74-77)。碱蓬只有粉末与精华两态,没有油膏(据 AgriPerfumeCatalog.cs:32-33)。它本身带碱性植物基因,能搅出含碱液体,是润化机精加工的耗材来源;压成粉末就只走香料线(据 AgriCropHandbook.cs:39)。'
---
