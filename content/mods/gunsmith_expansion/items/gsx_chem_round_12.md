---
item_id: 'gsx_chem_round_12'
mod: 'gunsmith_expansion'
usage:
  - type: 'use'
    text: '12 号口径的化学弹，品类 AMMUNITION，口径 12、弹种 NORMAL_AMMO，给 12 号口径的霰弹枪使用；空弹体价值 40、违禁 1 级。'
    source: '据 ChemAmmo.cs:105、ChemAmmo.cs:145-161、Ammo.cs:25'
  - type: 'craft'
    text: '对单发 gsx_ammo_12 使用装药胶囊，口径 12 被 ROUNDS 表映射到本物品；原弹的 40 价值转成新弹底价并加特性，原弹若是赃物会保留 Heat。'
    source: '据 ChemAmmo.cs:90-98、ChemAmmo.cs:309-325、ChemAmmo.cs:454-491'
  - type: 'limit'
    text: '每发最多 2 种特性；麻醉必须独占，燃烧与剧毒互斥，同类特性也不能叠两次。以 40 为底价，装燃烧后是 61，装剧毒加腐蚀是 84；改名时会在原名后括注特性列表。'
    source: '据 ChemAmmo.cs:51-88、ChemAmmo.cs:213-255、ChemAmmo.cs:493-525、zh.csv:823-830'
  - type: 'sell'
    text: '带目标特性的单发能卖给化学弹买家；如果是装着化学弹的弹药盒，盒内每一发都必须带他要的特性才会收，整盒同样吃 15% 的特种弹药加价。'
    source: '据 ChemAmmo.cs:715-741、ChemAmmo.cs:743-769、zh.csv:846'
sources:
  - source: '装药胶囊转化'
    detail: '用装药胶囊对普通 gsx_ammo_12 使用，即得到这件 12 号口径化学弹，每发消耗 1 剂；胶囊在维克丝军械库 1 级货架，基准价 21、挂 3 支。对已带一种特性的化学弹再用胶囊可补第二种特性（每发上限 2 种）。（据 ChemAmmo.cs:39-45、ChemAmmo.cs:90-106、ChemAmmo.cs:374-390、ChemAmmo.cs:454-491、NightShop.cs:87-89）'
related:
  - 'gsx_chem_round_22'
  - 'gsx_chem_round_10'
  - 'gsx_chem_round_45'
  - 'gsx_chem_capsule'
  - 'gsx_ammo_12'
notes: '基础价 40、占 1×1；AMMUNITION，无特性违禁 1 级，口径 12、弹种 NORMAL_AMMO；特性价值增量麻醉或剧毒 +23、燃烧或腐蚀 +9，另按最高违禁等级补 6×(等级−1)，装上特性后改按特性重命名（据 ChemAmmo.cs:51-86、ChemAmmo.cs:100-106、ChemAmmo.cs:145-161、ChemAmmo.cs:231-255、ChemAmmo.cs:518-526）。'
---
