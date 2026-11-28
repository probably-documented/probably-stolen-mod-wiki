---
item_id: 'agri_scent_magnet_flower_paste'
mod: agri_expansion
title: ''
usage:
  - type: 'perfume'
    text: '调香机里的 B 形态(油膏)。与另一份油膏同排是 BB 叠加,共有香气等级相加;与粉末同排是 AB 中和,同味取差值;与精华同排是 BC 融合,按融合表自上而下取第一组。第二步的反应类型只看原始第 2、3 格的形态,换位置会改变整瓶结果;每瓶各扣三格各 1 件,一轮 16 电、隔夜出货。'
    source: '据 AgriPerfumeRules.cs:107-127,129-200,202-214;AgriPerfumeManualText.cs:40,48;AgriPerfumeMachines.cs:117,127,164-173'
  - type: 'perfume'
    text: '香气是花朵 3、蜜甜 1、木质 1。和精华同排时按表自上而下:对方带青草先走第 1 组(花朵＋青草→果实),否则带辛辣走第 2 组(花朵＋辛辣→蜜甜),都不带才轮到第 5 组(蜜甜＋木质→烟熏),把蜜甜与木质各扣 1 换成烟熏 1;把这两味精加工到 0,第 5 组就不再触发。'
    source: '据 AgriPerfumeCatalog.cs:28;AgriPerfumeRules.cs:65-73,179-193;AgriPerfumeManualText.cs:50,52'
  - type: 'scent-refine'
    text: '在润化机开精加工,每份花 10 mL 碱液,可把花朵、蜜甜或木质升一级或降一级;至少要留一种香气,碱液不足会停机并保留原料与进度,不会拿普通货顶上。'
    source: '据 AgriPerfumeProcessor.cs:260,302-315;AgriPerfumeRules.cs:242-265'
sources:
  - source: '润化机压制'
    detail: '磁流花投进润化机,小/普通/大株分别记 5/10/20 点进度,凑满 100 点出一份,不耗电;普通工艺不碰液体,开精加工才每份扣 10 mL 碱液,余量留在机器上,清空设备会丢弃进度。（据 AgriPerfumeMachines.cs:224,227;AgriPerfumeProcessor.cs:260,302-315,328-343,425-431;AgriPerfumeRules.cs:102-105）'
  - source: '磁流花来源'
    detail: '由磁流花种子在水培装置种出,单轮基础产量 4,每轮耗水 75、养分 160(范围 75)、矿物质 45;非多年生,收获固定返 1 颗种子,另有 9% 概率多返 1 颗;满溢的磁流花不能做香料。（据 AgriNextCatalog.cs:99-118,355-364;AgriSeedPropagationRules.cs:15;AgriPerfumeItems.cs:263-267）'
    probability: '9%'
related:
  - 'magnet_flower'
  - 'magnet_flower_s'
  - 'magnet_flower_l'
  - 'magnet_flower_seed'
  - 'agri_scent_magnet_flower_powder'
  - 'agri_scent_magnet_flower_essence'
  - 'agri_scent_softener'
notes: '价格 30,占 2×2 格,品类材料(据 AgriPerfumeItems.cs:74-77)。磁流花三态齐全,只有油膏能自己凑出蜜甜＋木质这一组,想保留木质与蜜甜就别和精华同排(据 AgriPerfumeRules.cs:65-73)。彩霞·青穗要花朵、蜜甜、木质三味齐上,本件正好是少见的天然三味料(据 AgriPerfumeRules.cs:56)。'
---
