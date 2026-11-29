---
item_id: 'aq_deep_rod'
mod: 'native_aquaculture_expansion'
usage:
  - type: 'use'
    text: '深海钓点的硬性装备之一: 出海判定要求携带带深海标记的钓竿与高级保压活鱼箱, 便携钓竿不能顶替; 初始耐久 90, 每次深海抛竿扣 3 点'
    source: '据 FishingRules.cs:19-31、ExtensionItemDirectory.cs:114-122'
  - type: 'use'
    text: '反过来也能用于浅水钓点, 那把每次只扣 1 点耐久, 一晚最多 3 次'
    source: '据 AquacultureHandbook.cs:215、FishingRules.cs:5-7、FishingLocations.cs:63-65'
  - type: 'use'
    text: '一晚的收获上限由钓点决定(3 次), 90 点耐久可以撑 30 次深海抛竿, 也就是 10 个钓点'
    source: '据 ExtensionItemDirectory.cs:121、FishingLocations.cs:63-65'
sources:
  - source: '水产供货商'
    detail: '只在解锁原版水产养殖 II 后的高级批次(第三批, 第 7、16、25……天那次来访)出售; 未解锁 II 时轮换里没有这一批. (据 AquacultureSupplier.cs:27-41、FishingRules.cs:19-26)'
related:
  - 'aq_fishing_rod'
  - 'aq_pressure_live_box'
  - 'aq_abyss_eel'
  - 'aq_aquaculture_handbook'
notes: '基础价 320, 占地 5×1, 初始耐久 90(便携钓竿为 30); 深海鱼获里热泉鲟鱼与深渊鳗鱼都只能从深海钓点拿到. (据 ExtensionItemDirectory.cs:114-121、ItemFootprints.cs:17)'
---
