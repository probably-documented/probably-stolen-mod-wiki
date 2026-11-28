---
item_id: 'alkali_plant_s'
mod: agri_expansion
title: ''
usage:
  - type: 'chemistry'
    text: '带碱性植物基因,放进搅拌机可搅出含碱液体;这件小型规格每级基因只出 5 mL 碱(普通 10、大型 15),其余主要是水和植物质,按规格同样减半,不是纯碱,与酸液混合会发生反应'
    source: '据 AgriCropHandbook.cs:39(碱蓬页);AgriNextEffects.cs:68-75;AgriNextItems.cs:71-78;AgriTraitDescriptions.cs:17-20'
  - type: 'scent'
    text: '香水线里放进干燥机出碱蓬粉末、放进萃取机出碱蓬精华,没有油膏;这件小株记 5 点,凑够 100 点才出一份,余量留到下次,不同品种分别记账'
    source: '据 AgriPerfumeCatalog.cs:32-33;AgriPerfumeManualText.cs:40'
  - type: 'scent-refine'
    text: '它的碱液是润化机精加工油膏的耗材:每份油膏用 10 mL 碱液,可把指定香气升或降一级;普通工艺不耗碱液,保留原香'
    source: '据 AgriPerfumeManualText.cs:40'
sources:
  - source: '水培收获'
    detail: '由碱蓬种子在水培装置种出,单轮基础产量 3,每轮耗水 70、养分 140(范围 100)、矿物质 40;收获按植株健康分档,健康越好越容易出大规格（据 AgriNextCatalog.cs:139-157,355-364）'
  - source: '种子'
    detail: '种子在解锁退休农夫后由商人直售,种子价 42;非多年生,收获固定返 1 颗,另有基础概率改返 2 颗（据 AgriNextItems.cs:114-124;AgriNextCatalog.cs:146;AgriSeedPropagation.cs:57-75;AgriSeedPropagationRules.cs:17）'
    probability: '13%'
related:
  - 'alkali_plant'
  - 'alkali_plant_l'
  - 'alkali_plant_seed'
  - 'agri_scent_alkali_plant_powder'
  - 'agri_scent_alkali_plant_essence'
notes: '价格 13(普通 26、大 39),占 1×1 格;碱蓬只有小、普通、大三档。初始基因碱性植物Ⅰ、耐旱Ⅱ、强健Ⅰ、生长缓慢Ⅰ;植物定义里另带 0.35 的污染参数,具体影响待补充,与酸性植物基因互斥。'
---
