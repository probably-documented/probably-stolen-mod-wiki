---
item_id: 'acid_pod_l'
mod: agri_expansion
title: ''
usage:
  - type: 'chemistry'
    text: '带酸性植物基因,放进搅拌机可搅出含酸液体;这件大型规格每级基因出 15 mL 酸(小型 5、普通 10),其余主要是水和植物质,按规格加五成,不是纯酸,可继续分离'
    source: '据 AgriCropHandbook.cs:39(酸囊果页);AgriNextEffects.cs:59-66;AgriNextItems.cs:71-78;AgriTraitDescriptions.cs:17-20'
  - type: 'scent'
    text: '香水线里放进干燥机出酸囊果粉末、放进萃取机出酸囊果精华,没有油膏;这件大株记 20 点,凑够 100 点出一份,余量留到下次,不同品种分别记账'
    source: '据 AgriPerfumeCatalog.cs:30-31;AgriPerfumeManualText.cs:40'
  - type: 'scent-refine'
    text: '它的酸液是萃取机精加工精华的耗材:每份精华用 10 mL 酸液去掉一种指定香气,且至少要留一种味道;酸液不足时机器停机,不会拿普通货充数'
    source: '据 AgriPerfumeManualText.cs:40'
sources:
  - source: '水培收获'
    detail: '由酸囊果种子在水培装置种出,单轮基础产量 4,每轮耗水 100、养分 250(范围 50)、矿物质 60;大规格要靠更健康的植株才分得到,水培品质修正也参与分档（据 AgriNextCatalog.cs:121-137,355-364）'
  - source: '种子'
    detail: '种子在解锁退休农夫后由商人直售,种子价 44;非多年生,收获固定返 1 颗,另有基础概率改返 2 颗（据 AgriNextItems.cs:114-124;AgriNextCatalog.cs:126;AgriSeedPropagation.cs:57-75;AgriSeedPropagationRules.cs:16）'
    probability: '10%'
related:
  - 'acid_pod_s'
  - 'acid_pod'
  - 'acid_pod_seed'
  - 'agri_scent_acid_pod_powder'
  - 'agri_scent_acid_pod_essence'
notes: '价格 39(小 13、普通 26),占 2×2 格;酸囊果只有小、普通、大三档,数据里没有巨大规格。初始基因酸性植物Ⅰ、丰产Ⅰ、脆弱Ⅰ;切开后不宜久放,大果更该尽快处理。'
---
