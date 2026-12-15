---
item_id: 'gsx_shock_baton'
mod: 'gunsmith_expansion'
usage:
  - type: 'use'
    text: '成品是 WEAPON + MELEE_WEAPON 的伸缩警棍：价值 100、自带 1 级违禁；文案称顶端带电，有电击和击打两种模式。它不算枪械、无需许可证，想买近战武器的顾客会收走它。'
    source: '据 GunsmithExpansion/Impulse.cs:64、GunsmithExpansion/Impulse.cs:68-80、Localization/zh.csv:63-64、Localization/zh.csv:1035-1037'
  - type: 'drag-target'
    text: '可装警棍大容量能量电池（gsx_impulse_battery）：拖上去后消耗电池，挂上 GSX_IMPULSE_BATTERY_TAG，价值 100→160，提示栏显示“已安装大容量能量电池”；同一根警棍只能装一枚。'
    source: '据 GunsmithExpansion/Impulse.cs:32-39、GunsmithExpansion/Impulse.cs:104-146、Localization/zh.csv:69'
  - type: 'limit'
    text: '它不吃限压解除器（gsx_voltage_delimiter）：解除器只适配简易电击刺棒和脉冲手枪，因此脉冲警棍没有变成 2 级违禁品的改装路线，只保留自带的 1 级违禁。'
    source: '据 GunsmithExpansion/Impulse.cs:40-46、GunsmithExpansion/Impulse.cs:104-123'
sources:
  - source: '3D 打印（gsx_modchip_shock_baton）'
    detail: '对应芯片在维克丝军械库 2 级货页出售（合同 II 与对应资格，基准价 310）；芯片进度 30，消耗 2 块废金属和 1 卷 3D 打印耗材，一次出 1 根警棍；芯片标了金属件，打印机要装金属打印模组，近战批量模组每装一个再加 1 根。（据 GunsmithExpansion/NightShop.cs:179、GunsmithExpansion/NightShop.cs:580-609、GunsmithExpansion/Production.cs:173-185、GunsmithExpansion/Production.cs:248-263、GunsmithExpansion/FinishPrintingPatch.cs:58-72、GunsmithExpansion/Progression.cs:65-76）'
related:
  - 'gsx_impulse_battery'
  - 'gsx_modchip_shock_baton'
  - 'gsx_stun_prod'
  - 'gsx_modchip_stun_prod'
  - 'gsx_modchip_impulse_battery'
notes: '价格 100、占 6×1；WEAPON / MELEE_WEAPON，自带 1 级违禁；装上大容量能量电池后价值涨到 160，违禁等级不变。对应芯片本体价值 260、图标用金属芯片 printer_chip4，配方虽只用废金属和耗材，metal 标记仍强制要求金属打印模组（据 GunsmithExpansion/Impulse.cs:64、GunsmithExpansion/Impulse.cs:68-80、GunsmithExpansion/Impulse.cs:113-123、GunsmithExpansion/Production.cs:173-185、GunsmithExpansion/Production.cs:250、GunsmithExpansion/Production.cs:263）。'
---
