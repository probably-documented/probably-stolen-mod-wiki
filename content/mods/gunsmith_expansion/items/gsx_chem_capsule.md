---
item_id: 'gsx_chem_capsule'
mod: 'gunsmith_expansion'
usage:
  - type: 'use'
    text: '空胶囊对已拥有的液体容器使用：容器要是液体容器且不是酒，总量至少 25 毫升；它按比例抽走 25 毫升，并记下命中的特性（麻醉：梦帽菇萃取液 30% 以上；剧毒：梦魇帽菇萃取液 30% 以上；燃烧：酒精 40% 以上或脂合剂 15% 以上；腐蚀：酸 60% 以上），一次装 5 剂。'
    source: '据 ChemAmmo.cs:51-86、ChemAmmo.cs:262-298、ChemAmmo.cs:327-346、ChemAmmo.cs:399-421'
  - type: 'use'
    text: '再对单发子弹或弹药盒使用：每发消耗 1 剂并加上该特性；普通 .22 复装、10 毫米复装、.45 AFP、12 号以及原版小/重手枪弹会被换成对应的化学弹，已带 2 种特性或与该特性冲突的子弹不吃。'
    source: '据 ChemAmmo.cs:90-98、ChemAmmo.cs:318-325、ChemAmmo.cs:374-390、ChemAmmo.cs:423-491'
  - type: 'limit'
    text: '麻醉不能与任何其它特性同用，燃烧与剧毒互斥；每发最多 2 种特性。剂用完后胶囊消失，剩 1 到 4 剂时价值改成剂数乘 3。'
    source: '据 ChemAmmo.cs:88、ChemAmmo.cs:213-229、ChemAmmo.cs:439-446'
  - type: 'sell'
    text: '第 3 天起每天开门时 30% 概率来一位化学弹买家，前提是你店里有至少 3 发化学弹；他按库存里最常见的特性点人（燃烧对应革命掠夺者、剧毒对应杀手、麻醉对应购物佣兵、腐蚀对应黑市暴徒），只收该特性的弹，成交时每发多给 15%。'
    source: '据 ChemAmmo.cs:600-620、ChemAmmo.cs:622-647、ChemAmmo.cs:649-713、ChemAmmo.cs:743-769'
sources:
  - source: '维克丝军械库'
    detail: '库存等级 1，标价 21，板子上一次挂 3 支（三条 Sell 记录）。（据 NightShop.cs:87-89、NightShop.cs:587）'
related:
  - 'gsx_ammo_22_reload'
  - 'gsx_ammo_10_reload'
  - 'gsx_ammo_45'
  - 'gsx_ammo_12'
  - 'gsx_ammo_case'
notes: '价值 15、占 1×1；TOOL；一支 5 剂、每剂管 1 发，抽取固定 25 毫升，装药后价值按剩余剂数算（据 ChemAmmo.cs:35-43、ChemAmmo.cs:286-298、ChemAmmo.cs:445）。'
---
