---
item_id: 'gw_gun_hk417'
mod: 'deep_space_armory'
usage:
  - type: 'craft'
    text: '治安部芯片 + M110 升阶：工作量 140，高精组件 2 加集成电路 2，是治安部线上集成电路用量最高的一阶。'
    source: '据 GunsContent.cs:623-634、MachineController.cs:603-636'
  - type: 'use'
    text: '弹匣只认 7.62×51；导轨件不在 RailGuns 名单里会被拒绝，下挂在 82,-16、枪口在 9,22 有锚点，其中下挂贴图在这把枪上按水平镜像绘制（源码对 HK417 单独判定翻转）。'
    source: '据 VanillaAttachmentCompat.cs:649-652、VanillaAttachmentCompat.cs:663-669、VanillaAttachmentCompat.cs:244-246'
  - type: 'order'
    text: '枪械订单按第三档判定；报酬不会低于市场价的 70%，第三档起按 85% 兜底。'
    source: '据 OrderTierCompatPatch.cs:14-32、GunOrderValueFloorPatch.cs:7-35'
  - type: 'sell'
    text: '可公开出售；代理人收购 WEAPON 与 FIREARM，预算 800 + 天数×20，1370 的标价要等预算涨上来。'
    source: '据 GunItems.cs:285-306、Suppliers.cs:532-554、Suppliers.cs:2704-2712'
sources:
  - source: '治安部盲盒'
    detail: '治安部箱里它是权重最低的一把，只有 0.5（池内合计 102.9）；想稳定拿到只能走升阶，盲盒只当额外机会（据 CratesContent.cs:110-125、CrateItems.cs:255-303）。'
    probability: '单次权重 0.5/102.9，约 0.5%'
related:
  - 'gw_gun_m110'
  - 'gw_gun_hk416'
  - 'gw_part_ic'
  - 'gw_mag_762x51'
notes: '价格 1370、占 8×3；HIGHEND 系数 1.25，源码基础值威力 80、风格 64、可靠性 64、后坐 42、人机 46、精度 52、维修 46；威力 80 乘 1.25 正好顶到 100 上限；违禁等级 3（据 GunsContent.cs:613-635、GunItems.cs:152-157）。'
---
