---
item_id: 'aq_pressure_chamber'
mod: 'native_aquaculture_expansion'
usage:
  - type: 'use'
    text: '养深水鱼的专用舱：水箱、滤水器、饲料分配器的用法和循环水养殖系统一样，水箱默认 10×6 格，可用升级部件扩容；浅水鱼放进来会因压力不匹配每夜掉 20% 最大健康'
    source: '据 PressureChamber.cs:74-83;EcologyRules.cs:9,60-63'
  - type: 'process'
    text: '冷却剂槽只收养殖舱冷却剂：舱内有活体且当晚供电时消耗 1 剂，一瓶 5 剂；空舱或断电不消耗，缺冷却剂时每夜额外掉 15% 最大健康'
    source: '据 PressureChamber.cs:26,85-137;ExtensionItemDirectory.cs:78-85;TankEcology.cs:150-168;EcologyRules.cs:60-63'
  - type: 'limit'
    text: '基础耗电 12，装升级部件后以设备面板显示为准；断电时供电项从 +10 变成 -30，再叠上缺水和污染，鱼很快就会顶不住'
    source: '据 PressureChamber.cs:24,37;EcologyRules.cs:9'
sources:
  - source: '水产供货商高级批次'
    detail: '要解锁水产养殖 II 才会出现在货单，和高级保压活鱼箱、重型深海钓竿同批，约每 9 天轮一次（第 7、16、25……天）；出货时附带一只原版水箱 ras_water_tank，买回来就能装水；据 AquacultureSupplier.cs:29,40,90-105;PressureChamber.cs:49-62'
    probability: '每次来访 1 件'
related:
  - 'aq_coolant'
  - 'aq_pressure_sturgeon'
  - 'aq_abyss_eel'
  - 'aq_pressure_live_box'
  - 'aq_aquaculture_handbook'
notes: '价格 950，占 5×4 格；带 AQ_PRESSURE_CHAMBER_TAG 与循环水系统的 RAS 标签，生态面板会多显示冷却剂余量，但它不是普通养殖缸，浅水鱼在里面会持续掉血（据 PressureChamber.cs:12-46;ItemFootprints.cs:32-35;TankEcology.cs:74-90）。'
---
