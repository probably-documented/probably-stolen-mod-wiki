---
item_id: 'agri_scent_plastic_pod_paste'
mod: agri_expansion
title: ''
usage:
  - type: 'perfume'
    text: '调香机里的 B 形态(油膏)。与另一份油膏同排是 BB 叠加,共有香气等级相加;与粉末同排是 AB 中和,同味取差值;与精华同排是 BC 融合,按融合表自上而下取第一组。第二步只看原始第 2、3 格的形态;每瓶各扣三格各 1 件,一轮 16 电、隔夜出货。'
    source: '据 AgriPerfumeRules.cs:107-127,129-200,202-214;AgriPerfumeManualText.cs:40,48;AgriPerfumeMachines.cs:117,127,164-173'
  - type: 'perfume'
    text: '香气是蜜甜 1、木质 2、金属 1。和精华同排按表自上而下:对方带果实先走第 4 组(果实＋木质→花朵),否则轮到第 5 组(蜜甜＋木质→烟熏),扣 1 点变成烟熏 1、木质 1;三格里同时出现青草与烟熏时,第 3 组会抢在前面。'
    source: '据 AgriPerfumeCatalog.cs:40;AgriPerfumeRules.cs:65-73,179-193'
  - type: 'perfume'
    text: '金属这一味对铁痕、锁痕、彩霞·析晶、彩霞·望汐有用;木质则能垫私藏、醉乡、彩霞·青穗的底。'
    source: '据 AgriPerfumeRules.cs:53,48,60,58,41,50,56'
  - type: 'scent-refine'
    text: '在润化机开精加工,每份花 10 mL 碱液,可把蜜甜、木质或金属升一级或降一级;把蜜甜或木质降到 0 后第 5 组融合不再触发,碱液不足会停机并保留原料与进度。'
    source: '据 AgriPerfumeProcessor.cs:260,302-315;AgriPerfumeRules.cs:242-265'
sources:
  - source: '润化机压制'
    detail: '塑脂荚投进润化机,小/普通/大株分别记 5/10/20 点进度,凑满 100 点出一份,不耗电;普通工艺不碰液体,精加工才每份扣 10 mL 碱液,余量留在机器上。（据 AgriPerfumeMachines.cs:224,227;AgriPerfumeProcessor.cs:260,302-315,328-343;AgriPerfumeRules.cs:102-105）'
  - source: '塑脂荚来源'
    detail: '由塑脂荚种子在水培装置种出,单轮基础产量 8,每轮耗水 85、养分 260(范围 75)、矿物质 70;非多年生,收获固定返 1 颗种子,另有 7% 概率多返 1 颗;只有小/普通/大三档。（据 AgriNextCatalog.cs:225-244,355-364;AgriSeedPropagationRules.cs:21）'
    probability: '7%'
related:
  - 'plastic_pod'
  - 'plastic_pod_s'
  - 'plastic_pod_l'
  - 'plastic_pod_seed'
  - 'agri_scent_softener'
notes: '价格 30,占 2×2 格,品类材料(据 AgriPerfumeItems.cs:74-77)。塑脂荚只有油膏一态,没有粉末与精华(据 AgriPerfumeCatalog.cs:40)。它本身带聚塑基因,是 3D 打印耗材的原料,压成油膏等于放弃纤维加工那条线(据 AgriCropHandbook.cs:40;AgriNextCatalog.cs:242)。'
---
