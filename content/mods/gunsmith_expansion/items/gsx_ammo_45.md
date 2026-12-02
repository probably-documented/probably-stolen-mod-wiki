---
item_id: 'gsx_ammo_45'
mod: 'gunsmith_expansion'
usage:
  - type: 'use'
    text: '装进 .45 口径的枪——本 mod 只有打桩机左轮吃这一型；口径 45 写在 GUN_CALIBER_TAG 上，压进左轮的弹巢即可。'
    source: '据 Ammo.cs:22、Ammo.cs:35-38；Guns.cs:113、Guns.cs:65-69'
  - type: 'craft'
    text: '在打印机里装 .45 复装机芯片（gsx_press_45），每轮吃 2 块废金属、花 30 点进度出 2 发；打印机必须带金属打印模组。'
    source: '据 Workshop.cs:753、Workshop.cs:757-776'
  - type: 'sell'
    text: '装进弹药盒后盒子会带上 45 口径标签，收 .45 弹的顾客可以整盒买走。'
    source: '据 AmmoCase.cs:182、AmmoCase.cs:208-220'
  - type: 'limit'
    text: '弹药箱的抽取表与 8390 的快递清单都不含 .45，开箱和订料都拿不到，只能找维克丝买或自己复装。'
    source: '据 Crates.cs:18-28、VexPhone.cs:301-302'
sources:
  - source: '维克丝军械库'
    detail: '库存等级 2，要合同 II 与对应资格，标价 47（据 NightShop.cs:83、NightShop.cs:580-586）。'
  - source: '.45 复装机'
    detail: '芯片本身在军械库库存等级 2 上架，标价 510；买下芯片后每轮 2 块废金属换 2 发（据 NightShop.cs:130、Workshop.cs:753）。'
related:
  - 'gsx_ammo_10_reload'
  - 'gsx_ammo_12'
  - 'gsx_press_45'
  - 'gsx_hand_cannon'
notes: '单价 36、占 1×1；AMMUNITION，违禁等级 1，口径 45、弹种 NORMAL_AMMO（据 Ammo.cs:22、Ammo.cs:31-42）。'
---
