---
item_id: 'agri_scent_dryland_thorn_paste'
mod: agri_expansion
title: ''
usage:
  - type: 'perfume'
    text: '调香机里的 B 形态(油膏)。与另一份油膏同排是 BB 叠加,共有香气等级相加;与粉末同排是 AB 中和,同味取差值;与精华同排是 BC 融合,按融合表自上而下取第一组。第二步只看原始第 2、3 格的形态;每瓶各扣三格各 1 件,一轮 16 电、隔夜出货。'
    source: '据 AgriPerfumeRules.cs:107-127,129-200,202-214;AgriPerfumeManualText.cs:40,48;AgriPerfumeMachines.cs:117,127,164-173'
  - type: 'perfume'
    text: '和精华同排按表自上而下:对方带花朵与青草先走第 1 组(花朵＋青草→果实),否则带青草走第 3 组(青草＋烟熏→木质),带果实走第 4 组(果实＋木质→花朵);一轮只融一组。'
    source: '据 AgriPerfumeRules.cs:65-73,179-193;AgriPerfumeManualText.cs:50,52'
  - type: 'perfume'
    text: '香气是木质 3、烟熏 2,正好等于干木香水的验收线(木质3/烟熏2);装瓶要三份材料,另外两格的形态与味道决定最后是否还停在这条线上。'
    source: '据 AgriPerfumeCatalog.cs:37;AgriPerfumeRules.cs:39,35-63'
  - type: 'scent-refine'
    text: '在润化机开精加工,每份花 10 mL 碱液,可把木质或烟熏升一级或降一级;把烟熏降到 0 就只剩木质 3,碱液不足会停机并保留原料与进度。'
    source: '据 AgriPerfumeProcessor.cs:260,302-315;AgriPerfumeRules.cs:242-265'
sources:
  - source: '润化机压制'
    detail: '旱地荆藤投进润化机,小/普通/大/巨大株分别记 5/10/20/30 点进度,凑满 100 点出一份,不耗电;普通工艺不碰液体,精加工才每份扣 10 mL 碱液,余量留在机器上。（据 AgriPerfumeMachines.cs:224,227;AgriPerfumeProcessor.cs:260,302-315,328-343;AgriPerfumeRules.cs:102-105）'
  - source: '旱地荆藤来源'
    detail: '由旱地荆藤种子在水培装置种出,单轮基础产量 5,每轮耗水 40、养分 100(范围 125)、矿物质 30;非多年生,收获固定返 1 颗种子,另有 20% 概率多返 1 颗;四档规格齐全,栽培还会带来 0.2 的污染系数。（据 AgriNextCatalog.cs:182-203,335-338,355-364;AgriSeedPropagationRules.cs:19）'
    probability: '20%'
related:
  - 'dryland_thorn'
  - 'dryland_thorn_s'
  - 'dryland_thorn_l'
  - 'dryland_thorn_xl'
  - 'dryland_thorn_seed'
  - 'agri_scent_dryland_thorn_powder'
  - 'agri_scent_softener'
notes: '价格 30,占 2×2 格,品类材料(据 AgriPerfumeItems.cs:74-77)。旱地荆藤只有粉末与油膏两态,没有精华(据 AgriPerfumeCatalog.cs:36-37)。木质 3 加烟熏 2 正好是干木的验收线,所以它在干木线上几乎没有容错余地:任何一格多带一味,就只能落到别的款或自调香水(据 AgriPerfumeRules.cs:39,216-240)。'
---
