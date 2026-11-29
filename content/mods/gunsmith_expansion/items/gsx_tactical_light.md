---
item_id: 'gsx_tactical_light'
mod: 'gunsmith_expansion'
usage:
  - type: 'drag-target'
    text: '拖进枪的下挂槽：外形 +15、人机 +10、精度 +15，火力、可靠性与后坐力不变；本 mod 只有“大黄蜂”、“炸鸡”和 Malorian 自带上挂件、把槽位关死，其余 10 把枪的下挂槽都收它。'
    source: '据 GunMods.cs:53、GunMods.cs:65-104；Guns.cs:55、Guns.cs:130-133、Guns.cs:193-197'
  - type: 'use'
    text: '装上后按枪型画在枪身的下挂位置（tac_light 锚点）；同一把枪还挂着刺刀时换用带刺刀的专用贴图，这套图只给冲锋枪、霰弹枪与远瞻各画了一张。'
    source: '据 Overlays.cs:51-53、Overlays.cs:248-270'
  - type: 'sell'
    text: '不在枪上时能用螺丝刀拆解回收：按价值 75 的 40% 折成 30 点，返 1 个枪械零件；余下 5 点不够再折一块废金属。'
    source: '据 Salvage.cs:31-65'
sources:
  - source: '维克丝军械库'
    detail: '库存等级 0 的货，标价 105；不需要合同，每晚挂 1 个。（据 NightShop.cs:67、NightShop.cs:550-609）'
  - source: '零件箱'
    detail: '常见配件表里权重 10，该表总权重 117；稀有表里没有它。（据 Crates.cs:30-53、Crates.cs:318-330）'
    probability: '常见 10/117'
related:
  - 'gsx_angled_grip'
  - 'gsx_holo_sight'
  - 'gsx_bayonet'
  - 'gsx_crate_parts'
notes: '价格 75、占 1×1；GUN_MOD，下挂槽（据 GunMods.cs:53、GunMods.cs:65-104）。六项加成另登记一份 30% 的基础值（据 GunMods.cs:96、GunMods.cs:113-116）。'
---
