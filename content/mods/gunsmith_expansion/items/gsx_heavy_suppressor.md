---
item_id: 'gsx_heavy_suppressor'
mod: 'gunsmith_expansion'
usage:
  - type: 'drag-target'
    text: '装进枪管槽（消音器型）：火力 −5、外形 +40、后坐力控制 +30、人机工效 −10，其它两项不变；装好后枪声被压低。'
    source: '据 GunMods.cs:51、GunMods.cs:65-104'
  - type: 'limit'
    text: '三把左轮（打桩机、极光、斗牛犬）的枪管槽直接拒收带 MOD_SUPPRESSOR_TAG 的件，它装不上左轮；没有枪管槽的枪也吃不到。'
    source: '据 Guns.cs:53、Guns.cs:124-128、Guns.cs:189-192'
  - type: 'craft'
    text: '3D 打印路线：用重消音器芯片（gsx_modchip_heavy_suppressor），每轮吃 5 块废金属、花 30 点进度出 1 件；这张芯片要求打印机带金属打印模组。'
    source: '据 Production.cs:98-106、Production.cs:127-145'
  - type: 'sell'
    text: '从枪上卸下后可用螺丝刀拆解回收：按价值 160 的 40% 结算，返 2 个枪械零件加 1 块废金属。'
    source: '据 Salvage.cs:31-65'
sources:
  - source: '维克丝军械库'
    detail: '1 级货，标价 225；到货等级够了就挂板，不需要合同。（据 NightShop.cs:71、NightShop.cs:550-609）'
  - source: '零件箱'
    detail: 'gsx_crate_parts 每次开箱抽 2 件常见配件、15% 再抽 1 件稀有配件；重消音器在常见表里权重 3（该表总权重 117），在稀有表里权重 10（总权重 72）。（据 Crates.cs:30-66、Crates.cs:318-330）'
    probability: '常见 3/117；稀有 10/72'
related:
  - 'gsx_hand_cannon'
  - 'gsx_muzzle_brake'
  - 'gsx_modchip_heavy_suppressor'
  - 'gsx_crate_parts'
notes: '价格 160、占 4×1；GUN_MOD，枪管槽（消音器），装上后按枪型画在枪口（据 GunMods.cs:51、Overlays.cs:39-40）。枪械调校师会把它登记成一档溢价货（1 级，基础价值的 10%）（据 Workshop.cs:136-146、Workshop.cs:488-513）。'
---
