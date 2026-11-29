---
item_id: 'gsx_modchip_heavy_suppressor'
mod: 'gunsmith_expansion'
usage:
  - type: 'craft'
    text: '插进 3D 打印机的芯片槽,投 5 块废金属,进度 30,打出一件重型消音器;它同样标了金属件,机器里没装金属打印模组就开不了工。'
    source: '据 GunsmithExpansion/Production.cs:98-106、GunsmithExpansion/Production.cs:134-142'
  - type: 'limit'
    text: '重型消音器只占消音器槽,槽位由枪身决定:有消音器槽的枪都能装,没开这个槽的枪打出来也用不上,和枪管槽的枪口装置不冲突。'
    source: '据 GunsmithExpansion/GunMods.cs:51、GunsmithExpansion/GunMods.cs:80-82'
  - type: 'sell'
    text: '她是按合同 II 才把这枚挂出来的,标价 480,是七枚配件芯片里最贵的一枚;芯片不参与贴价保护,订单簿和黑市人脉的折扣能压下来。'
    source: '据 GunsmithExpansion/NightShop.cs:149、GunsmithExpansion/NightShop.cs:303-330'
  - type: 'use'
    text: '做出来的成品是火力 −5、外观 +40、后坐力 +30、人机 −10 的多口径消音器,消音与稳定枪口都写在描述里;要不要为它开一条金属打印线,看店里有没有常客收消音器。'
    source: '据 GunsmithExpansion/GunMods.cs:51、Localization/zh.csv:38'
sources:
  - source: '维克丝的军械库'
    detail: '库存等级 2 的芯片,合同 II 与对应资格齐了才上板;基准价 480,比成品重型消音器的 160 价值高出三倍。(据 GunsmithExpansion/NightShop.cs:149、GunsmithExpansion/NightShop.cs:548-609)'
related:
  - 'gsx_heavy_suppressor'
  - 'gsx_modchip_folding_stock'
  - 'gsx_modchip_reinforced_frame'
  - 'gsx_chip_pouch'
notes: '芯片价值 400、图标用 printer_chip4 的金属芯片图(据 GunsmithExpansion/Production.cs:104、GunsmithExpansion/Production.cs:129);5 块废金属按她店里 13 一块算要 65,成品才值 160,这枚芯片的价值主要在于绕开许可证直接造消音器(据 GunsmithExpansion/NightShop.cs:92、GunsmithExpansion/GunMods.cs:51)。'
---
