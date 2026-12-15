---
item_id: 'gsx_press_caseless'
mod: 'gunsmith_expansion'
usage:
  - type: 'craft'
    text: '插进打印机芯片槽：进度 30，吃 1 卷 3D 打印耗材加 2 块废金属，完成时出 4 发压制无壳.22子弹；打印机必须带金属打印模组。'
    source: '据 GunsmithExpansion/Workshop.cs:808-838、Localization/zh.csv:450-451'
  - type: 'use'
    text: '它是压制机芯片（Workshop.IsPress 判定为真）：每装一枚带 GSX_AMMO_BATCH_MODULE_TAG 的批量复装模组，完成时按模组数量额外各追加 1 份产出，材料不变。'
    source: '据 GunsmithExpansion/Workshop.cs:795-805、GunsmithExpansion/FinishPrintingPatch.cs:58-72、GunsmithExpansion/Production.cs:240-246'
  - type: 'process'
    text: '产出的压制无壳.22子弹口径标 220、违禁 2 级，给 Cobra 这类无壳枪用，打完不留弹壳；2 级无壳弹订单也要求枪的口径是 220。'
    source: '据 GunsmithExpansion/Ammo.cs:17、GunsmithExpansion/Ammo.cs:26、GunsmithExpansion/Ammo.cs:31-42、GunsmithExpansion/Workshop.cs:715-728、GunsmithExpansion/ProbablyNuclear.cs:10-14、Localization/zh.csv:448-449'
sources:
  - source: '维克丝军械库'
    detail: '库存等级 2，标价 510，芯片本体价值 400；只有启用了 probably_nuclear 模组时才会挂出来，没启用的话整条货单会跳过它。（据 GunsmithExpansion/NightShop.cs:144、GunsmithExpansion/NightShop.cs:588、GunsmithExpansion/NightShop.cs:576-609）'
related:
  - 'gsx_ammo_220'
  - 'gsx_module_ammo_batch'
  - 'gsx_press_45'
  - 'gsx_press_12'
  - 'gsx_chip_pouch'
notes: '价格 400、占 1×1；贴图用 gsx_press_chip，和四张复装机芯片共用同一套压制机图标（据 GunsmithExpansion/Workshop.cs:189、GunsmithExpansion/Workshop.cs:817-838）。产出的无壳 .22 单发价值 20，整轮材料是 1 卷耗材加 2 块废金属（据 GunsmithExpansion/Ammo.cs:26、GunsmithExpansion/Workshop.cs:814）。'
---
