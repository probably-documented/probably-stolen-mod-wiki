---
item_id: 'aq_coral'
mod: 'native_aquaculture_expansion'
usage:
  - type: 'use'
    text: '放进养殖缸的水舱当作生态材料, 每缸 +6 点活力; 同一缸里同种材料只算一份, 堆两株珊瑚不会翻倍'
    source: '据 TankEcology.cs:55、TankEcology.cs:218-225'
  - type: 'use'
    text: '普通养殖缸和高压深水养殖舱都收生态材料, 珊瑚不受压力条件限制; 活力高到 80 以上时成长 ×1.25、繁殖概率再加 25%'
    source: '据 TankEcology.cs:218-225、EcologyRules.cs:29-53'
  - type: 'sell'
    text: '也能直接按基础价 22 卖掉, 是浅水钓点最常见的纯素材收获'
    source: '据 ExtensionItemDirectory.cs:26、FishingLoot.cs:37-39'
sources:
  - source: '浅水钓点'
    detail: '抛竿掷 0-99, 落在 80-86 时拿到珊瑚; 需要便携钓竿与有空位的活鱼箱随身. (据 FishingLoot.cs:37-39、FishingRules.cs:19-26)'
    probability: '7%'
  - source: '水产供货商'
    detail: '生态批次(第 4、10、16……天那次来访)的货单里有珊瑚, 同批还有海藻、完整海贝与循环水养殖系统. (据 AquacultureSupplier.cs:36-38)'
related:
  - 'aq_seaweed'
  - 'aq_sea_clam'
  - 'aq_marine_snail'
  - 'aq_vent_mineral'
  - 'aq_pressure_chamber'
notes: '基础价 22, 占地 2×2; 不带新鲜度标记, 不会像鱼卵、鱼尸那样按夜腐败. (据 ExtensionItemDirectory.cs:26、ItemFootprints.cs:52、Freshness.cs:139-174)'
---
