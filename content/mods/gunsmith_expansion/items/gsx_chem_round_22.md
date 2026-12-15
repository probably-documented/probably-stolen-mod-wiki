---
item_id: 'gsx_chem_round_22'
mod: 'gunsmith_expansion'
usage:
  - type: 'use'
    text: '.22 口径的化学弹，品类 AMMUNITION，弹种标签为 NORMAL_AMMO，口径 22，与 .22 复装弹同口径；装进吃 .22 的枪即可发射。无特性时价值 12、违禁 1 级。'
    source: '据 ChemAmmo.cs:102、ChemAmmo.cs:145-161、Ammo.cs:21'
  - type: 'craft'
    text: '把已装药的胶囊拖到单发普通 .22 弹上（原版 small_pistol_ammo 或 gsx_ammo_22_reload），口径 22 会被映射成本物品：原弹被换掉，新弹保留原弹的 12 底价并带上胶囊的特性，每次消耗 1 剂。'
    source: '据 ChemAmmo.cs:90-98、ChemAmmo.cs:309-325、ChemAmmo.cs:374-390、ChemAmmo.cs:454-491'
  - type: 'limit'
    text: '每发最多 2 种特性，同一特性不能重复叠，麻醉必须单独存在，燃烧与剧毒互斥；以 12 为底价，单装剧毒价值 47、装剧毒加腐蚀价值 56，违禁等级取最高那条（剧毒 3 级、燃烧 3 级、麻醉与腐蚀 2 级）。'
    source: '据 ChemAmmo.cs:51-88、ChemAmmo.cs:213-255、ChemAmmo.cs:493-516、zh.csv:843-847'
  - type: 'sell'
    text: '收弹药的普通顾客会照常买；第 3 天起每天开门还有 30% 概率来一位化学弹买家，只要店里有至少 3 发化学弹，就按库存里常见的特性点名收购，带该特性的子弹每发多给 15%。'
    source: '据 ChemAmmo.cs:600-620、ChemAmmo.cs:649-713、ChemAmmo.cs:743-769、zh.csv:846'
sources:
  - source: '装药胶囊转化'
    detail: '先把装药胶囊对装有 25 毫升混合液的容器使用（麻醉用梦帽菇萃取液 30%，剧毒用梦魇帽菇萃取液 30%，燃烧要酒精 40% 且脂合剂 15%，腐蚀要酸 60%），再对原版 small_pistol_ammo 或 gsx_ammo_22_reload 使用，即换成这型化学弹；胶囊在维克丝军械库 1 级货架，基准价 21、一次挂 3 支。（据 ChemAmmo.cs:51-86、ChemAmmo.cs:284-298、ChemAmmo.cs:454-491、NightShop.cs:87-89、zh.csv:845）'
related:
  - 'gsx_chem_round_10'
  - 'gsx_chem_round_45'
  - 'gsx_chem_round_12'
  - 'gsx_chem_capsule'
  - 'gsx_ammo_22_reload'
notes: '基础价 12、占 1×1；AMMUNITION，无特性时违禁 1 级，口径 22、弹种 NORMAL_AMMO，厂商未另设；装特性后名称会追加特性名并按底价 12 重算价值（据 ChemAmmo.cs:102、ChemAmmo.cs:145-161、ChemAmmo.cs:493-525）。'
---
