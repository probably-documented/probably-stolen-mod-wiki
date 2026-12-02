---
item_id: 'gsx_modchip_mag_10_ext'
mod: 'gunsmith_expansion'
usage:
  - type: 'craft'
    text: '插进 3D 打印机的芯片槽,投 2 卷 3D 打印耗材加 1 块废金属,进度 60,打出一件聚合物加长 10 毫米弹匣;它是六枚配件芯片里唯一要耗材的,进度也最长,但只靠塑料与一块废金属,不用金属打印模组。'
    source: '据 GunsmithExpansion/Production.cs:77-88、GunsmithExpansion/Production.cs:134-142'
  - type: 'limit'
    text: '弹匣只能上带 10 毫米可拆弹匣槽的枪:本 mod 里是“远瞻”卡宾枪与“炸鸡”ZHA-J1;原版的重型自制手枪、格洛克机匣和“和平使者”也在同一个许可表里。'
    source: '据 GunsmithExpansion/GunMods.cs:53、GunsmithExpansion/Guns.cs:43'
  - type: 'sell'
    text: '合同 II 之后挂板,标价 420;和别的配件芯片一样,她的贴价保护不拦芯片,订单簿与黑市人脉的折扣都算数。'
    source: '据 GunsmithExpansion/NightShop.cs:147、GunsmithExpansion/NightShop.cs:303-330'
  - type: 'use'
    text: '成品是火力 +35、外观 +10、人机 −10 的加长弹匣,主要换火力;同一把枪的弹匣槽只放一件,再打第二件只能卖或留给别的 10 毫米枪。'
    source: '据 GunsmithExpansion/GunMods.cs:53、GunsmithExpansion/GunMods.cs:86-88'
sources:
  - source: '维克丝的军械库'
    detail: '芯片货的第三页,库存等级 2,要合同 II 与对应资格;基准价 420,而成品加长弹匣本体只值 85。(据 GunsmithExpansion/NightShop.cs:147、GunsmithExpansion/NightShop.cs:548-609)'
related:
  - 'gsx_mag_10_ext'
  - 'gsx_carbine'
  - 'gsx_fries'
  - 'gsx_modchip_reinforced_frame'
notes: '芯片价值 350、图标是塑料芯片的 printer_chip2(据 GunsmithExpansion/Production.cs:87、GunsmithExpansion/Production.cs:129);2 卷耗材按她店里 16 一卷、1 块废金属 13,单件材料成本 45 上下,成品 85,一枚芯片要打九件上下才把芯片本钱摊平(据 GunsmithExpansion/NightShop.cs:100、GunsmithExpansion/NightShop.cs:92、GunsmithExpansion/GunMods.cs:53)。'
---
