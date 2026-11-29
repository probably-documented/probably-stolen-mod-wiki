---
item_id: 'gsx_modchip_match_trigger'
mod: 'gunsmith_expansion'
usage:
  - type: 'craft'
    text: '插进 3D 打印机的芯片槽,投 4 块废金属,进度 20,打出一枚竞赛扳机;进度是六枚配件芯片里最短的,也不用金属打印模组,普通打印机就能跑。'
    source: '据 GunsmithExpansion/Production.cs:45-51、GunsmithExpansion/Production.cs:127-144'
  - type: 'limit'
    text: '扳机占特殊槽,和抛光套筒、金色镶嵌同一个槽,但只有后两件彼此互斥;竞赛扳机不算进那个互斥组,能和其中一件同时装着。'
    source: '据 GunsmithExpansion/GunMods.cs:56、GunsmithExpansion/GunMods.cs:92-94、GunsmithExpansion/GunMods.cs:62'
  - type: 'sell'
    text: '合同 I 就能买,标价 300;芯片跳过贴价保护,订单簿与黑市人脉的折扣都能吃。'
    source: '据 GunsmithExpansion/NightShop.cs:143、GunsmithExpansion/NightShop.cs:303-330'
  - type: 'use'
    text: '成品是人机 +20、精准 +20、其余四项不动的改装扳机;它是少数只加人机与精准、不带任何负项的特殊件,配远距离订单很顺手。'
    source: '据 GunsmithExpansion/GunMods.cs:56、Localization/zh.csv:50'
sources:
  - source: '维克丝的军械库'
    detail: '芯片货第一页,库存等级 1,合同 I 与对应资格到位就挂;基准价 300,成品竞赛扳机本身价值 110。(据 GunsmithExpansion/NightShop.cs:143、GunsmithExpansion/NightShop.cs:548-609)'
related:
  - 'gsx_match_trigger'
  - 'gsx_modchip_angled_grip'
  - 'gsx_modchip_muzzle_brake'
  - 'gsx_chip_pouch'
notes: '芯片价值 250、图标用塑料芯片的 printer_chip2(据 GunsmithExpansion/Production.cs:50、GunsmithExpansion/Production.cs:129);进度 20、4 块废金属,单件材料 52 上下,成品卖 110,打一件就把材料钱赚回来,芯片本钱另算(据 GunsmithExpansion/NightShop.cs:92、GunsmithExpansion/GunMods.cs:56)。'
---
