---
item_id: 'aq_seaweed'
mod: 'native_aquaculture_expansion'
usage:
  - type: 'use'
    text: '放进养殖缸的水舱当生态材料, 每缸 +6 点活力, 等于一株珊瑚; 同缸同种只算一份, 多放的只占地方'
    source: '据 TankEcology.cs:53-57、TankEcology.cs:218-225'
  - type: 'use'
    text: '带打捞物标签, 能被活鱼运输箱或高级保压活鱼箱收进去, 和捕获物一起装箱带走'
    source: '据 ExtensionItemDirectory.cs:44-57、ExtensionItemDirectory.cs:150-154'
  - type: 'sell'
    text: '直接按基础价 9 卖掉; 它没有新鲜度标记, 放多久都不会烂'
    source: '据 ExtensionItemDirectory.cs:27、ExtensionItemDirectory.cs:44-56'
sources:
  - source: '浅水钓点'
    detail: '抛竿掷 0-99, 落在 87-92 时拿到海藻; 需要钓竿与有空位的活鱼箱随身. (据 FishingLoot.cs:41-43、FishingRules.cs:6-22)'
    probability: '6%'
  - source: '水产供货商'
    detail: '生态批次(第 4、10、16……天那次来访)的货单里有海藻, 同批还有循环水养殖系统、珊瑚、完整海贝和滤水器. (据 AquacultureSupplier.cs:9-20、AquacultureSupplier.cs:34-37)'
related:
  - 'aq_coral'
  - 'aq_sea_clam'
  - 'aq_marine_snail'
  - 'aq_vent_mineral'
  - 'aq_pressure_chamber'
notes: '基础价 9, 占地 1×2; 不带新鲜度标记, 不会按夜腐败; 生态判定按 id 去重, 一缸放几丛都只加 6 点. (据 ExtensionItemDirectory.cs:27、ItemFootprints.cs:47-50、TankEcology.cs:220-223)'
---
