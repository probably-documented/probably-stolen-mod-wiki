---
item_id: 'gsx_ammo_12_flechette'
mod: 'gunsmith_expansion'
usage:
  - type: 'use'
    text: '装进 12 号口径的枪（喇叭管霰弹枪、破暴防暴枪）：口径标签 12，弹种是 ARMOR_PIERCING_AMMO，与普通 12 号霰弹的 NORMAL_AMMO 不同，按穿甲弹处理。'
    source: '据 AmmoChips.cs:133、AmmoChips.cs:142-160、Ammo.cs:25、Guns.cs:92-97'
  - type: 'craft'
    text: '在打印机里装 12 号箭形弹压制机芯片（gsx_press_12_flechette）：进度 60，吃 1 块金属锭加 1 卷 3D 打印耗材，一次出 3 发；配方标了金属件，必须装金属打印模组。'
    source: '据 AmmoChips.cs:96-109、AmmoChips.cs:171-196'
  - type: 'sell'
    text: '属于 3 级违禁品，能卖给收弹药的顾客以及订单完成后留下的买家，含违禁品加价；同等级的枪械许可证可覆盖。'
    source: '据 zh.csv:995、AmmoChips.cs:133'
  - type: 'limit'
    text: '军械库货架只卖压制机芯片不卖成品，弹药箱抽表与 8390 快递清单同样不含它；要持续获得只能自己用压制机做。'
    source: '据 NightShop.cs:47-205、Crates.cs:18-28、VexPhone.cs:322-354'
sources:
  - source: '12 号箭形弹压制机'
    detail: '在维克丝军械库买 gsx_press_12_flechette：3 级货，需合同 III 与对应资格，基准价 660，芯片价值 520；装进带金属打印模组的打印机，每轮金属锭 x1 加耗材 x1、进度 60 出 3 发。（据 NightShop.cs:150、AmmoChips.cs:96-109、AmmoChips.cs:171-196）'
related:
  - 'gsx_press_12_flechette'
  - 'gsx_ammo_12'
  - 'gsx_ammo_10_subsonic'
  - 'gsx_ammo_10_steel'
  - 'gsx_slug_gun'
  - 'gsx_riot_gun'
notes: '单价 52、占 1×1；AMMUNITION，违禁 3 级，口径 12、弹种 ARMOR_PIERCING_AMMO，厂商 spacer（据 AmmoChips.cs:133、AmmoChips.cs:142-160）。'
---
