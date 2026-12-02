---
item_id: 'gsx_crate_weapon'
mod: 'gunsmith_expansion'
usage:
  - type: 'use'
    text: '激活开箱：先掷 2% 直接给一把“极光”，否则从 15 把枪的权重表里抽一把（五七权重 8，全表合计 120）；成色按 3% 全新、12%、25%、30%、30% 五档抽，另外 25% 概率再附 1 发子弹。'
    source: '据 GunsmithExpansion/Crates.cs:96-103、332-346'
  - type: 'use'
    text: '开出来的东西直接塞进店里的存货格（后柜台、后间存货和展示柜都算），还会先做一遍容量预演；放不下就整箱保留、不消耗，并弹一条“没地方放”的提示。'
    source: '据 GunsmithExpansion/Crates.cs:144-197、199-294'
  - type: 'limit'
    text: '只有已拥有的箱子能开；箱体本身只挂容器标签，不带 WEAPON 或 AMMUNITION，枪械与弹药买家都不会把它当货收走。'
    source: '据 GunsmithExpansion/Crates.cs:125-142'
sources:
  - source: '维克丝的军火铺'
    detail: '合同 II 与二级资格到位后才挂板，基准价 450；固定清单，条件满足的每晚都有（据 GunsmithExpansion/NightShop.cs:61、GunsmithExpansion/NightShop.cs:550-609）。'
related:
  - 'gsx_gilded_pistol'
  - 'gsx_five_seven'
  - 'gsx_crate_parts'
  - 'gsx_crate_collector'
  - 'gsx_ammo_22_reload'
notes: '价值 300、占 4×3；容器，开箱音 OPEN_CASE_PLASTIC1，开出的枪池含原版枪（据 Crates.cs:68-85、Crates.cs:125-142）。'
---
