---
item_id: 'gsx_bayonet'
mod: 'gunsmith_expansion'
usage:
  - type: 'drag-target'
    text: '装进长枪枪口下方：火力 +10、外形 +30、人机 −15；只适配冲锋枪、霰弹枪与远瞻，别的枪的枪管槽不收它。'
    source: '据 GunMods.cs:61、GunMods.cs:65-104；Guns.cs:55'
  - type: 'sell'
    text: '同时带 WEAPON 与 MELEE_WEAPON 类型，可以当近战武器卖给收刀械的顾客，不必先装到枪上。'
    source: '据 GunMods.cs:106-111'
  - type: 'sell'
    text: '未安装时用螺丝刀拆解，按价值的 40% 返还 1 个枪械零件加 1 块废金属，总量压在价值的 67% 以内。'
    source: '据 Salvage.cs:31-65'
  - type: 'limit'
    text: '没有附件芯片，3D 打印机做不出来，只能靠军械库进货或开零件箱。'
    source: '据 Production.cs:42-107、NightShop.cs:75'
sources:
  - source: '维克丝军械库'
    detail: '库存等级 2，要合同 II 与对应资格，标价 155（据 NightShop.cs:75、NightShop.cs:580-586）。'
  - source: '零件箱'
    detail: 'gsx_crate_parts 每次开箱抽 2 件常见配件，刺刀在常见表里权重 3（该表总权重 117），不在稀有表里（据 Crates.cs:30-53、Crates.cs:318-330）。'
    probability: '每次配件抽取 3/117'
related:
  - 'gsx_angled_grip'
  - 'gsx_muzzle_brake'
  - 'gsx_carbine'
  - 'gsx_crate_parts'
notes: '单价 110、占 4×1；GUN_MOD + WEAPON + MELEE_WEAPON，装在枪管槽；装上后按补偿器的位置画在枪口（据 Overlays.cs:68-69）。六项加成另登记一份 30% 的基础值（据 GunMods.cs:96、GunMods.cs:113-116）。'
---
