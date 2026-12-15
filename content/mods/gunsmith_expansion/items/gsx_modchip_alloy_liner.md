---
item_id: 'gsx_modchip_alloy_liner'
mod: 'gunsmith_expansion'
usage:
  - type: 'craft'
    text: '插进打印机芯片槽：进度 60，吃 1 块完美纯度金属锭加 1 块废金属，一次出 2 个合金枪管内衬；它标了金属件，打印机要装金属打印模组，还带 GSX_PERFECT_INGOTS 条件——投入格里的金属锭必须全部完美纯度，否则不肯开工。'
    source: '据 GunsmithExpansion/Production.cs:136-148、GunsmithExpansion/Production.cs:248-267、GunsmithExpansion/RareMaterials.cs:89-163'
  - type: 'use'
    text: '成品是特殊槽配件：可靠性 +40、人机工效 −15，其余四项不动；芯片一轮出 2 个，名字带 x2。'
    source: '据 GunsmithExpansion/GunMods.cs:71、GunsmithExpansion/GunMods.cs:80-111、GunsmithExpansion/Production.cs:145、GunsmithExpansion/Production.cs:251'
  - type: 'limit'
    text: '合金枪管内衬与强化框架同属 internal_springs 互斥组，同一把枪不能同时装这两件；它自己只占一个特殊槽。'
    source: '据 GunsmithExpansion/GunMods.cs:71、GunsmithExpansion/GunMods.cs:76-77'
  - type: 'sell'
    text: '军械库 3 级货，标价 720；芯片本体价值 600，是十五枚配件芯片里第二贵的一枚，仅次于弹道瞄具芯片的 900。'
    source: '据 GunsmithExpansion/NightShop.cs:176、GunsmithExpansion/NightShop.cs:576-609、GunsmithExpansion/Production.cs:146-159'
sources:
  - source: '维克丝军械库'
    detail: '芯片货页，库存等级 3，合同 III 与对应资格到位才挂；基准价 720，成品合金枪管内衬价值 280。（据 GunsmithExpansion/NightShop.cs:176、GunsmithExpansion/NightShop.cs:580-609、GunsmithExpansion/GunMods.cs:71）'
related:
  - 'gsx_alloy_liner'
  - 'gsx_modchip_ballistic_sight'
  - 'gsx_reinforced_frame'
  - 'gsx_modchip_reinforced_frame'
  - 'gsx_chip_pouch'
notes: '价格 600、图标用金属芯片 printer_chip4（据 GunsmithExpansion/Production.cs:146-147、GunsmithExpansion/Production.cs:250）。配方要看投入格全为完美纯度金属锭：完美纯度金属锭可开维克丝 3 级 950 的带追踪器的包裹一次得 4 个（冷却 7 天，开包算赃物），也可等密封武器箱开箱 10% 追加拿到的 1 个（据 GunsmithExpansion/NightShop.cs:117、GunsmithExpansion/RareMaterials.cs:43-50、GunsmithExpansion/RareMaterials.cs:196-210、GunsmithExpansion/RareMaterials.cs:225-236、Localization/zh.csv:625）。'
---
