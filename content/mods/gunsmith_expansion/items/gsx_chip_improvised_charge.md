---
item_id: 'gsx_chip_improvised_charge'
mod: 'gunsmith_expansion'
usage:
  - type: 'craft'
    text: '插进 3D 打印机芯片槽：进度 24，投入 3 个炸药坯（gsx_raw_charge）、1 个电子元件（common_electronic）和 1 份 3D 打印耗材（printer_plastic），完成时出 3 份土制炸药（gsx_improvised_charge）；芯片没有 metal 标记，不需要金属打印模组。'
    source: '据 GunsmithExpansion/Explosives.cs:59-72、GunsmithExpansion/Explosives.cs:208-217'
  - type: 'limit'
    text: '它不是压制机（Workshop.IsPress 不认），也不是近战武器芯片，弹药批量模组不会追加产物；芯片带 PRINTER_CHIP_TAG，跳过贴价保护，订单簿与黑市人脉折扣生效。'
    source: '据 GunsmithExpansion/Workshop.cs:793-805、GunsmithExpansion/FinishPrintingPatch.cs:58-67、GunsmithExpansion/NightShop.cs:303-330'
  - type: 'sell'
    text: '产出的土制炸药是违禁 2 级 WEAPON/MUNITION，普通顾客不收；III 级合同起每 5 天最多安排一次、50% 概率会有军火贩上门收 2 到 4 件爆炸物（店里至少 2 件），货价按最有价值几件柜台价上浮 30%，并记一笔金额为货价 50% 的 WEAPON_TRAFFICKING。'
    source: '据 GunsmithExpansion/Explosives.cs:89-107、GunsmithExpansion/Explosives.cs:116-131、GunsmithExpansion/Explosives.cs:187-195、GunsmithExpansion/Explosives.cs:393-419、GunsmithExpansion/Explosives.cs:454-509、GunsmithExpansion/Explosives.cs:544-562'
  - type: 'sell'
    text: '芯片本身在维克丝军械库出货：库存等级 2，要合同 II 与二级资格，基准价 480。'
    source: '据 GunsmithExpansion/NightShop.cs:151'
sources:
  - source: '维克丝军械库'
    detail: '库存等级 2 的货，合同 II 与二级资格到位才挂板，基准价 480；板子只卖不收，买下后跟回店里。炸药坯要先自己用模具浇出来。（据 GunsmithExpansion/NightShop.cs:151、GunsmithExpansion/NightShop.cs:550-615）'
related:
  - 'gsx_improvised_charge'
  - 'gsx_raw_charge'
  - 'gsx_chip_c4'
  - 'gsx_charge_mold'
notes: '价值 380；图标复用塑料芯片 printer_chip2，带 PRINTER_CHIP_TAG，进度 24、3 份产量；同表塑性炸药芯片是进度 48、2 份产量（据 GunsmithExpansion/Explosives.cs:58-87、GunsmithExpansion/Explosives.cs:208-217）。'
---
