---
item_id: 'aq_coolant'
mod: 'native_aquaculture_expansion'
usage:
  - type: 'use'
    text: '放进高压深水养殖舱的专用冷却剂槽; 每瓶 5 剂, 舱内有活体且设备通电时每晚扣 1 剂, 空舱或断电的那晚不扣'
    source: '据 PressureChamber.cs:26-27、PressureChamber.cs:85-101、ExtensionItemDirectory.cs:81'
  - type: 'use'
    text: '一剂用完后瓶子仍是同一件物品, 剩 0 剂时整瓶消失; 提示条与生态面板都会显示剩余剂数'
    source: '据 PressureChamber.cs:121-126、ModEntry.cs:123-126、TankEcology.cs:78-83'
  - type: 'limit'
    text: '高压舱带活体却没冷却剂的那一夜, 活力另有 -40, 舱内活鱼还要按最大健康的 15% 额外掉血'
    source: '据 EcologyRules.cs:18-21、EcologyRules.cs:60-62'
sources:
  - source: '水产供货商'
    detail: '解锁原版水产养殖 II 后随高级批次出售, 每次来访的货单里排两瓶; 未解锁 II 时不进货. (据 AquacultureSupplier.cs:57-60)'
related:
  - 'aq_pressure_chamber'
  - 'aq_pressure_sturgeon'
  - 'aq_abyss_eel'
  - 'aq_aquaculture_handbook'
notes: '基础价 24, 占地 2×2, 不可堆叠, 已用过的瓶子按剩余剂数单独计算; 冷却剂只服务高压舱, 普通养殖缸用不上. (据 ExtensionItemDirectory.cs:80-84、ItemFootprints.cs:52)'
---
