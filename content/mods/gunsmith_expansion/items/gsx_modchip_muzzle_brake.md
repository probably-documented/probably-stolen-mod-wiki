---
item_id: 'gsx_modchip_muzzle_brake'
mod: 'gunsmith_expansion'
usage:
  - type: 'craft'
    text: '插进 3D 打印机的芯片槽,投 4 块废金属,进度 24,一次打出 2 件枪口制退器;七枚配件芯片里只有它是成对出货,材料按一对算。'
    source: '据 GunsmithExpansion/Production.cs:60-67、GunsmithExpansion/Production.cs:134-142'
  - type: 'limit'
    text: '枪口制退器占枪管槽,没有枪型限定,带枪管槽的枪都能装;它和消音器槽上的重型消音器是两个槽位,同一把枪可以各装一件。'
    source: '据 GunsmithExpansion/GunMods.cs:50、GunsmithExpansion/GunMods.cs:76-82'
  - type: 'sell'
    text: '合同 I 就挂板,标价 310;芯片不吃贴价保护,订单簿与黑市人脉的折扣照算。'
    source: '据 GunsmithExpansion/NightShop.cs:145、GunsmithExpansion/NightShop.cs:303-330'
  - type: 'use'
    text: '成品是外观 +5、后坐力 +35 的枪管件,火力、可靠性、人机、精准都不动;单件只值 70,自己打主要是拿量去喂改装爱好者和配件箱常客。'
    source: '据 GunsmithExpansion/GunMods.cs:50、GunsmithExpansion/GunMods.cs:76-79'
sources:
  - source: '维克丝的军械库'
    detail: '芯片货第一页,库存等级 1,合同 I 与对应资格齐了才有;基准价 310,成品枪口制退器只值 70。(据 GunsmithExpansion/NightShop.cs:145、GunsmithExpansion/NightShop.cs:548-609)'
related:
  - 'gsx_muzzle_brake'
  - 'gsx_modchip_match_trigger'
  - 'gsx_modchip_heavy_suppressor'
  - 'gsx_crate_parts'
notes: '芯片价值 260、图标是塑料芯片的 printer_chip2(据 GunsmithExpansion/Production.cs:66、GunsmithExpansion/Production.cs:129);4 块废金属按她店里 13 一块算 52,一对成品 140,扣掉材料每轮净 88,先把 260 的芯片钱打回来再谈利润(据 GunsmithExpansion/NightShop.cs:92、GunsmithExpansion/GunMods.cs:50)。'
---
