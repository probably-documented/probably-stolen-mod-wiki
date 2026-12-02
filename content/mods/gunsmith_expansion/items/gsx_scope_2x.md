---
item_id: 'gsx_scope_2x'
mod: 'gunsmith_expansion'
usage:
  - type: 'drag-target'
    text: '装进导轨槽：精度 +45、人机工效 −15，火力、风格、可靠性、后坐力控制不变；这是全 mod 精度加得最多的一件配件，代价是枪变笨重。'
    source: '据 GunsmithExpansion/GunMods.cs:49、GunMods.cs:65-104'
  - type: 'limit'
    text: '一把枪只有一条导轨：装上它就装不下全息瞄具，反之亦然；远瞻是唯一没有导轨槽的枪（NO_RAIL 名单里只有它），永远装不上。'
    source: '据 GunsmithExpansion/Guns.cs:63、Guns.cs:141、GunsmithExpansion/GunMods.cs:48-49'
  - type: 'sell'
    text: '散装放在柜台上卖给改装爱好者时会额外加价 10%（MOD_RANK 登记 1 级）；装到枪上就不再算散装配件，这项加价随之消失。'
    source: '据 GunsmithExpansion/Workshop.cs:136-146、Workshop.cs:488-513、Workshop.cs:377-396'
sources:
  - source: '维克丝的军械库'
    detail: '1 级货，签下合同 I 后挂板，标价 195；她的板子只卖不收。（据 NightShop.cs:70、NightShop.cs:577-609）'
  - source: '零件箱'
    detail: '常见配件表权重 4，该表总权重 117；开完 2 件常见件后还有 15% 概率再抽一次稀有表，那里权重 10、总权重 72。（据 Crates.cs:30-53、Crates.cs:55-66、Crates.cs:318-330）'
    probability: '常见 4/117；另有 15% 追加一次稀有 10/72'
related:
  - 'gsx_holo_sight'
  - 'gsx_carbine'
  - 'gsx_crate_parts'
notes: '价格 140、占 2×1；GUN_MOD 导轨件，无违禁（据 GunMods.cs:49）。数据里没有图标（icon 为空），贴图靠 Recipes/sprites.txt:1425 在运行时重建（据 data provenance、Recipes/sprites.txt:1425）。'
---
