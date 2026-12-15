---
item_id: 'gsx_impulse_battery'
mod: 'gunsmith_expansion'
usage:
  - type: 'drag-target'
    text: '拖到已拥有的脉冲警棍上：消耗这枚电池，给警棍挂上 GSX_IMPULSE_BATTERY_TAG，并把警棍价值 +60（100→160）；提示栏多出“已安装大容量能量电池”。'
    source: '据 GunsmithExpansion/Impulse.cs:32-39、GunsmithExpansion/Impulse.cs:83-146、Localization/zh.csv:69'
  - type: 'limit'
    text: '适配表只有脉冲警棍（gsx_shock_baton），简易电击刺棒和脉冲手枪都不吃它；已带 GSX_IMPULSE_BATTERY_TAG 的警棍不能再装第二枚。'
    source: '据 GunsmithExpansion/Impulse.cs:32-47、GunsmithExpansion/Impulse.cs:104-111、GunsmithExpansion/Impulse.cs:113-123'
  - type: 'use'
    text: '成品是 TOOL 工具、价值 60、无违禁；源码里的装配效果是把警棍价值 +60 并挂上标记，不改警棍的违禁等级，文案称它让警棍蓄电更持久。'
    source: '据 GunsmithExpansion/Impulse.cs:61、GunsmithExpansion/Impulse.cs:83-102、GunsmithExpansion/Impulse.cs:113-130、Localization/zh.csv:67-68'
sources:
  - source: '3D 打印（gsx_modchip_impulse_battery）'
    detail: '对应芯片在维克丝军械库 2 级货页出售（合同 II 与对应资格，基准价 265）；芯片插进打印机后进度 30，投入 1 个电子元件（普通）和 1 卷 3D 打印耗材，一次打出 2 个电池，不需要金属打印模组。（据 GunsmithExpansion/NightShop.cs:181、GunsmithExpansion/NightShop.cs:580-609、GunsmithExpansion/Production.cs:199-210、GunsmithExpansion/Production.cs:248-263、GunsmithExpansion/Progression.cs:65-76）'
    probability: '每次打印必得 2 个（据 GunsmithExpansion/Production.cs:208）'
related:
  - 'gsx_shock_baton'
  - 'gsx_modchip_impulse_battery'
  - 'gsx_modchip_shock_baton'
  - 'gsx_modchip_voltage_delimiter'
  - 'gsx_pulse_pistol'
notes: '价格 60、占 2×1；TOOL，无违禁，带金属音效；只适配脉冲警棍，装上后按 GSX_IMPULSE_BATTERY_TAG 去重，每根警棍限一枚（据 GunsmithExpansion/Impulse.cs:32-47、GunsmithExpansion/Impulse.cs:61、GunsmithExpansion/Impulse.cs:83-123）。'
---
