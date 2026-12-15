---
item_id: 'gsx_modchip_impulse_battery'
mod: 'gunsmith_expansion'
usage:
  - type: 'craft'
    text: '插进 3D 打印机的芯片槽：进度 30，消耗 1 个电子元件（普通）和 1 卷 3D 打印耗材，一次打出 2 个警棍大容量能量电池；芯片没标金属件，不需要金属打印模组。'
    source: '据 GunsmithExpansion/Production.cs:199-210、GunsmithExpansion/Production.cs:248-267'
  - type: 'use'
    text: '成品是 TOOL 工具、价值 60、无违禁。拖到脉冲警棍上才生效：消耗一枚电池，给警棍挂上 GSX_IMPULSE_BATTERY_TAG，并把警棍价值 +60（100→160）。'
    source: '据 GunsmithExpansion/Impulse.cs:32-39、GunsmithExpansion/Impulse.cs:61、GunsmithExpansion/Impulse.cs:83-130'
  - type: 'limit'
    text: '只适配脉冲警棍，简易电击刺棒和脉冲手枪装不上；同一根警棍已有电池标记后第二枚会被拦下，提示栏显示“已安装大容量能量电池”。'
    source: '据 GunsmithExpansion/Impulse.cs:32-47、GunsmithExpansion/Impulse.cs:104-146、Localization/zh.csv:69'
  - type: 'sell'
    text: '在维克丝军械库买的是对应芯片而不是成品电池：2 级货，基准价 265；芯片本体价值 220，带 PRINTER_CHIP_TAG，订单簿与黑市人脉折扣生效，最低压到基准价 75%。'
    source: '据 GunsmithExpansion/NightShop.cs:181、GunsmithExpansion/NightShop.cs:302-330、GunsmithExpansion/Production.cs:207-209'
sources:
  - source: '3D 打印（gsx_modchip_impulse_battery）'
    detail: '先从维克丝军械库买对应芯片（库存等级 2，合同 II 与对应资格到位，基准价 265），再把芯片插进打印机：进度 30，投入 1 个电子元件（普通）和 1 卷 3D 打印耗材，一次得到 2 个；芯片未标金属件，不需要金属打印模组。（据 GunsmithExpansion/NightShop.cs:181、GunsmithExpansion/NightShop.cs:580-609、GunsmithExpansion/Production.cs:199-210、GunsmithExpansion/Production.cs:248-263）'
    probability: '每次打印必得 2 个（据 GunsmithExpansion/Production.cs:208）'
related:
  - 'gsx_impulse_battery'
  - 'gsx_shock_baton'
  - 'gsx_modchip_shock_baton'
  - 'gsx_modchip_voltage_delimiter'
  - 'gsx_pulse_pistol'
notes: '价格 220、图标用塑料芯片 printer_chip2；一轮出 2 个所以物品名带 x2。成品电池价值 60、无违禁，装到脉冲警棍后把警棍价值从 100 涨到 160；它不参与近战批量模组的追加，因为目标物品不是 Impulse.WEAPONS 里的武器（据 GunsmithExpansion/Production.cs:199-210、GunsmithExpansion/Production.cs:250-251、GunsmithExpansion/Impulse.cs:61、GunsmithExpansion/FinishPrintingPatch.cs:58-72）。'
---
