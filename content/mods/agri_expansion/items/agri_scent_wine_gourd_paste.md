---
item_id: 'agri_scent_wine_gourd_paste'
mod: agri_expansion
title: ''
usage:
  - type: 'perfume'
    text: '调香机里的 B 形态(油膏)。与另一份油膏同排是 BB 叠加,共有香气等级相加;与粉末同排是 AB 中和,同味取差值;与精华同排是 BC 融合,按融合表自上而下取第一组。第二步只看原始第 2、3 格的形态;每瓶各扣三格各 1 件,一轮 16 电、隔夜出货。'
    source: '据 AgriPerfumeRules.cs:107-127,129-200,202-214;AgriPerfumeManualText.cs:40,48;AgriPerfumeMachines.cs:117,127,164-173'
  - type: 'perfume'
    text: '香气是果实 2、木质 2、烟熏 1。和精华同排按表自上而下:对方同时带花朵与青草先走第 1 组(花朵＋青草→果实),带青草走第 3 组(青草＋烟熏→木质),都不带才走第 4 组(果实＋木质→花朵),扣 2 点把果实与木质换成花朵 2;烟熏被精加工抹到 0 后,第 3 组就不再触发。'
    source: '据 AgriPerfumeCatalog.cs:38;AgriPerfumeRules.cs:65-73,179-193'
  - type: 'perfume'
    text: '暗流的验收线是果实 2、木质 3、烟熏 3,它的三味正好都对得上,是少数自带烟熏的油膏;私藏、醉乡一类也要木质与烟熏。'
    source: '据 AgriPerfumeRules.cs:54,41,50'
  - type: 'scent-refine'
    text: '在润化机开精加工,每份花 10 mL 碱液,可把果实、木质或烟熏升一级或降一级;至少要留一种香气,碱液不足会停机并保留原料与进度。'
    source: '据 AgriPerfumeProcessor.cs:260,302-315;AgriPerfumeRules.cs:242-265'
sources:
  - source: '润化机压制'
    detail: '酒葫芦投进润化机,普通/大株分别记 10/20 点进度,凑满 100 点出一份,不耗电;普通工艺不碰液体,精加工才每份扣 10 mL 碱液,余量留在机器上。（据 AgriPerfumeMachines.cs:224,227;AgriPerfumeProcessor.cs:260,302-315,328-343;AgriPerfumeRules.cs:102-105）'
  - source: '酒葫芦来源'
    detail: '由酒葫芦种子在水培装置种出,单轮基础产量 3,每轮耗水 95、养分 200(范围 60)、矿物质 45;多年生,收后继续结果,不按次返种;只有普通与大两档,没有小、巨大。（据 AgriNextCatalog.cs:204-224,339-342,355-364;AgriSeedPropagationRules.cs:20）'
related:
  - 'wine_gourd'
  - 'wine_gourd_l'
  - 'wine_gourd_seed'
  - 'agri_scent_wine_gourd_essence'
  - 'agri_scent_softener'
notes: '价格 30,占 2×2 格,品类材料(据 AgriPerfumeItems.cs:74-77)。酒葫芦只有油膏与精华两态,没有粉末(据 AgriPerfumeCatalog.cs:38-39)。它本身带酒酿基因,是酿酒与酒精提取的原料,压成油膏等于放弃酿酒线(据 AgriCropHandbook.cs:40;AgriNextCatalog.cs:218-223)。'
---
