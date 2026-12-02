---
item_id: 'agri_scent_dryland_thorn_powder'
mod: agri_expansion
title: ''
usage:
  - type: 'perfume'
    text: '调香机里的 A 形态(粉末)。两份粉末同排是 AA 无反应,同味取较高等级;与油膏同排是 AB 中和,同味取差值;与精华同排是 AC 衬托,最弱减 1、最强加 1。第二步的反应类型只看原始第 2、3 格的形态;每瓶各扣三格各 1 件,一轮 16 电、隔夜出货,每排 1 瓶。'
    source: '据 AgriPerfumeRules.cs:107-127,129-200,202-214;AgriPerfumeManualText.cs:40,48;AgriPerfumeMachines.cs:117,127,164-173'
  - type: 'perfume'
    text: '香气是木质 3、烟熏 1。干木香水的验收线是木质 3、烟熏 2,本件只差 1 点烟熏;荒行(青草3/木质3/烟熏2)、暗流(果实2/木质3/烟熏3)、彩霞·锻火与彩霞·锈迹也都同时要木质与烟熏。粉末不参与融合。'
    source: '据 AgriPerfumeCatalog.cs:36;AgriPerfumeRules.cs:39,51,54,59,61,65-73'
  - type: 'stack'
    text: '干燥机没有精加工,同批粉末香气档案一致,可以叠成一摞;叠放只比香气编码与精加工标记,和别的形态混放不行。'
    source: '据 AgriPerfumeItems.cs:79,105-118;AgriPerfumeProcessor.cs:40-50'
sources:
  - source: '干燥机压制'
    detail: '旱地荆藤投进干燥机,小/普通/大/巨大株分别记 5/10/20/30 点进度,凑满 100 点出一份,不耗电;余量留在机器上,清空设备会丢弃未完成进度,不同品种分开记账。（据 AgriPerfumeMachines.cs:224,226;AgriPerfumeProcessor.cs:260,299,328-343,425-431;AgriPerfumeRules.cs:102-105）'
  - source: '旱地荆藤来源'
    detail: '由旱地荆藤种子在水培装置种出,单轮基础产量 5,每轮耗水 40、养分 100(范围 125)、矿物质 30;非多年生,收获固定返 1 颗种子,另有 20% 概率多返 1 颗;四档规格齐全,栽培还会带来 0.2 的污染系数。（据 AgriNextCatalog.cs:182-203,335-338,355-364;AgriSeedPropagationRules.cs:19）'
    probability: '20%'
related:
  - 'dryland_thorn'
  - 'dryland_thorn_s'
  - 'dryland_thorn_l'
  - 'dryland_thorn_xl'
  - 'dryland_thorn_seed'
  - 'agri_scent_dryland_thorn_paste'
  - 'agri_scent_dryer'
notes: '价格 30,占 2×2 格,品类材料(据 AgriPerfumeItems.cs:74-77)。旱地荆藤只有粉末与油膏两态,没有精华(据 AgriPerfumeCatalog.cs:36-37)。它本身是可食用根块(每份热量 450),初始带耐旱Ⅲ、强健Ⅱ与难以下咽Ⅱ、营养贫乏Ⅰ,压成香料等于放弃食用与饲喂(据 AgriNextCatalog.cs:182-203)。'
---
