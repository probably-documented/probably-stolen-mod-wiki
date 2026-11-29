---
item_id: 'gw_gun_ak103'
mod: 'deep_space_armory'
usage:
  - type: 'craft'
    text: '和 AK105 共用同一条升阶路线：数控机床插革命军芯片，枪位放一把 AK74，另交 1 个革命军零件与 1 个高精组件，工作量 115；配件要先卸下，开工后 AK74 被销毁。'
    source: '据 GunsContent.cs:1053-1077、MachineRecipes.cs:23-62、MachineController.cs:603-637'
  - type: 'mod'
    text: '占 8×3 格；7.62×39 口径，标准匣与加长匣都收；它自己还能再升阶成 RPK16，所以这条线上可以一路从 AK74 换到机枪。'
    source: '据 GunItems.cs:434-454、MagContent.cs:152、GunsContent.cs:1078-1103'
  - type: 'limit'
    text: '基准价 530，违禁等级 3；革命军系列带 GW_NEVER_RESTRICTED_TAG，ArmoryPermits 会主动拆掉它的受限等级、不按枪证管，但违禁等级仍写在物品上。'
    source: '据 GunsContent.cs:1065-1067、GunsContent.cs:1160-1164、ArmoryPermits.cs:14-20'
sources:
  - source: '革命军武器盲盒'
    detail: '革命军 14 把枪里权重 10，比 AK105 更少见；抽中后枪格只放枪，配件与弹匣另占配件格（据 CratesContent.cs:82-98、CrateItems.cs:187-201）。'
    probability: '池内权重 10'
  - source: '数控机床'
    detail: '革命军芯片清单里的 7.62×39 升阶项，底枪固定是 AK74；不走箱子时这是唯一稳定的获取方式（据 MachineRecipes.cs:39-44、GunsContent.cs:1070-1076）。'
related:
  - 'gw_gun_ak74'
  - 'gw_gun_ak105'
  - 'gw_gun_rpk16'
  - 'gw_mag_762x39'
notes: '价格 530、占 8×3、MIDLINE；定义值火力 74、可靠性 55、人机工效 48、精准度 48，按 MIDLINE 的 1.15 系数落成 85/63/55/55，风格 50、后坐力 46、维修难度 52 不缩放。订单 Tier3 判定里也把 AK103 算进去（据 GunsContent.cs:1053-1077、GunItems.cs:152-157、OrderTierCompatPatch.cs:15-20）。'
---
