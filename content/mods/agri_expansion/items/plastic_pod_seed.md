---
item_id: 'plastic_pod_seed'
mod: agri_expansion
title: ''
usage:
  - type: 'plant'
    text: '放进水培装置的种子位后按 32 点生长进度成熟,单轮产量 8;每轮耗水 85、养分 260(范围 75)、矿物质 70。塑脂荚只有小、普通、大三档,长得慢但一茬收得多'
    source: '据 AgriNextCatalog.cs:227-243;AgriNextCatalog.cs:319-364;AgriNextItems.cs:21-24'
  - type: 'print'
    text: '收获物带聚塑基因:普通规格每级给 100 点塑脂,小型减半、大型加五成;在纤维加工机选「塑脂成型」,放原料和电池过夜,每 300 点制 1 份 3D 打印耗材,余量保留,基础耗电 10'
    source: '据 AgriNextEffects.cs:77-90;AgriTraitDescriptions.cs:22-24;AgriPlasticProduction.cs:24-150;AgriPlasticRules.cs:8-42;AgriCropHandbook.cs:40'
  - type: 'scent'
    text: '香水线里塑脂荚只能做油膏,没有粉末和精华;按小/普通/大计 5/10/20 点,凑够 100 点出一份'
    source: '据 AgriPerfumeCatalog.cs:40;AgriPerfumeManualText.cs:40'
sources:
  - source: '退休农夫直售'
    detail: '解锁水培(退休农夫)后,11 种新作物的种子一起进入商人的直售货单(据 AgriNextItems.cs:114-124)'
  - source: '水培掉落表'
    detail: '掉落表 agri_seeds 收录 12 种种子的等权条目(权重各 10),塑脂荚种子是其中之一(据 LootTables/agri_seeds.json)'
  - source: '埃诺莉来访货单'
    detail: '埃诺莉的货单从 23 种种子里按访问次数轮换,每次备 8 到 15 个(据 AgriEleanorStockRules.cs:10-15,50-53)'
  - source: '收获增殖'
    detail: '非多年生,每次收获固定返 1 颗种子;命中增殖时改返 2 颗,仍受返种基因影响(据 AgriSeedPropagation.cs:57-75;AgriSeedPropagationRules.cs:21,37-53)'
    probability: '7%'
related:
  - 'plastic_pod'
  - 'plastic_pod_s'
  - 'plastic_pod_l'
  - 'agri_fiber_processor'
  - 'agri_scent_plastic_pod_paste'
notes: '种子价格 35,占 1×1 格。作物初始基因聚塑Ⅰ、生长缓慢Ⅰ;产物基础价只有 3,价值主要在塑脂点,300 点换 1 份打印耗材。'
---
