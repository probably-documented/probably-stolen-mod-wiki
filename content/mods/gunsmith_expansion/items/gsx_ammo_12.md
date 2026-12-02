---
item_id: 'gsx_ammo_12'
mod: 'gunsmith_expansion'
usage:
  - type: 'use'
    text: '装进 12 号口径的枪：喇叭管霰弹枪与破暴防暴枪都用这一型；弹种是 NORMAL_AMMO，塞进管状弹仓即可。'
    source: '据 Ammo.cs:23、Ammo.cs:35-42；Guns.cs:110、Guns.cs:121、Guns.cs:65-69'
  - type: 'craft'
    text: '在打印机里装 12 号复装机芯片（gsx_press_12），每轮吃 1 卷 3D 打印耗材加 2 块废金属、花 30 点进度出 2 发；打印机必须带金属打印模组。'
    source: '据 Workshop.cs:754、Workshop.cs:757-776'
  - type: 'sell'
    text: '装进弹药盒后盒子会带上 12 口径标签，收霰弹的顾客可以整盒买走。'
    source: '据 AmmoCase.cs:182、AmmoCase.cs:208-220'
  - type: 'limit'
    text: '弹药箱抽取表与 8390 的快递清单都不含 12 号，开箱和订料拿不到，只能等军械库上板或自己开复装机。'
    source: '据 Crates.cs:18-28、VexPhone.cs:301-302'
sources:
  - source: '维克丝军械库'
    detail: '库存等级 3，要合同 III 与对应资格，标价 52（据 NightShop.cs:84、NightShop.cs:580-586）。'
  - source: '12 号复装机'
    detail: '芯片本身在军械库库存等级 3 上架，标价 510；是唯一同时吃耗材与废金属的复装机（据 NightShop.cs:131、Workshop.cs:754、Workshop.cs:764-771）。'
related:
  - 'gsx_ammo_45'
  - 'gsx_ammo_10_reload'
  - 'gsx_press_12'
  - 'gsx_slug_gun'
  - 'gsx_riot_gun'
notes: '单价 40、占 1×1；AMMUNITION，违禁等级 1，口径 12、弹种 NORMAL_AMMO（据 Ammo.cs:23、Ammo.cs:31-42）。'
---
