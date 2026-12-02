---
item_id: 'gw_gun_asval'
mod: 'deep_space_armory'
usage:
  - type: 'craft'
    text: '革命军芯片加 9A91 升阶：单件工作量 120，材料是革命军武器零件 1、高精组件 1；旧枪配件要先卸下才开得了工。'
    source: '据 GunsContent.cs:892-898、MachineRecipes.cs:187-199、MachineController.cs:603-636'
  - type: 'use'
    text: '带整体消音器，枪口槽拒绝一切枪口配件；弹匣槽只认 9×39，没有加长版也没有穿甲版；装匣与卸匣会把枪身贴图在有匣、无匣之间切换。'
    source: '据 GunItems.cs:161-164、GunItems.cs:381-397、GunItems.cs:63-71、GunItems.cs:434-454、MagContent.cs:159'
  - type: 'sell'
    text: '可以摆上柜台，也能卖给按 WEAPON/FIREARM 收购的代理人（每 7 天余 2 固定到访，预算 800 + 天数×20）。'
    source: '据 GunItems.cs:192-193、GunItems.cs:285-306、Suppliers.cs:543-554、Suppliers.cs:532'
  - type: 'limit'
    text: '违禁等级 3，但定义里写了 NeverRestricted，建物品时打上 GW_NEVER_RESTRICTED_TAG，不受枪证限制；原版枪械订单的第三档名单里没有 AS Val。'
    source: '据 GunsContent.cs:884-885、GunItems.cs:148-151、OrderTierCompatPatch.cs:20-32'
sources:
  - source: '革命军武器盲盒'
    detail: '从盲盒池子的 14 把枪里按权重抽，AS Val 权重 4（池内合计 122.2）；盲盒由革命军军需官每次到店必带一个（据 CratesContent.cs:82-98、Suppliers.cs:214-223）。'
    probability: '单次权重 4/122.2，约 3.3%'
related:
  - 'gw_gun_9a91'
  - 'gw_gun_ots14'
  - 'gw_gun_vss'
  - 'gw_mag_939'
  - 'gw_part_rebel'
notes: '价格 620、占 8×3；MIDLINE 系数 1.15，基础值威力 64、风格 52、可靠性 62、后坐 50、人机 60、精度 48、维修 50；9×39 每匣 20 发，只有标准档（据 MagContent.cs:159、CaliberNamePatch.cs:29）。'
---
