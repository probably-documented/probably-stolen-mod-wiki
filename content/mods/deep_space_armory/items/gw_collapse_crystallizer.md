---
item_id: 'gw_collapse_crystallizer'
mod: 'deep_space_armory'
usage:
  - type: 'use'
    text: '窗口有电源格、原料格、晶种/晶体格、两个催化剂格、7 格通用模组槽、纯度条、温度调节（默认 1300°C，100 到 3000°C，每次 ±100）、三档压力（常压/加压/高压）以及开始/关闭按钮；点开始必须晶种在格、电池够付当期档位电量（常压 4、加压 8、高压 16）且原料格非空。'
    source: '据 CollapseCrystallizer.cs:98-168、CollapseCrystallizer.cs:208-260、CollapseCrystallizer.cs:327-445'
  - type: 'process'
    text: '每夜结算 state=1 时先按压力扣电（效率模组减少耗电、性能/质量模组或电池加成提高成长）；若晶种格还是晶种，先替换成大小 1、纯度继承晶种的晶体，然后消耗 10 mL 原料继续生长。催化剂槽的 flux_agent 使纯度倍率×1.25 并扣 1 个，advanced_flux_agent 同样×1.25 但不扣数量；液体催化剂按主成分（至少 25 mL）扣 25 mL：acid 大小×1.35/纯度×0.5、mineral 大小×1.25、stabilizing_agent 纯度×1.5、lipobond_agent 大小与纯度各×1.1。'
    source: '据 CollapseCrystallizer.cs:508-614、CollapseCrystallizer.cs:625-708'
  - type: 'limit'
    text: '进入 state 2（晶体已定型或手动关闭）后当晚不再结算；晶种和晶体在 state=1 时不能从晶种格取出；原料格只收 gw_collapse_pure 或含坍塌液的液体容器；模组槽只收 MODULE_TYPE_UNIVERSAL；付不起电费或原料不足 10 mL 当晚原地停滞。'
    source: '据 CollapseCrystallizer.cs:208-296、CollapseCrystallizer.cs:459-463、CollapseCrystallizer.cs:515-528、CollapseCrystallizer.cs:731-766、CollapseCrystal.cs:136-140'
sources:
  - source: '铁血工造前哨站货架'
    detail: '前哨站固定货架上有结晶槽，PriceOf 单独标价 2600（物品基准价 1400），钱当场扣、放得下才成交；铁血通讯终端采购页可下单同价，次日配送（据 IronbloodOutpostLocation.cs:15-18、IronbloodOutpostLocation.cs:103-104、IronbloodOutpostLocation.cs:356-405、TerminalUI.cs:1198-1203、TerminalUI.cs:2031-2061）。'
  - source: '梦想家'
    detail: '梦想家每次到店固定摆 1 台结晶槽，另带压缩机、香水、昙花种子与 2 到 3 颗晶种；首次开店第 6 天必来，之后每日 5% 自然到访，电话召唤冷却 2 天（据 Suppliers.cs:572-589、Suppliers.cs:2995-3002、NaturalVisits.cs:65、DreamerPhone.cs:162-174）。'
    probability: '梦想家自然到访每日 5%'
  - source: '铁血工造服务「坍塌试验套件」'
    detail: '服务板 5000 资金购买的一次性服务，交付压缩机、结晶槽、晶种 2 颗与 6 L 30% 坍塌液水箱（据 ServiceBoard.cs:74-81、ServiceBoard.cs:849-899）。'
related:
  - 'gw_collapse_compressor'
  - 'gw_collapse_seed_crystal'
  - 'gw_collapse_crystal'
  - 'gw_collapse_pure'
  - 'gw_terminal'
notes: '价格 1400、占 3×3；物品类型 MACHINE，带 CONTAINER_TAG、manufacture、STANDARD_MACHINE_TAG、MACHINE_RECHARGABLE_TAG；默认目标温度与当前温度均为 1300，压力初始为 0（常压），耗电常压 4/加压 8/高压 16；带 GW_CRY_STATE_INT、GW_CRY_PRESSURE_INT、GW_CRY_TARGET_TEMP_INT、GW_CRY_TEMP_INT 等状态标签（据 CollapseCrystallizer.cs:19-51、CollapseCrystallizer.cs:169-198、CrystallizerPowerTooltipPatch.cs:11-19）。'
---
