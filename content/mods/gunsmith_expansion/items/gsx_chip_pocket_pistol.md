---
item_id: 'gsx_chip_pocket_pistol'
mod: 'gunsmith_expansion'
usage:
  - type: 'craft'
    text: '插进打印机芯片槽：进度 50，用 3 卷 3D 打印耗材打出一整把蝰蛇 .22 手枪，塑料整枪打印，不需要框架与枪械零件。'
    source: '据 Printing.cs:102-109、Printing.cs:236-247'
  - type: 'use'
    text: '合同 I 之后上架的整枪芯片；「地下枪匠」开局直接送一张，另给 4 卷耗材，等于开局就能自己补蝰蛇。'
    source: '据 zh.csv:217、Perks.cs:65-70'
  - type: 'limit'
    text: '打出来的蝰蛇口径是 22，能吃 10 毫米口径改装套件；改装时按塑料枪多扣 10 点可靠性（同样打 .22 的五七不扣）。'
    source: '据 Guns.cs:41、Caliber.cs:70-73、Caliber.cs:11-15'
sources:
  - source: '维克丝的军械库'
    detail: '合同 I 与一级资格到位后才挂板，基准价 360；芯片在折扣范围内，订单簿与「黑市人脉」都能压价。（据 NightShop.cs:132、NightShop.cs:309-313、NightShop.cs:550-609）'
  - source: '「地下枪匠」开局'
    detail: '选这个开局会直接在后柜台放一张这型芯片，同时给 4 卷耗材与 100 点电量的旧打印机。（据 Perks.cs:65-70、Perks.cs:115-127）'
related:
  - 'gsx_pocket_pistol'
  - 'gsx_chip_compact_smg'
  - 'gsx_chip_pouch'
  - 'gsx_caliber_kit_10'
notes: '基础价 300、占 1×1（据 Printing.cs:105、Printing.cs:238）。蝰蛇本身价格 120、违禁 1 级（据 Guns.cs:103）；她店里这把枪挂 210，非致命枪守卫10 只要 175，值不值就看耗材能不能自己供上（据 NightShop.cs:56-58）。'
---
