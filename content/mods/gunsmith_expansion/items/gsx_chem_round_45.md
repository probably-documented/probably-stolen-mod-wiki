---
item_id: 'gsx_chem_round_45'
mod: 'gunsmith_expansion'
usage:
  - type: 'use'
    text: '.45 AFP 口径的化学弹，品类 AMMUNITION，口径 45、弹种 NORMAL_AMMO，与 .45 AFP 复装弹同口径；无特性时价值 36、违禁 1 级。'
    source: '据 ChemAmmo.cs:104、ChemAmmo.cs:145-161、Ammo.cs:24'
  - type: 'craft'
    text: '对单发 gsx_ammo_45 使用已装药的胶囊，原弹会被替换成本物品，底价沿用原弹的 36；如果原弹是赃物，Heat 记录会一并传给新弹。目标要求是单发（unitCount 不超过 1，成叠弹不收），也可以把胶囊直接拖到弹药盒上逐发处理。'
    source: '据 ChemAmmo.cs:98、ChemAmmo.cs:318-325、ChemAmmo.cs:361-365、ChemAmmo.cs:423-437、ChemAmmo.cs:454-491'
  - type: 'limit'
    text: '装 2 种特性或带麻醉后，物品提示会显示无法再加特性；麻醉不能与其他特性组合，燃烧与剧毒也不能同装，重复同一特性同样被拒。以 36 为底价，单装剧毒价值 71、剧毒加腐蚀价值 80（3 级违禁）。'
    source: '据 ChemAmmo.cs:51-88、ChemAmmo.cs:213-255、ChemAmmo.cs:540-556、ChemAmmo.cs:572-588、zh.csv:829-830'
  - type: 'sell'
    text: '普通收弹药顾客照常收购；化学弹买家按店里的化学弹里最常见的特性挑人，只接受带该特性的单发或整盒弹药，并在成交时给目标特性的弹加价 15%。'
    source: '据 ChemAmmo.cs:600-620、ChemAmmo.cs:622-647、ChemAmmo.cs:715-741、ChemAmmo.cs:743-769'
sources:
  - source: '装药胶囊转化'
    detail: '把装药胶囊拖到普通 gsx_ammo_45 上即可换成这型化学弹，每发耗 1 剂；对已有化学弹也能再用胶囊加第二种特性。胶囊在维克丝军械库 1 级货架，基准价 21、挂 3 支。（据 ChemAmmo.cs:90-106、ChemAmmo.cs:454-491、NightShop.cs:87-89、NightShop.cs:550-609）'
related:
  - 'gsx_chem_round_22'
  - 'gsx_chem_round_10'
  - 'gsx_chem_round_12'
  - 'gsx_chem_capsule'
  - 'gsx_ammo_45'
notes: '基础价 36、占 1×1；AMMUNITION，无特性违禁 1 级，口径 45、弹种 NORMAL_AMMO；麻醉与腐蚀把违禁提到 2 级，剧毒与燃烧提到 3 级，价值按特性增量叠加后再加上 6×(最高违禁−1)（据 ChemAmmo.cs:51-86、ChemAmmo.cs:100-106、ChemAmmo.cs:145-161、ChemAmmo.cs:231-255）。'
---
