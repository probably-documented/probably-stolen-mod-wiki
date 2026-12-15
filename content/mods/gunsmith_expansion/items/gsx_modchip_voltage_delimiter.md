---
item_id: 'gsx_modchip_voltage_delimiter'
mod: 'gunsmith_expansion'
usage:
  - type: 'craft'
    text: '插进 3D 打印机的芯片槽：进度 40，消耗 1 个电子元件（普通）和 1 块废金属，一次打印出 2 个限压解除器；芯片没标金属件，不需要金属打印模组。'
    source: '据 GunsmithExpansion/Production.cs:211-222、GunsmithExpansion/Production.cs:248-267'
  - type: 'use'
    text: '成品解除器本身是 TOOL、价值 60、自带 1 级违禁，只对简易电击刺棒或脉冲手枪使用：装上后武器价值 +60 并永久变为 2 级违禁品，自身不能装到脉冲警棍上。'
    source: '据 GunsmithExpansion/Impulse.cs:40-46、GunsmithExpansion/Impulse.cs:62、GunsmithExpansion/Impulse.cs:104-123、Localization/zh.csv:70-71'
  - type: 'use'
    text: '解除器与武器是一次性装配：装一次就消耗，每把武器只能装一枚；它不触发近战批量模组的追加，那个追加只认脉冲三件套武器。'
    source: '据 GunsmithExpansion/Impulse.cs:104-130、GunsmithExpansion/FinishPrintingPatch.cs:58-72、GunsmithExpansion/Impulse.cs:24'
  - type: 'sell'
    text: '军械库 3 级货，基准价 310；芯片本体价值 260，芯片带 PRINTER_CHIP_TAG，订单簿与黑市人脉折扣生效，最低压到基准价 75%。'
    source: '据 GunsmithExpansion/NightShop.cs:182、GunsmithExpansion/NightShop.cs:302-330、GunsmithExpansion/Production.cs:219-221'
sources:
  - source: '3D 打印（gsx_modchip_voltage_delimiter）'
    detail: '对应芯片在维克丝军械库 3 级货页出售（合同 III 与对应资格，基准价 310）；把芯片插进打印机，进度 40、投入 1 个电子元件（普通）和 1 块废金属，一次出 2 个解除器，不需要金属打印模组。（据 GunsmithExpansion/NightShop.cs:182、GunsmithExpansion/NightShop.cs:580-609、GunsmithExpansion/Production.cs:211-222、GunsmithExpansion/Production.cs:248-263）'
    probability: '每次打印必得 2 个（据 GunsmithExpansion/Production.cs:220）'
related:
  - 'gsx_voltage_delimiter'
  - 'gsx_stun_prod'
  - 'gsx_pulse_pistol'
  - 'gsx_modchip_pulse_pistol'
  - 'gsx_modchip_stun_prod'
notes: '价格 260、图标用塑料芯片 printer_chip2；一轮出 2 个所以物品名带 x2。成品解除器已是 1 级违禁，装上武器后武器升到 2 级违禁且价值 +60（据 GunsmithExpansion/Production.cs:211-222、GunsmithExpansion/Production.cs:250-251、GunsmithExpansion/Impulse.cs:62、GunsmithExpansion/Impulse.cs:113-123）。'
---
