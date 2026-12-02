---
item_id: 'gsx_module_nozzle'
mod: 'gunsmith_expansion'
usage:
  - type: 'drag-target'
    text: '装进 3D 打印机的模组槽:初始化成打印机模组,性能 −25、效率 0,三个模组里只有它不额外耗电,代价只是慢一点。'
    source: '据 GunsmithExpansion/Production.cs:123、GunsmithExpansion/Production.cs:147-157'
  - type: 'use'
    text: '每次打印出成品枪时,把它的基础属性按件数往上乘:一件 +20%,两件 +40% 封顶;加成写在打印结算里,修枪、翻新不触发。'
    source: '据 GunsmithExpansion/NozzlePatch.cs:20-35'
  - type: 'use'
    text: '只对塑料整体打印的成品枪有用:蝰蛇、大黄蜂、守卫10三把。打框架、打配件、复装弹药都不吃这条加成。'
    source: '据 GunsmithExpansion/NozzlePatch.cs:24-30、GunsmithExpansion/Guns.cs:59、GunsmithExpansion/Printing.cs:118-125'
  - type: 'limit'
    text: '装两件就封顶,第三件不再加属性,只继续扣速度;要再快就得把多出来的那件换成别的模组。'
    source: '据 GunsmithExpansion/NozzlePatch.cs:26、GunsmithExpansion/Production.cs:123'
sources:
  - source: '维克丝的军械库'
    detail: '库存等级 1,合同 I 与对应资格到位就挂;基准价 490,在本体价值 350 之上加价四成,是货架第三页靠前的扩展件。(据 GunsmithExpansion/NightShop.cs:125、GunsmithExpansion/NightShop.cs:548-609)'
related:
  - 'gsx_module_cnc_series'
  - 'gsx_module_ammo_batch'
  - 'gsx_pocket_pistol'
  - 'gsx_compact_smg'
notes: '单价 350、MODULE 品类,图标沿用原版 module_black_4(据 GunsmithExpansion/Production.cs:123);加成的判定是“带 ADV_GUN_TAG、不带 GUN_FRAME_TAG”,所以打印出来的守卫10也会被提到全新状态(据 GunsmithExpansion/NozzlePatch.cs:24-34)。'
---
