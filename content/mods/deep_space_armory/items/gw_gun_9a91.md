---
item_id: 'gw_gun_9a91'
mod: 'deep_space_armory'
usage:
  - type: 'craft'
    text: '在便携数控机床插革命军芯片，交 1 个革命军零件就能直接造一把，工作量 100；它同时是 AS Val 的升阶底枪，升 AS Val 时这把枪会被消耗掉。'
    source: '据 GunsContent.cs:846-870、GunsContent.cs:871-899、MachineRecipes.cs:23-62、MachineController.cs:603-637'
  - type: 'mod'
    text: '占 8×3 格；枪口是整体消音器，枪口槽拒绝一切枪口配件；只吃 9×39 弹匣，而这个口径只有标准匣、没有加长与穿甲档，装匣或卸匣都会换成对应的枪身贴图。'
    source: '据 GunItems.cs:55-62、GunItems.cs:161-164、GunItems.cs:434-454、MagContent.cs:159'
  - type: 'limit'
    text: '基准价 320，违禁等级 2；革命军系列带 GW_NEVER_RESTRICTED_TAG，ArmoryPermits 会主动拆掉它的受限等级、不按枪证管，但违禁等级仍写在物品上。'
    source: '据 GunsContent.cs:858-866、GunsContent.cs:1160-1164、ArmoryPermits.cs:14-20'
sources:
  - source: '革命军武器盲盒'
    detail: '池内 14 把枪里权重 15，属于中等档；开出后按革命军系初始化，永远不受枪证限制（据 CratesContent.cs:82-98、GunsContent.cs:1161-1164）。'
    probability: '池内权重 15'
  - source: '数控机床'
    detail: '革命军芯片的枪械清单里，它是唯一只需 1 个革命军零件、不用底枪的 9×39 枪；AS Val 与 OTs-14 都要先有别的枪或更多材料（据 MachineRecipes.cs:39-44、GunsContent.cs:868-869、GunsContent.cs:894-898）。'
related:
  - 'gw_gun_asval'
  - 'gw_gun_ots14'
  - 'gw_mag_939'
  - 'gw_chip_revolution'
notes: '价格 320、占 8×3、LOWTECH；定义值火力 52、可靠性 58、人机工效 60、精准度 42，按 LOWTECH 的 1.08 系数落成 56/63/65/45，风格 40、后坐力 52、维修难度 55 不缩放。它不在本 mod 为订单补的 Tier3 枪名单里（据 GunsContent.cs:846-870、GunItems.cs:152-157、OrderTierCompatPatch.cs:15-20）。'
---
