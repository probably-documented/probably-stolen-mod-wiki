---
item_id: 'gw_gun_psg1'
mod: 'deep_space_armory'
usage:
  - type: 'craft'
    text: '治安部芯片直接出枪，没有底枪要求：工作量 180（全 mod 只有 M200 的 190 更高），材料金属锭 2、治安部武器零件 1、高精组件 1；它同时是 M200 的底枪，升 M200 时这把会被消耗。'
    source: '据 GunsContent.cs:740-765、GunsContent.cs:767-795、MachineRecipes.cs:39-46、MachineController.cs:603-637'
  - type: 'mod'
    text: '8×3 高清大图；7.62×51 标准匣与加长匣都收，卸下弹匣会换成无匣贴图，装回去则回到本体图（标准与加长共用同一张）。导轨槽建了但 RDS 装不进，也没有下挂锚点，枪口按 124.5,20.5 定位。'
    source: '据 GunItems.cs:99-107、GunItems.cs:161-177、GunItems.cs:434-454、MagContent.cs:153、VanillaAttachmentCompat.cs:119-123、VanillaAttachmentCompat.cs:291-294'
  - type: 'limit'
    text: '违禁等级 3，但定义里写了 NeverRestricted，建物品时打上 GW_NEVER_RESTRICTED_TAG，ArmoryPermits 会拆掉受限等级、不按枪证管。'
    source: '据 GunsContent.cs:751-752、GunItems.cs:148-151、ArmoryPermits.cs:14-20'
  - type: 'order'
    text: '原版枪械订单按档判定时算第三档，报酬下限为市场价 85%（三档及以上）。'
    source: '据 OrderTierCompatPatch.cs:15-20、GunOrderValueFloorPatch.cs:13-37'
sources:
  - source: '数控机床'
    detail: '治安部芯片清单里的 CraftOnly 枪，材料够就能直接开工、不用旧枪；治安部盲盒与大武器箱里都没有它（据 MachineRecipes.cs:39-44、GunsContent.cs:758-765、CratesContent.cs:60-70、CratesContent.cs:110-124）。'
related:
  - 'gw_gun_m200'
  - 'gw_gun_m110'
  - 'gw_mag_762x51'
  - 'gw_chip_security'
  - 'gw_part_security'
notes: '价格 980、占 8×3；HIGHEND 系数 1.25，源码基础值威力 82、风格 74、可靠性 68、后坐 52、人机 40、精度 74、维修 52；CraftOnly，违禁等级 3 且免受限（据 GunsContent.cs:740-765、GunItems.cs:148-157）。'
---
