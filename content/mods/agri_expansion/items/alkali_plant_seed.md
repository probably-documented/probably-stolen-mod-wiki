---
item_id: 'alkali_plant_seed'
mod: agri_expansion
title: ''
usage:
  - type: 'plant'
    text: '放进水培装置的种子位后按 24 点生长进度成熟,单轮产量 3;每轮耗水 70、养分 140(范围 100)、矿物质 40。碱蓬只有小、普通、大三档,植物定义里另带 0.35 的污染参数'
    source: '据 AgriNextCatalog.cs:139-157,331-338;AgriNextCatalog.cs:319-364;AgriNextItems.cs:21-24'
  - type: 'chemistry'
    text: '碱蓬带碱性植物基因,搅拌后每级基因在普通规格给 10 mL 碱液,小型减半、大型加五成;与酸液混合会发生反应,所得液体不是纯碱'
    source: '据 AgriNextEffects.cs:68-75;AgriTraitDescriptions.cs:17-20;AgriCropHandbook.cs:39'
  - type: 'scent'
    text: '在润化机里精加工油膏时每份耗 10 mL 碱液,可把指定香气升或降一级;碱蓬本身可做粉末或精华,没有油膏'
    source: '据 AgriPerfumeManualText.cs:40;AgriPerfumeProcessor.cs:306-313;AgriPerfumeCatalog.cs:32-33'
sources:
  - source: '退休农夫直售'
    detail: '解锁水培(退休农夫)后,11 种新作物的种子一起进入商人的直售货单(据 AgriNextItems.cs:114-124)'
  - source: '水培掉落表'
    detail: '掉落表 agri_seeds 收录 12 种种子的等权条目(权重各 10),碱蓬种子是其中之一(据 LootTables/agri_seeds.json)'
  - source: '埃诺莉来访货单'
    detail: '埃诺莉的货单从 23 种种子里按访问次数轮换,每次备 8 到 15 个(据 AgriEleanorStockRules.cs:10-15,50-53)'
  - source: '收获增殖'
    detail: '非多年生,每次收获固定返 1 颗种子;命中增殖时改返 2 颗,仍受返种基因影响(据 AgriSeedPropagation.cs:57-75;AgriSeedPropagationRules.cs:17,37-53)'
    probability: '13%'
related:
  - 'alkali_plant'
  - 'alkali_plant_s'
  - 'alkali_plant_l'
  - 'acid_pod_seed'
  - 'agri_scent_alkali_plant_powder'
  - 'agri_scent_alkali_plant_essence'
notes: '种子价格 42,占 1×1 格。作物初始基因碱性植物Ⅰ、耐旱Ⅱ、强健Ⅰ、生长缓慢Ⅰ,产物带化学用品品类。0.35 的污染参数具体影响待补充。'
---
