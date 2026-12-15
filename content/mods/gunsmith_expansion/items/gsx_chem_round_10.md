---
item_id: 'gsx_chem_round_10'
mod: 'gunsmith_expansion'
usage:
  - type: 'use'
    text: '10 毫米口径的化学弹，AMMUNITION，口径标签 10、弹种 NORMAL_AMMO，和 10 毫米复装弹同一口径；未加特性时基础价 20、违禁 1 级。'
    source: '据 ChemAmmo.cs:103、ChemAmmo.cs:145-161、Ammo.cs:22'
  - type: 'craft'
    text: '把装药胶囊对单发普通 10 毫米弹使用：原版 heavy_pistol_ammo 或 gsx_ammo_10_reload 只要带口径 10 就会被换成这件，原弹的 20 价值作为底价，新弹获得胶囊特性。也可以对弹药盒使用，逐发给盒内可改的子弹装药直到 5 剂耗尽。'
    source: '据 ChemAmmo.cs:98、ChemAmmo.cs:309-325、ChemAmmo.cs:361-365、ChemAmmo.cs:423-446、ChemAmmo.cs:454-491'
  - type: 'limit'
    text: '同一发还能继续叠第二种特性，但最多 2 种，重复同特性、麻醉配任何特性、燃烧配剧毒都会被拒；以 20 为底价，单装麻醉是 49，剧毒加腐蚀双特性是 64（违禁 3 级）。'
    source: '据 ChemAmmo.cs:45、ChemAmmo.cs:51-88、ChemAmmo.cs:213-255、ChemAmmo.cs:374-390、zh.csv:847'
  - type: 'sell'
    text: '第 3 天起 30% 概率刷出的化学弹买家只认自己点名的特性，预算为 150 加 0 到 99 随机数再加天数乘 2；他开价时对带目标特性的每发子弹额外挂 15% 的特种弹药加价。'
    source: '据 ChemAmmo.cs:600-620、ChemAmmo.cs:649-713、ChemAmmo.cs:743-769'
sources:
  - source: '装药胶囊转化'
    detail: '装药胶囊先吸入混合液，再对原版 heavy_pistol_ammo 或 gsx_ammo_10_reload 使用；口径 10 对应本物品，每发消耗 1 剂。胶囊在维克丝军械库 1 级货架，基准价 21、挂 3 支。（据 ChemAmmo.cs:90-106、ChemAmmo.cs:454-491、NightShop.cs:87-89、NightShop.cs:550-609）'
related:
  - 'gsx_chem_round_22'
  - 'gsx_chem_round_45'
  - 'gsx_chem_round_12'
  - 'gsx_chem_capsule'
  - 'gsx_ammo_10_reload'
notes: '基础价 20、占 1×1；AMMUNITION，无特性违禁 1 级，口径 10、弹种 NORMAL_AMMO；特性带来的价值增量为麻醉或剧毒 +23、燃烧或腐蚀 +9，再按最高违禁等级补 6×(等级−1)（据 ChemAmmo.cs:51-86、ChemAmmo.cs:100-106、ChemAmmo.cs:145-161、ChemAmmo.cs:231-245）。'
---
