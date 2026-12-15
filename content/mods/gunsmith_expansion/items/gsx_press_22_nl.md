---
item_id: 'gsx_press_22_nl'
mod: 'gunsmith_expansion'
usage:
  - type: 'craft'
    text: '插进 3D 打印机芯片槽：进度 20，只吃 1 份 3D 打印耗材（printer_plastic），完成时出 3 发原版 .22 SR弹药（非致命）（small_pistol_ammo_nl）；metal 标记为 false，不需要金属打印模组。'
    source: '据 GunsmithExpansion/AmmoChips.cs:45-51、GunsmithExpansion/AmmoChips.cs:173-195'
  - type: 'limit'
    text: '它属于压制机类芯片（Workshop.IsPress 含 AmmoChips.IsPress）：打印机模块栏每装一个批量复装模组（gsx_module_ammo_batch），完成时按模块数个各补 1 发同款产物，其它模组不增加弹药。'
    source: '据 GunsmithExpansion/Workshop.cs:793-805、GunsmithExpansion/FinishPrintingPatch.cs:58-72、GunsmithExpansion/Production.cs:40'
  - type: 'process'
    text: '产出的是原版物品 small_pistol_ammo_nl（.22 SR弹药（非致命）），不是 mod 新建的弹药 id；它的数值与使用规则走原版那一件。'
    source: '据 GunsmithExpansion/AmmoChips.cs:46、GunsmithExpansion/AmmoChips.cs:164-166；Localization/zh.csv:991-992'
  - type: 'sell'
    text: '在维克丝军械库出货：库存等级 0，基准价 280；芯片带 PRINTER_CHIP_TAG，跳过「折后价不低于价值 1.2 倍」的贴价保护，订单簿与黑市人脉的折扣都吃得到。'
    source: '据 GunsmithExpansion/NightShop.cs:145、GunsmithExpansion/NightShop.cs:303-330'
sources:
  - source: '维克丝军械库'
    detail: '库存等级 0 的货，没签合同也挂板，基准价 280；板子只卖不收，买下后跟回店里。成品弹药不在货板上，要自己在打印机里做。（据 GunsmithExpansion/NightShop.cs:145、GunsmithExpansion/NightShop.cs:550-615）'
related:
  - 'gsx_press_10_nl'
  - 'gsx_press_22_ap'
  - 'gsx_press_22'
  - 'gsx_module_ammo_batch'
notes: '价值 220、占 1×1；与另外五枚压制机芯片共用 gsx_press_chip 图标，带 PRINTER_CHIP_TAG，无金属模组要求（据 GunsmithExpansion/AmmoChips.cs:45-51、GunsmithExpansion/AmmoChips.cs:185-194、Recipes/sprites.txt:1710）。'
---
