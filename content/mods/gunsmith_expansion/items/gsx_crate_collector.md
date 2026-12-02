---
item_id: 'gsx_crate_collector'
mod: 'gunsmith_expansion'
usage:
  - type: 'use'
    text: '激活开箱，得到 1 把全新高端枪和 2 个稀有配件；枪先按概率决定：Malorian 基础 5%（每开一个没出它的箱子 +1%）、Crucible 5%、极光 15%，剩下从远瞻 30%、打桩机 30%、大黄蜂 20%、原版冲锋枪 10%、霰弹枪 10% 里抽'
    source: '据 GunsmithExpansion/Crates.cs:87-94、355-370、420-439'
  - type: 'use'
    text: '开箱会先走转盘并显示本次的概率行；开箱前会先确认一次空间，放不下就不开、不消耗箱子'
    source: '据 GunsmithExpansion/Crates.cs:144-181、383-387、412-418'
  - type: 'sell'
    text: '维克丝的板子上标价 1800 信用点，要合同 III 与对应资格'
    source: '据 GunsmithExpansion/NightShop.cs:62、577-605'
sources:
  - source: '维克丝军械库'
    detail: '夜间军火铺最贵的一格，合同 III 与资格到线后每晚挂 1 个，标价 1800 信用点'
    probability: '每次到店 1 个（据 GunsmithExpansion/NightShop.cs:62、577-605）'
related:
  - 'gsx_malorian'
  - 'gsx_crucible'
  - 'gsx_gilded_pistol'
  - 'gsx_crate_weapon'
  - 'gsx_crate_parts'
notes: '价值 1200，占地 4×3；开出的枪固定是全新状态；Malorian 的判定每空一次加 1 个百分点，出了就重置为 5%（据 GunsmithExpansion/Crates.cs:107-115、162、435）。'
---
