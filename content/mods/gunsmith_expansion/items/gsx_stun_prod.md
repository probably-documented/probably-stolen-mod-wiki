---
item_id: 'gsx_stun_prod'
mod: 'gunsmith_expansion'
usage:
  - type: 'use'
    text: '成品是 WEAPON + MELEE_WEAPON 的接触式电击近战武器：价值 50、无违禁；文案称用废金属和电池改装的赶牛电击棒，限压器完好时接触电击不致命。它不算枪械、无需许可证，想买近战武器的顾客会收走它。'
    source: '据 GunsmithExpansion/Impulse.cs:63、GunsmithExpansion/Impulse.cs:68-80、Localization/zh.csv:61-62、Localization/zh.csv:1035-1037'
  - type: 'drag-target'
    text: '可吃限压解除器（gsx_voltage_delimiter）：拖上去后消耗解除器，武器价值 50→110，挂上 GSX_IMPULSE_LETHAL_TAG 并永久变为 2 级违禁品，提示栏显示“电压限制已解除：致命”。'
    source: '据 GunsmithExpansion/Impulse.cs:40-46、GunsmithExpansion/Impulse.cs:104-146、Localization/zh.csv:70-72'
  - type: 'limit'
    text: '它不吃警棍专属的大容量能量电池（gsx_impulse_battery），电池的适配表只有脉冲警棍；解除器装上后也没有恢复非致命的卸载路径。'
    source: '据 GunsmithExpansion/Impulse.cs:32-47、GunsmithExpansion/Impulse.cs:104-130'
sources:
  - source: '3D 打印（gsx_modchip_stun_prod）'
    detail: '对应芯片在维克丝军械库 1 级货页出售（合同 I 与对应资格，基准价 240）；芯片进度 20，消耗 2 块废金属和 1 卷 3D 打印耗材，一次打出 2 根简易电击刺棒；打印机装近战批量模组时每模组额外追加 1 根。（据 GunsmithExpansion/NightShop.cs:178、GunsmithExpansion/NightShop.cs:580-609、GunsmithExpansion/Production.cs:161-172、GunsmithExpansion/FinishPrintingPatch.cs:58-72、GunsmithExpansion/Progression.cs:65-76）'
related:
  - 'gsx_voltage_delimiter'
  - 'gsx_modchip_stun_prod'
  - 'gsx_shock_baton'
  - 'gsx_modchip_shock_baton'
  - 'gsx_pulse_pistol'
notes: '价格 50、占 9×2；WEAPON / MELEE_WEAPON，无违禁，新建时未装解除器；装上后价值 110、永久 2 级违禁。对应芯片本体价值 200，成品刺棒本体只值 50（据 GunsmithExpansion/Impulse.cs:63、GunsmithExpansion/Impulse.cs:68-80、GunsmithExpansion/Impulse.cs:113-123、GunsmithExpansion/Production.cs:169-171）。'
---
