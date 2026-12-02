---
item_id: 'gsx_crate_parts'
mod: 'gunsmith_expansion'
usage:
  - type: 'use'
    text: '激活开箱，必得 2 个常见配件（mod 配件或原版瞄具、激光、补偿器等），另有 15% 概率再给 1 个稀有配件'
    source: '据 GunsmithExpansion/Crates.cs:30-66、318-330'
  - type: 'limit'
    text: '放不下时箱子保留、内容不丢；只有已拥有的箱子能开'
    source: '据 GunsmithExpansion/Crates.cs:134-139、183-196'
  - type: 'sell'
    text: '维克丝的板子上标价 250 信用点，0 级货，不需要合同'
    source: '据 GunsmithExpansion/NightShop.cs:60、577-605'
sources:
  - source: '维克丝军械库'
    detail: '夜间军火铺的货架，0 级货，每晚挂 1 个，标价 250 信用点'
    probability: '每次到店 1 个（据 GunsmithExpansion/NightShop.cs:60、577-605）'
  - source: '专长「慷慨的供货商」'
    detail: '选了这个开局专长，每天早上 20% 概率在后柜台留 1 个零件箱'
    probability: '每天 20%（据 GunsmithExpansion/Perks.cs:36、148-152）'
related:
  - 'gsx_holo_sight'
  - 'gsx_heavy_suppressor'
  - 'gsx_scope_2x'
  - 'gsx_crate_ammo'
  - 'gsx_crate_collector'
notes: '价值 180，占地 4×3；2 个常见配件从 21 项里抽、稀有配件从 9 项里抽，两表都含原版配件（据 GunsmithExpansion/Crates.cs:30-66、318-330）。'
---
