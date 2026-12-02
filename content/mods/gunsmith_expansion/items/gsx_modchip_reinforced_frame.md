---
item_id: 'gsx_modchip_reinforced_frame'
mod: 'gunsmith_expansion'
usage:
  - type: 'craft'
    text: '插进 3D 打印机的芯片槽,投 4 块废金属,进度 40,打出一件强化框架;它标了金属件,打印机里要先装金属打印模组才能开工。'
    source: '据 GunsmithExpansion/Production.cs:89-97、GunsmithExpansion/Production.cs:134-142'
  - type: 'limit'
    text: '强化框架占特殊槽,和抛光套筒、金色镶嵌共用一个位置,但不在那两件的互斥组里;它自己也不限定枪型,有特殊槽的枪都能上。'
    source: '据 GunsmithExpansion/GunMods.cs:57、GunsmithExpansion/GunMods.cs:92-94、GunsmithExpansion/GunMods.cs:62'
  - type: 'sell'
    text: '合同 II 之后才挂,标价 420;芯片不参与贴价保护,订单簿与黑市人脉的折扣都能叠。'
    source: '据 GunsmithExpansion/NightShop.cs:148、GunsmithExpansion/NightShop.cs:303-330'
  - type: 'use'
    text: '成品是可靠性 +30、后坐力 +10、人机 −10 的框架加强件,拿人机换卡壳风险;给常出故障的枪用比给新枪用更值。'
    source: '据 GunsmithExpansion/GunMods.cs:57、Localization/zh.csv:54'
sources:
  - source: '维克丝的军械库'
    detail: '芯片货第三页,库存等级 2,合同 II 与对应资格到位才上板;基准价 420,成品强化框架本体价值 120。(据 GunsmithExpansion/NightShop.cs:148、GunsmithExpansion/NightShop.cs:548-609)'
related:
  - 'gsx_reinforced_frame'
  - 'gsx_modchip_mag_10_ext'
  - 'gsx_modchip_heavy_suppressor'
  - 'gsx_chip_pouch'
notes: '芯片价值 350、图标用金属芯片的 printer_chip4(据 GunsmithExpansion/Production.cs:95、GunsmithExpansion/Production.cs:129);4 块废金属 52 上下,成品 120,单件利润不错,但芯片本钱要打五件上下才回来(据 GunsmithExpansion/NightShop.cs:92、GunsmithExpansion/GunMods.cs:57)。'
---
