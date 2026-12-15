---
item_id: 'gsx_voltage_delimiter'
mod: 'gunsmith_expansion'
usage:
  - type: 'drag-target'
    text: '拖到简易电击刺棒或脉冲手枪上：消耗这枚解除器，给武器挂上 GSX_IMPULSE_LETHAL_TAG、价值 +60，并调用 ContrabandHelper.InitContrabandItem 把武器设为 2 级违禁品；提示栏显示“电压限制已解除：致命”。'
    source: '据 GunsmithExpansion/Impulse.cs:40-46、GunsmithExpansion/Impulse.cs:83-146、Localization/zh.csv:72'
  - type: 'limit'
    text: '适配名单只有简易电击刺棒和脉冲手枪，脉冲警棍装不上；同一把武器已有标签后不能再装第二枚，源码也没有卸载或恢复非致命的路径。'
    source: '据 GunsmithExpansion/Impulse.cs:32-47、GunsmithExpansion/Impulse.cs:104-130'
  - type: 'use'
    text: '解除器自身是 TOOL、价值 60、自带 1 级违禁；按武器原价加上这 60：简易电击刺棒 50→110，脉冲手枪 210→270，二者都变为 2 级违禁品。'
    source: '据 GunsmithExpansion/Impulse.cs:40-46、GunsmithExpansion/Impulse.cs:62-65、GunsmithExpansion/Impulse.cs:113-130'
sources:
  - source: '3D 打印（gsx_modchip_voltage_delimiter）'
    detail: '先从维克丝军械库买对应芯片（3 级货，合同 III 与对应资格，基准价 310）；芯片装进打印机后进度 40，花 1 个电子元件（普通）和 1 块废金属一次出 2 个解除器，不需要金属打印模组。（据 GunsmithExpansion/NightShop.cs:182、GunsmithExpansion/NightShop.cs:580-609、GunsmithExpansion/Production.cs:211-222、GunsmithExpansion/Production.cs:248-263、GunsmithExpansion/Progression.cs:65-76）'
    probability: '每次打印必得 2 个（据 GunsmithExpansion/Production.cs:220）'
related:
  - 'gsx_stun_prod'
  - 'gsx_pulse_pistol'
  - 'gsx_modchip_voltage_delimiter'
  - 'gsx_modchip_stun_prod'
  - 'gsx_modchip_pulse_pistol'
notes: '价格 60、占 2×1；TOOL，自身违禁 1 级，带金属音效；装上后武器永久变为 2 级违禁且价值 +60，脉冲警棍与其它武器都不在适配表里（据 GunsmithExpansion/Impulse.cs:40-46、GunsmithExpansion/Impulse.cs:62、GunsmithExpansion/Impulse.cs:83-130）。'
---
