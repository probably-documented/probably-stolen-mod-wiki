---
item_id: 'gw_gun_m110'
mod: 'deep_space_armory'
usage:
  - type: 'craft'
    text: '治安部芯片 + M16A4 升阶：工作量 130，材料是治安部武器零件 1、高精组件 1、集成电路 1；这条线在这一步从 5.56 换成 7.62×51。'
    source: '据 GunsContent.cs:597-609、MachineController.cs:603-636'
  - type: 'use'
    text: '7.62×51 弹匣标准与加长都收；导轨件不在 RailGuns 名单里，原版导轨挂件装不上；下挂在 82,-16、枪口在 118,18 有锚点。'
    source: '据 VanillaAttachmentCompat.cs:72-74、VanillaAttachmentCompat.cs:240-242、VanillaAttachmentCompat.cs:113-117'
  - type: 'order'
    text: '订单持有判定里算第三档；订单报酬有市场价 70% 的下限，三档及以上 85%。'
    source: '据 OrderTierCompatPatch.cs:14-32、GunOrderValueFloorPatch.cs:7-35'
sources:
  - source: '黑市大箱'
    detail: '大箱 8 个枪械权重里 M110 占 10（池内合计 96.6），前面还有 G18、AK105、M16A4、Tavor 21、M4A1 五把更高的权重；箱子由黑市军火贩子摆出，也可通过计量官电话随机订到（据 CratesContent.cs:48-71、Suppliers.cs:252-282、MetrologyPhone.cs:363）。'
    probability: '单次权重 10/96.6，约 10.4%'
related:
  - 'gw_gun_m16a4'
  - 'gw_gun_hk417'
  - 'gw_part_security'
  - 'gw_mag_762x51'
notes: '价格 950、占 8×3；HIGHEND 系数 1.25，源码基础值威力 74、风格 58、可靠性 60、后坐 46、人机 44、精度 52、维修 50；违禁等级 3（据 GunsContent.cs:587-610、GunItems.cs:152-157）。'
---
