---
item_id: 'gsx_ammo_10_subsonic'
mod: 'gunsmith_expansion'
usage:
  - type: 'use'
    text: '装进 10 毫米口径的枪：口径标签 10，弹种标签 NORMAL_AMMO，与 10 毫米复装弹同口径同弹种；mod 源码只设了价格、违禁、口径与弹种，没有另写亚音速弹道分支，物品说明只以“装上消音器几乎只剩耳语”表达定位。'
    source: '据 AmmoChips.cs:132、AmmoChips.cs:142-160、zh.csv:987-988'
  - type: 'craft'
    text: '在打印机里装 10 毫米亚音速压制机芯片（gsx_press_10_subsonic）：进度 36，吃 4 块废金属，一次出 3 发；配方标了金属件，打印机必须带金属打印模组。'
    source: '据 AmmoChips.cs:86-95、AmmoChips.cs:171-196'
  - type: 'sell'
    text: '属于 2 级违禁品，可卖给收弹药的顾客以及订单完成后留下的买家，含违禁品加价；同等级的枪械许可证可以覆盖它。'
    source: '据 zh.csv:995、AmmoChips.cs:132'
  - type: 'limit'
    text: '军械库货架只挂压制机芯片不挂成品，弹药箱抽表与 8390 快递清单也都不含这件；要拿到成品只能买芯片自己压制。'
    source: '据 NightShop.cs:47-205、Crates.cs:18-28、VexPhone.cs:322-354'
sources:
  - source: '10 毫米亚音速压制机'
    detail: '在维克丝军械库买 gsx_press_10_subsonic：2 级货，基准价 530，芯片价值 420；装进带金属打印模组的打印机，每轮废金属 x4、进度 36 出 3 发。（据 NightShop.cs:149、AmmoChips.cs:86-95、AmmoChips.cs:171-196）'
related:
  - 'gsx_press_10_subsonic'
  - 'gsx_ammo_10_reload'
  - 'gsx_ammo_10_steel'
  - 'gsx_ammo_12_flechette'
  - 'gsx_heavy_suppressor'
notes: '单价 36、占 1×1；AMMUNITION，违禁 2 级（比普通 10 毫米复装弹高一级），口径 10、弹种 NORMAL_AMMO，厂商 spacer（据 AmmoChips.cs:132、AmmoChips.cs:142-160）。'
---
