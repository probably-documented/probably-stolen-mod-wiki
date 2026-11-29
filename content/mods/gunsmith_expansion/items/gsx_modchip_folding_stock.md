---
item_id: 'gsx_modchip_folding_stock'
mod: 'gunsmith_expansion'
usage:
  - type: 'craft'
    text: '插进 3D 打印机的芯片槽,投 3 块废金属,把进度推到 30,打出一件折叠枪托;这张芯片标了金属件,打印机里得先装金属打印模组才肯开工。'
    source: '据 GunsmithExpansion/Production.cs:68-76、GunsmithExpansion/Production.cs:134-142'
  - type: 'limit'
    text: '打出来的枪托只能上“和平使者”冲锋枪与“壁垒”霰弹枪:枪托槽只开在这两把原版枪身上,蝰蛇、远瞻这类没有枪托槽的枪装了也没处放。'
    source: '据 GunsmithExpansion/GunMods.cs:54、GunsmithExpansion/Guns.cs:47、GunsmithExpansion/GunMods.cs:89-91'
  - type: 'sell'
    text: '维克丝按合同 II 挂板,标价 360;她那套“折后价不低于价值 1.2 倍才让利”的判定直接跳过芯片,订单簿与黑市人脉的折扣照常叠上去。'
    source: '据 GunsmithExpansion/NightShop.cs:146、GunsmithExpansion/NightShop.cs:303-330'
  - type: 'limit'
    text: '这枚芯片只在她那张货单上:零件箱的常见表与稀有表列的都是成品配件,没有芯片;退役枪匠的货里也只补斜握把那一枚芯片。'
    source: '据 GunsmithExpansion/Crates.cs:26-58、GunsmithExpansion/Workshop.cs:295-313'
sources:
  - source: '维克丝的军械库'
    detail: '夜间军火铺第三页的芯片货,库存等级 2,要合同 II 与对应资格;基准价 360,芯片尺寸与枪械芯片同档。(据 GunsmithExpansion/NightShop.cs:146、GunsmithExpansion/NightShop.cs:548-609)'
related:
  - 'gsx_folding_stock'
  - 'gsx_modchip_angled_grip'
  - 'gsx_modchip_heavy_suppressor'
  - 'gsx_chip_pouch'
notes: '芯片价值 300,图标用原版 printer_chip4,和塑料芯片在图标上就分得开(据 GunsmithExpansion/Production.cs:74、GunsmithExpansion/Production.cs:129);折叠枪托成品只值 95,一枚芯片能反复打,回本靠的是不用再等她按等级上架(据 GunsmithExpansion/GunMods.cs:54、GunsmithExpansion/NightShop.cs:72)。'
---
