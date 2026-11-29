---
item_id: 'aq_marine_snail'
mod: 'native_aquaculture_expansion'
usage:
  - type: 'process'
    text: '放进循环水养殖缸或高压舱的水箱格当生态材料，一只加 4 点生态活力，活力影响鱼的生长与繁殖；同类材料只算一份，完全腐烂的放不进去'
    source: '据 TankEcology.cs:55,218-228;EcologyRules.cs:9'
  - type: 'sell'
    text: '基础价 12，可按家庭用品出售'
    source: '据 ExtensionItemDirectory.cs:28,34-42'
  - type: 'limit'
    text: '带新鲜度，返航时普通活鱼箱扣 2 点、保压箱扣 1 点；不能像完整海贝那样开壳，也不是食材'
    source: '据 DailyTransport.cs:59-70;ExtensionItemDirectory.cs:48-55'
sources:
  - source: '浅水钓点'
    detail: '浅水抛竿掷点 93 到 97 出活海螺（约 5%），和完整海贝、珊瑚、海藻、废弃物同池，深海钓点不出它；据 FishingLoot.cs:25-49'
    probability: '5%'
related:
  - 'aq_sea_clam'
  - 'aq_coral'
  - 'aq_seaweed'
  - 'aq_live_box'
notes: '价格 12，占 1×1 格；注册时带 AQ_SEA_LOOT_TAG 与 AQ_ECO_MATERIAL_TAG，加载时补一次新鲜度，所以它能进活鱼箱，也能进缸当生态材料（据 ExtensionItemDirectory.cs:44-68;ItemFootprints.cs:41-46）。'
---
