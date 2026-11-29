---
item_id: 'aq_pressure_sturgeon'
mod: 'native_aquaculture_expansion'
usage:
  - type: 'use'
    text: '只能养在高压深水养殖舱：它被判定为深海鱼，放进普通循环水缸时压力不匹配，活力 -60、每夜掉 20% 最大健康；舱内要同时备好水、电、饲料和冷却剂'
    source: '据 DeepSpeciesRegistry.cs:129-136;EcologyRules.cs:9,60-63'
  - type: 'process'
    text: '沿用原版鲟鱼的鱼卵与鱼苗标识，取卵和刀具处理按原版规则走，做出来的鱼子酱还能进腌制台精制成高级鱼子酱'
    source: '据 DeepSpeciesRegistry.cs:65-108,71-72;ProcessingJob.cs:108-117'
  - type: 'limit'
    text: '供货商不出售它：深海鱼在 MerchantPolicy 的禁售名单里，货单过滤后鱼苗和成鱼都不会出现，只能自己去深海钓'
    source: '据 DeepSpeciesRegistry.cs:9;AquacultureSupplier.cs:27-62'
sources:
  - source: '深海钓点'
    detail: '深海抛竿掷点 45 到 74 出热泉鲟鱼（30%），低于 45 是深渊鳗鱼，75 以上是热泉矿石；出海要水产养殖 II、重型深海钓竿和高级保压活鱼箱，钓竿耐久至少 3；据 FishingLoot.cs:13-24;FishingRules.cs:19-31'
    probability: '30%'
related:
  - 'aq_abyss_eel'
  - 'aq_pressure_chamber'
  - 'aq_deep_rod'
  - 'aq_quality_caviar'
  - 'aq_pressure_live_box'
notes: '价格待补充，数据里没有从源码解析出价值；它是原版鲟鱼模板改了 id、名称与贴图，物种标签写作 AQ_PRESSURE_STURGEON，风味是栖息在深海的鱼类，需要高压养殖环境（据 ExtensionItemDirectory.cs:175-189;DeepSpeciesRegistry.cs:5,15）。'
---
