---
item_id: 'gsx_press_10_nl'
mod: 'gunsmith_expansion'
usage:
  - type: 'craft'
    text: '插进 3D 打印机芯片槽：进度 30，吃 1 份 3D 打印耗材（printer_plastic）加 1 块废金属（scrap_metal），完成时出 3 发原版 10 毫米弹药（非致命）（heavy_pistol_ammo_nl）；metal 标记为 true，打印机必须带金属打印模组。'
    source: '据 GunsmithExpansion/AmmoChips.cs:54-64、GunsmithExpansion/AmmoChips.cs:173-195'
  - type: 'limit'
    text: '它属于压制机类芯片（Workshop.IsPress 含 AmmoChips.IsPress）：打印机模块栏每装一个批量复装模组（gsx_module_ammo_batch），完成时按模块数个各补 1 发同款产物，其它模组不增加弹药。'
    source: '据 GunsmithExpansion/Workshop.cs:793-805、GunsmithExpansion/FinishPrintingPatch.cs:58-72、GunsmithExpansion/Production.cs:40'
  - type: 'process'
    text: '产出的是原版物品 heavy_pistol_ammo_nl（10毫米弹药（非致命）），不是 mod 新建的弹药 id；它的数值与使用规则走原版那一件。'
    source: '据 GunsmithExpansion/AmmoChips.cs:55、GunsmithExpansion/AmmoChips.cs:164-166；Localization/zh.csv:991-993'
  - type: 'sell'
    text: '在维克丝军械库出货：库存等级 2，要合同 II 与二级资格，基准价 380；芯片带 PRINTER_CHIP_TAG，跳过贴价保护，订单簿与黑市人脉的折扣都生效。'
    source: '据 GunsmithExpansion/NightShop.cs:146、GunsmithExpansion/NightShop.cs:303-330'
sources:
  - source: '维克丝军械库'
    detail: '库存等级 2 的货，合同 II 与二级资格到位才挂板，基准价 380；板子只卖不收。成品非致命 10 毫米弹不在货板上，要自己打印。（据 GunsmithExpansion/NightShop.cs:146、GunsmithExpansion/NightShop.cs:550-615）'
related:
  - 'gsx_press_22_nl'
  - 'gsx_press_10_ap'
  - 'gsx_press_10'
  - 'gsx_module_ammo_batch'
notes: '价值 300、占 1×1；与另外五枚压制机芯片共用 gsx_press_chip 图标，带 PRINTER_CHIP_TAG；材料一半是塑料一半是废金属，仍按 metal 标记要求金属打印模组（据 GunsmithExpansion/AmmoChips.cs:54-64、GunsmithExpansion/AmmoChips.cs:185-194、Recipes/sprites.txt:1710）。'
---
