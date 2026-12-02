---
item_id: 'acid_pod_seed'
mod: agri_expansion
title: ''
usage:
  - type: 'plant'
    text: '放进水培装置的种子位后按 32 点生长进度成熟,单轮产量 4;每轮耗水 100、养分 250(范围 50)、矿物质 60。酸囊果只有小、普通、大三档'
    source: '据 AgriNextCatalog.cs:121-137;AgriNextCatalog.cs:319-364;AgriNextItems.cs:21-24'
  - type: 'chemistry'
    text: '酸囊果带酸性植物基因,搅拌后每级基因在普通规格给 10 mL 酸液,小型减半、大型加五成;酸性植物与碱性植物互斥,所得液体主要仍是水和植物质,不是纯酸'
    source: '据 AgriNextEffects.cs:59-66;AgriTraitDescriptions.cs:17-20;AgriCropHandbook.cs:39'
  - type: 'scent'
    text: '在萃取机里精加工精华时每份耗 10 mL 酸液,去掉一种指定香气,但至少要留一种;酸囊果本身可做粉末或精华,没有油膏'
    source: '据 AgriPerfumeManualText.cs:40;AgriPerfumeProcessor.cs:306-313;AgriPerfumeCatalog.cs:30-31'
sources:
  - source: '退休农夫直售'
    detail: '解锁水培(退休农夫)后,11 种新作物的种子一起进入商人的直售货单(据 AgriNextItems.cs:114-124)'
  - source: '水培掉落表'
    detail: '掉落表 agri_seeds 收录 12 种种子的等权条目(权重各 10),酸囊果种子是其中之一(据 LootTables/agri_seeds.json)'
  - source: '埃诺莉来访货单'
    detail: '埃诺莉的货单从 23 种种子里按访问次数轮换,每次备 8 到 15 个(据 AgriEleanorStockRules.cs:10-15,50-53)'
  - source: '收获增殖'
    detail: '非多年生,每次收获固定返 1 颗种子;命中增殖时改返 2 颗,仍受返种基因影响(据 AgriSeedPropagation.cs:57-75;AgriSeedPropagationRules.cs:16,37-53)'
    probability: '10%'
related:
  - 'acid_pod'
  - 'acid_pod_s'
  - 'acid_pod_l'
  - 'alkali_plant_seed'
  - 'agri_scent_acid_pod_powder'
  - 'agri_scent_acid_pod_essence'
notes: '种子价格 44,占 1×1 格。作物初始基因酸性植物Ⅰ、丰产Ⅰ、脆弱Ⅰ,产物带化学用品品类。'
---
