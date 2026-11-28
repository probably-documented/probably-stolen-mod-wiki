---
item_id: 'agri_scent_magnet_flower_powder'
mod: agri_expansion
title: ''
usage:
  - type: 'perfume'
    text: '调香机里的 A 形态(粉末)。三格按形态定反应:两份粉末同排是 AA 无反应,同味取较高等级;与油膏同排是 AB 中和,同味取差值;与精华同排是 AC 衬托,最弱减 1、最强加 1。第二步的反应类型只看原始第 2、3 格的形态,换位置结果就不同;每瓶各扣三格各 1 件,一轮 16 电、隔夜出货,每排 1 瓶。'
    source: '据 AgriPerfumeRules.cs:107-127,129-200,202-214;AgriPerfumeManualText.cs:40,48;AgriPerfumeMachines.cs:117,127,164-173'
  - type: 'perfume'
    text: '香气是花朵 2、金属 1。花朵与金属不在融合表的六组配对里,粉末又只能走 AA/AB/AC,所以它只负责把这两味原样带进整排、不参与融合;金属这一味在冷铬、铁痕、锁痕与彩霞·析晶、彩霞·望汐、彩霞·百闻里都是硬指标。'
    source: '据 AgriPerfumeCatalog.cs:27;AgriPerfumeRules.cs:35-63,65-73'
  - type: 'stack'
    text: '干燥机没有精加工,同批粉末的香气档案一致,可以叠成一摞;叠放只比香气编码与精加工标记,和别的形态混放不行。'
    source: '据 AgriPerfumeItems.cs:79,105-118;AgriPerfumeProcessor.cs:40-50'
sources:
  - source: '干燥机压制'
    detail: '磁流花投进干燥机,小/普通/大株分别记 5/10/20 点进度,凑满 100 点出一份,不耗电;余量留在机器上,清空设备会丢弃未完成进度。不同品种分开记账,规格可以混用。（据 AgriPerfumeMachines.cs:224,226;AgriPerfumeProcessor.cs:260,299,328-343,425-431;AgriPerfumeRules.cs:102-105）'
  - source: '磁流花来源'
    detail: '由磁流花种子在水培装置种出,单轮基础产量 4,每轮耗水 75、养分 160(范围 75)、矿物质 45;非多年生,收获固定返 1 颗种子,另有 9% 概率多返 1 颗。满溢的磁流花不算这一种,不能拿来做香料。（据 AgriNextCatalog.cs:99-118,355-364;AgriSeedPropagationRules.cs:15;AgriPerfumeItems.cs:263-267）'
    probability: '9%'
related:
  - 'magnet_flower'
  - 'magnet_flower_s'
  - 'magnet_flower_l'
  - 'magnet_flower_seed'
  - 'magnet_flower_full'
  - 'agri_scent_magnet_flower_paste'
  - 'agri_scent_magnet_flower_essence'
  - 'agri_scent_dryer'
notes: '价格 30,占 2×2 格,品类材料(据 AgriPerfumeItems.cs:74-77)。磁流花三态齐全,粉末是唯一不能精加工的形态;金属是八味里权重最高的一味(26),花朵 14 居中,配不出功能款时按自调香水计价主要吃金属那一份(据 AgriPerfumeRules.cs:12)。吸过重金属变成满溢的磁流花后,整株都不能再做香料(据 AgriPerfumeItems.cs:263-267)。'
---
