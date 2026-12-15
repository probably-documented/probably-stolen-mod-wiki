---
item_id: 'gsx_modchip_ballistic_sight'
mod: 'gunsmith_expansion'
usage:
  - type: 'craft'
    text: '插进打印机芯片槽：进度 80，吃 1 块完美纯度金属锭加 4 个普通电子元件，一次出 2 个弹道瞄具；芯片虽标成塑料芯片（printer_chip2）且没挂金属打印模组要求，却带 GSX_PERFECT_INGOTS——投入格里的金属锭必须全部完美纯度，非完美锭也不计入材料。'
    source: '据 GunsmithExpansion/Production.cs:149-160、GunsmithExpansion/Production.cs:248-267、GunsmithExpansion/RareMaterials.cs:107-114、GunsmithExpansion/RareMaterials.cs:132-164'
  - type: 'use'
    text: '成品是导轨槽配件：精准 +50、外观 +5、可靠性 −10，其余三项不变；一轮出 2 个，名字带 x2。'
    source: '据 GunsmithExpansion/GunMods.cs:72、GunsmithExpansion/GunMods.cs:80-111、GunsmithExpansion/Production.cs:157-158、GunsmithExpansion/Production.cs:251'
  - type: 'limit'
    text: '它和 2 倍瞄准镜、全息瞄准镜共用导轨槽；精准加成最高，但会掉可靠性和一点外观，描述也写明电路经不起冲击。'
    source: '据 GunsmithExpansion/GunMods.cs:58-59、GunsmithExpansion/GunMods.cs:72、Localization/zh.csv:622-623'
  - type: 'sell'
    text: '军械库 3 级货，标价 1080；芯片本体价值 900，是全套十五枚配件芯片里最贵的一枚。'
    source: '据 GunsmithExpansion/NightShop.cs:177、GunsmithExpansion/NightShop.cs:580-609、GunsmithExpansion/Production.cs:158-159'
sources:
  - source: '维克丝军械库'
    detail: '芯片货页，库存等级 3，合同 III 与对应资格到位才挂；基准价 1080，成品弹道瞄具价值 480。（据 GunsmithExpansion/NightShop.cs:177、GunsmithExpansion/NightShop.cs:580-609、GunsmithExpansion/GunMods.cs:72）'
related:
  - 'gsx_ballistic_sight'
  - 'gsx_modchip_alloy_liner'
  - 'gsx_scope_2x'
  - 'gsx_holo_sight'
  - 'gsx_chip_pouch'
notes: '价格 900、图标沿用塑料芯片 printer_chip2（因为配方没标 metal）、成品弹道瞄具价值 480（据 GunsmithExpansion/Production.cs:151-159、GunsmithExpansion/Production.cs:250、GunsmithExpansion/GunMods.cs:72）。同样吃完美纯度金属锭：带追踪器的包裹一次给 4 个，密封武器箱开箱有 10% 追加 1 个（据 GunsmithExpansion/NightShop.cs:117、GunsmithExpansion/RareMaterials.cs:196-210、GunsmithExpansion/RareMaterials.cs:225-236）。'
---
