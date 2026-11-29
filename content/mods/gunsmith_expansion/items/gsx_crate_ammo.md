---
item_id: 'gsx_crate_ammo'
mod: 'gunsmith_expansion'
usage:
  - type: 'use'
    text: '在物品上激活（双击）开箱，直接得到 4 到 6 发弹药，每发从 8 种里按权重抽：复装 .22 与复装 10 毫米各 30%、10 毫米钢芯 10%，原版小/重手枪弹各 10%、击穿弹各 4%、无致命弹 2%'
    source: '据 GunsmithExpansion/Crates.cs:18-28、307-316'
  - type: 'limit'
    text: '库存、后柜台、展示柜和外出背包都放不下时箱子不打开也不消失，只提示清理空间；只有已拥有的箱子能开'
    source: '据 GunsmithExpansion/Crates.cs:134-139、144-196'
  - type: 'sell'
    text: '维克丝的板子上标价 135 信用点，0 级货，不需要合同'
    source: '据 GunsmithExpansion/NightShop.cs:59、577-605'
sources:
  - source: '维克丝军械库'
    detail: '夜间军火铺的货架，0 级货，每晚挂 1 个，标价 135 信用点'
    probability: '每次到店 1 个（据 GunsmithExpansion/NightShop.cs:59、577-605）'
  - source: '专长「弹药囤积者」'
    detail: '选了这个开局专长，新游戏一开始就在后柜台放 2 个弹药箱'
    probability: '固定 2 个（据 GunsmithExpansion/Perks.cs:35、134-138）'
related:
  - 'gsx_ammo_22_reload'
  - 'gsx_ammo_10_reload'
  - 'gsx_ammo_10_steel'
  - 'gsx_crate_parts'
  - 'gsx_crate_weapon'
notes: '价值 105，占地 4×3；抽表偏向 .22 与 10 毫米复装弹，另含原版手枪弹，不能指定要哪种（据 GunsmithExpansion/Crates.cs:18-28、310-314）。'
---
