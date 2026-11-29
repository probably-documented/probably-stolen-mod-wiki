---
item_id: 'gsx_holo_sight'
mod: 'gunsmith_expansion'
usage:
  - type: 'drag-target'
    text: '装进导轨槽：外形 +10、精度 +30，其它四项不变；所有带导轨的枪都能装。'
    source: '据 GunMods.cs:48、GunMods.cs:65-104'
  - type: 'limit'
    text: '全 mod 唯一没有导轨槽的枪是远瞻（NO_RAIL 名单里只有它），它装不上；其余枪的导轨槽都收。'
    source: '据 Guns.cs:63、Guns.cs:141、Guns.cs:180-183'
  - type: 'sell'
    text: '未安装时可用螺丝刀拆解回收：按价值 90 的 40% 结算，返 1 个枪械零件加 1 块废金属。'
    source: '据 Salvage.cs:31-65'
sources:
  - source: '维克丝军械库'
    detail: '0 级货，标价 125；不需要合同，每晚挂 1 个。（据 NightShop.cs:64、NightShop.cs:550-609）'
  - source: '零件箱'
    detail: '常见配件表里权重 10，该表总权重 117；稀有表里没有它。（据 Crates.cs:30-53、Crates.cs:318-330）'
    probability: '常见 10/117'
  - source: '地下枪匠开局'
    detail: '选这个开局时后柜台直接给 1 件，和枪口制退器、斜握把、抛光套筒一起。（据 Perks.cs:69-73）'
related:
  - 'gsx_scope_2x'
  - 'gsx_tactical_light'
  - 'gsx_carbine'
  - 'gsx_crate_parts'
notes: '价格 90、占 1×1；GUN_MOD 导轨件（据 GunMods.cs:48、GunMods.cs:65-104）。装上去按枪型画在套筒或机匣顶部（据 Overlays.cs:27-28）。'
---
