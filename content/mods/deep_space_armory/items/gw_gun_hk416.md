---
item_id: 'gw_gun_hk416'
mod: 'deep_space_armory'
usage:
  - type: 'craft'
    text: '治安部芯片 + M4A1 升阶：工作量 140，材料只要高精组件 2 与集成电路 1，不再要治安部零件。'
    source: '据 GunsContent.cs:547-558、MachineController.cs:603-636'
  - type: 'use'
    text: '5.56 弹匣；导轨锚点在 44,1（M4A1 是 40,11），下挂在 82,-16、枪口在 117,16，三类原版挂件都能装。'
    source: '据 VanillaAttachmentCompat.cs:131-134、VanillaAttachmentCompat.cs:68-70、VanillaAttachmentCompat.cs:232-234'
  - type: 'order'
    text: '订单持有判定里算第三档；报酬下限按市场价 70%，三档以上 85%。'
    source: '据 OrderTierCompatPatch.cs:14-32、GunOrderValueFloorPatch.cs:7-35'
  - type: 'sell'
    text: '可公开上柜出售；代理人按 800 + 天数×20 的预算收购武器，1280 的标价要等预算随开店天数涨上来才收得下。'
    source: '据 GunItems.cs:285-306、Suppliers.cs:532-554'
sources:
  - source: '治安部盲盒'
    detail: '治安部箱 12 把枪里 HK416 只有 0.8 点权重（池内合计 102.9），和 AUG 并列倒数第二，仅高于 HK417 的 0.5（据 CratesContent.cs:110-125、CrateItems.cs:255-303）。'
    probability: '单次权重 0.8/102.9，约 0.8%'
related:
  - 'gw_gun_m4a1'
  - 'gw_gun_hk417'
  - 'gw_part_precision'
  - 'gw_mag_556'
notes: '价格 1280、占 8×3；HIGHEND 系数 1.25，源码基础值威力 76、风格 66、可靠性 70、后坐 30、人机 58、精度 52、维修 45；违禁等级 3，治安部系不带免受限标签（据 GunsContent.cs:537-559、GunItems.cs:148-157、GunsContent.cs:1160-1164）。'
---
