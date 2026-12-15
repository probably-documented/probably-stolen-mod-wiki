---
item_id: 'gsx_press_12_flechette'
mod: 'gunsmith_expansion'
usage:
  - type: 'craft'
    text: '插进 3D 打印机芯片槽：进度 60，吃 1 块金属锭（metal_ingot）加 1 份 3D 打印耗材（printer_plastic），完成时出 3 发 12 号口径弹药（箭形弹）（gsx_ammo_12_flechette）；metal 标记为 true，打印机必须带金属打印模组。'
    source: '据 GunsmithExpansion/AmmoChips.cs:98-108、GunsmithExpansion/AmmoChips.cs:173-195'
  - type: 'limit'
    text: '它属于压制机类芯片（Workshop.IsPress 含 AmmoChips.IsPress）：打印机模块栏每装一个批量复装模组（gsx_module_ammo_batch），完成时按模块数个各补 1 发同款产物，其它模组不增加弹药。'
    source: '据 GunsmithExpansion/Workshop.cs:793-805、GunsmithExpansion/FinishPrintingPatch.cs:58-72、GunsmithExpansion/Production.cs:40'
  - type: 'process'
    text: '产出是 mod 新增弹药 gsx_ammo_12_flechette：单价 52、口径 12、弹种 ARMOR_PIERCING_AMMO、违禁等级 3；它不在弹药箱 gsx_crate_ammo 的抽取表里，这枚芯片是它唯一的产出来路。'
    source: '据 GunsmithExpansion/AmmoChips.cs:133、GunsmithExpansion/AmmoChips.cs:142-158、GunsmithExpansion/Crates.cs:17-28；Localization/zh.csv:989-990'
  - type: 'sell'
    text: '在维克丝军械库出货：库存等级 3，要合同 III 与三级资格，基准价 660；芯片带 PRINTER_CHIP_TAG，跳过贴价保护，订单簿与黑市人脉的折扣都生效。'
    source: '据 GunsmithExpansion/NightShop.cs:150、GunsmithExpansion/NightShop.cs:303-330'
sources:
  - source: '维克丝军械库'
    detail: '库存等级 3 的货，合同 III 与三级资格到位才挂板，基准价 660；板子只卖不收。成品箭形弹不在货板上，要自己打印。（据 GunsmithExpansion/NightShop.cs:150、GunsmithExpansion/NightShop.cs:550-615）'
related:
  - 'gsx_press_10_subsonic'
  - 'gsx_press_12'
  - 'gsx_ammo_12_flechette'
  - 'gsx_module_ammo_batch'
notes: '价值 520、占 1×1；与另外五枚压制机芯片共用 gsx_press_chip 图标，带 PRINTER_CHIP_TAG，需要金属打印模组；成品箭形弹是六枚压制机芯片产物里违禁等级最高（3 级）的一档（据 GunsmithExpansion/AmmoChips.cs:98-108、GunsmithExpansion/AmmoChips.cs:133、GunsmithExpansion/NightShop.cs:150、Recipes/sprites.txt:1710）。'
---
