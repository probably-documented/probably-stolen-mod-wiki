---
item_id: 'gsx_press_10_subsonic'
mod: 'gunsmith_expansion'
usage:
  - type: 'craft'
    text: '插进 3D 打印机芯片槽：进度 36，投 4 块废金属（scrap_metal），完成时出 3 发 10 毫米弹药（亚音速）（gsx_ammo_10_subsonic）；metal 标记为 true，打印机必须带金属打印模组。'
    source: '据 GunsmithExpansion/AmmoChips.cs:88-94、GunsmithExpansion/AmmoChips.cs:173-195'
  - type: 'limit'
    text: '它属于压制机类芯片（Workshop.IsPress 含 AmmoChips.IsPress）：打印机模块栏每装一个批量复装模组（gsx_module_ammo_batch），完成时按模块数个各补 1 发同款产物，其它模组不增加弹药。'
    source: '据 GunsmithExpansion/Workshop.cs:793-805、GunsmithExpansion/FinishPrintingPatch.cs:58-72、GunsmithExpansion/Production.cs:40'
  - type: 'process'
    text: '产出是 mod 新增弹药 gsx_ammo_10_subsonic：单价 36、口径 10、弹种 NORMAL_AMMO、违禁等级 2；它不在弹药箱 gsx_crate_ammo 的抽取表里，这枚芯片是它唯一的产出来路。'
    source: '据 GunsmithExpansion/AmmoChips.cs:132、GunsmithExpansion/AmmoChips.cs:142-158、GunsmithExpansion/Crates.cs:17-28；Localization/zh.csv:987-988'
  - type: 'sell'
    text: '在维克丝军械库出货：库存等级 2，要合同 II 与二级资格，基准价 530；芯片带 PRINTER_CHIP_TAG，跳过贴价保护，订单簿与黑市人脉的折扣都生效。'
    source: '据 GunsmithExpansion/NightShop.cs:149、GunsmithExpansion/NightShop.cs:303-330'
sources:
  - source: '维克丝军械库'
    detail: '库存等级 2 的货，合同 II 与二级资格到位才挂板，基准价 530；板子只卖不收。成品亚音速弹不在货板上，要自己打印。（据 GunsmithExpansion/NightShop.cs:149、GunsmithExpansion/NightShop.cs:550-615）'
related:
  - 'gsx_press_12_flechette'
  - 'gsx_press_10'
  - 'gsx_ammo_10_subsonic'
  - 'gsx_module_ammo_batch'
notes: '价值 420、占 1×1；与另外五枚压制机芯片共用 gsx_press_chip 图标，带 PRINTER_CHIP_TAG，需要金属打印模组；成品 10 毫米亚音速弹是违禁 2 级，描述称配消音器几乎只剩耳语（据 GunsmithExpansion/AmmoChips.cs:88-94、GunsmithExpansion/AmmoChips.cs:132-133、Localization/zh.csv:988、Recipes/sprites.txt:1710）。'
---
