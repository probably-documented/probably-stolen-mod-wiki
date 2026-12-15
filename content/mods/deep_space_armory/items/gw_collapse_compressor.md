---
item_id: 'gw_collapse_compressor'
mod: 'deep_space_armory'
usage:
  - type: 'use'
    text: '打开机器窗口有四个区：电源格、原料格、4×4 产物格和操作区；原料格只收已拥有且带 LIQUID_CONTAINER_TAG、含坍塌液的液体容器，产物格只收纯坍缩液，点「压缩」立刻处理一次，不走夜间周期。原料浓度要 99.9% 以上（代码按千分比检查 >=999）且坍塌液至少 1 mL，否则拒绝。'
    source: '据 CollapseCompressor.cs:48-101、CollapseCompressor.cs:113-125'
  - type: 'process'
    text: '每次最多压 20 mL 坍塌液（extract=min(20000, 坍塌液微升数)），产出纯坍缩液 mL 数 = floor(extract/1000)（下限 1 mL，收率 100%）；耗电 ceil(mL 数×0.5) KJ 且至少 1，从电源格电池扣；混合物里的水也会按坍塌液占比一起扣掉，扣量 = extract×水量/坍塌液量。'
    source: '据 CollapseCompressor.cs:10-24、CollapseCompressor.cs:126-174'
  - type: 'limit'
    text: '没有模组槽也没有芯片槽，必须放电池；原料格不收纯坍缩液，产物格只收 gw_collapse_pure；带 CONTAINER_TAG、manufacture、STANDARD_MACHINE_TAG 与 MACHINE_RECHARGABLE_TAG，类型是 MACHINE。'
    source: '据 CollapseCompressor.cs:48-101'
sources:
  - source: '铁血工造前哨站货架'
    detail: '前哨站固定货架 10 项里就有压缩机，PriceOf 单独标价 2200（物品基准价 1200），钱当场扣、放得下才成交；铁血通讯终端的采购页照抄同一份货架和价格，下单后次日送到（据 IronbloodOutpostLocation.cs:15-18、IronbloodOutpostLocation.cs:101-104、IronbloodOutpostLocation.cs:356-405、TerminalUI.cs:1198-1203、TerminalUI.cs:2031-2061）。'
  - source: '梦想家'
    detail: '梦想家到店时 AddDreamerStock 每次固定上 1 台压缩机、1 台结晶槽、1 瓶香水和 1 颗昙花种子，另给 2 到 3 颗晶种；她首次在开店第 6 天必来（未见过时），之后每天 5% 概率自然到访，拿到电话号码后也能电话召唤（冷却 2 天）（据 Suppliers.cs:496-524、Suppliers.cs:572-589、Suppliers.cs:2995-3002、NaturalVisits.cs:65、DreamerPhone.cs:162-174）。'
    probability: '每次到店必带 1 台；自然到访每日 5%'
  - source: '铁血工造服务「坍塌试验套件」'
    detail: '服务板 5000 资金购买一次性服务，把压缩机、结晶槽、晶种 2 颗直接放进后仓，并送一箱 6 L、坍塌液浓度 30% 的水箱（据 ServiceBoard.cs:74-81、ServiceBoard.cs:822-825、ServiceBoard.cs:849-899）。'
related:
  - 'gw_collapse_crystallizer'
  - 'gw_collapse_pure'
  - 'gw_collapse_seed_crystal'
  - 'gw_collapse_crystal'
  - 'gw_terminal'
notes: '价格 1200、占 3×3；MachineryHelper.InitMachinery 传入 0 与 false，没有按周期结算的进度，电池只在点「压缩」时按次扣电；带 CONTAINER_TAG、manufacture、STANDARD_MACHINE_TAG、MACHINE_RECHARGABLE_TAG，类型 MACHINE（据 CollapseCompressor.cs:58-101）。'
---
