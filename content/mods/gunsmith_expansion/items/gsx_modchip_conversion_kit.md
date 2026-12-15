---
item_id: 'gsx_modchip_conversion_kit'
mod: 'gunsmith_expansion'
usage:
  - type: 'craft'
    text: '插进 3D 打印机的芯片槽：进度 36，吃 1 块金属锭加 3 块废金属，一次打出 2 个致命改装套件；芯片标了金属件，打印机要装金属打印模组才开工。'
    source: '据 GunsmithExpansion/Production.cs:123-135、GunsmithExpansion/Production.cs:248-263'
  - type: 'use'
    text: '成品套件只装“守卫”10与“破暴”的特殊槽：火力 +75% 并额外 +8，可靠性 −10% 并额外 −3；装上后枪永久多出违禁标记，把套件拆下来也仍是违禁品。'
    source: '据 GunsmithExpansion/LessLethal.cs:145-156、GunsmithExpansion/LessLethal.cs:180-207'
  - type: 'limit'
    text: '店里有武器许可证 I 时，套件本身从违禁品变成受限物品；许可证没了又变回违禁品。货架上卖的是芯片，不是现成套件。'
    source: '据 GunsmithExpansion/LessLethal.cs:98-143、GunsmithExpansion/LessLethal.cs:154-156、GunsmithExpansion/Production.cs:125-134'
  - type: 'sell'
    text: '合同 I 起在维克丝的板子上标价 330，芯片本体价值 275；芯片带 PRINTER_CHIP_TAG，属于货单里的芯片货。'
    source: '据 GunsmithExpansion/NightShop.cs:175、GunsmithExpansion/NightShop.cs:576-609、GunsmithExpansion/Production.cs:131-133、GunsmithExpansion/Production.cs:254'
sources:
  - source: '维克丝军械库'
    detail: '芯片货页，库存等级 1，合同 I 与对应资格到位才挂；基准价 330，芯片本体价值 275，成品套件本身价值 90。（据 GunsmithExpansion/NightShop.cs:175、GunsmithExpansion/NightShop.cs:580-609、GunsmithExpansion/Production.cs:125-134、GunsmithExpansion/LessLethal.cs:150）'
related:
  - 'gsx_conversion_kit'
  - 'gsx_ll_pistol'
  - 'gsx_riot_gun'
  - 'gsx_modchip_match_trigger'
  - 'gsx_chip_pouch'
notes: '价格 275、图标用金属芯片 printer_chip4；一轮出 2 个套件，所以名字带 x2（据 GunsmithExpansion/Production.cs:123-134、GunsmithExpansion/Production.cs:250-251）。成品套件价值 90、违禁 1 级，芯片要靠反复打印摊平本钱（据 GunsmithExpansion/LessLethal.cs:150-156、GunsmithExpansion/Production.cs:133）。'
---
