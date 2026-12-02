---
item_id: 'aq_vent_mineral'
mod: 'native_aquaculture_expansion'
usage:
  - type: 'use'
    text: '放进高压深水养殖舱当生态材料, 每舱 +8 点活力, 是单件最高的一份; 同舱只算一块'
    source: '据 TankEcology.cs:218-225'
  - type: 'limit'
    text: '加成只在加压舱内生效, 放进普通养殖缸不产生活力, 因为公式要求舱体处于高压状态'
    source: '据 TankEcology.cs:220-225'
  - type: 'sell'
    text: '按基础价 65 卖掉; 供货商的轮换货单里没有它, 想要只能自己下深海钓'
    source: '据 ExtensionItemDirectory.cs:29、AquacultureSupplier.cs:24-37'
sources:
  - source: '深海钓点'
    detail: '抛竿掷 0-99, 落在 75-99 时拿到热泉矿石; 要带重型深海钓竿和高级保压活鱼箱, 每次抛竿耗 3 点耐久, 每个钓点每晚最多 3 次. (据 FishingLoot.cs:13-24、FishingRules.cs:14-22、FishingLocations.cs:11)'
    probability: '25%'
related:
  - 'aq_pressure_chamber'
  - 'aq_deep_rod'
  - 'aq_pressure_live_box'
  - 'aq_pressure_sturgeon'
  - 'aq_abyss_eel'
  - 'aq_coral'
notes: '基础价 65, 占地 2×2; 不带新鲜度标记, 不会按夜腐败; 生态加成合计封顶 20 点, 也带打捞物标签, 可以装进活鱼箱带回. (据 ExtensionItemDirectory.cs:29、ItemFootprints.cs:51-54、TankEcology.cs:223-225)'
---
