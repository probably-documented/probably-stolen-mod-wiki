---
item_id: 'gf_fishery_ecosystem'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'use'
    text: '摆在室内当养殖水体：基础养殖面 24×4 格，原生扩容宽、高各最多加 4 格（到 28×8），耗电按 10 + 2×宽度升级 + 3×高度升级 − 2×节能升级 计算，最低 1；装水、装滤芯、投喂后鱼才会成长与繁殖'
    source: '据 Fishing.Items.special-devices.json:40-57; TackleShop/LargeAquacultureRuntime.cs:15-19,44-57,80-95; TackleShop.Logic.Aquaculture/AquacultureDeviceRules.cs:6-28'
  - type: 'limit'
    text: '要接电并占 4 个滤芯槽；水量、污染和饲料仍限制可养数量。设备自带的水箱只提供容积，不会替滤芯分担净化，水脏了照样要换水或上滤芯'
    source: '据 Localization/zh.csv:2372-2374; Fishing.Items.special-devices.json:43-44; TackleShop/FishingItemLocalization.cs:109-114'
  - type: 'use'
    text: '外观随状态切换：没水是空缸、有水没鱼是水缸、有鱼是鱼缸；从空缸到有鱼按水面里是否有鱼实时刷新'
    source: '据 TackleShop.Mod.Aquaculture/LargeAquaculturePresentation.cs:24-65; TackleShop.Logic.Aquaculture/AquacultureDeviceRules.cs:30-39'
sources:
  - source: '渔业终端「任务委托」解锁后订购'
    detail: '先在威利的养殖系统委托里付 650 信用点解锁（要求原版水产养殖 II，附送受精黑鱼卵×2），之后终端威利商店的「养殖设备」分类上架 2000 信用点，每周限购 1 件（据 TackleShop/WillyServiceCatalog.cs:20; TackleShop/FisheryAccessRuntime.cs:25,118; TackleShop/DeviceShopAvailability.cs:22-31; TackleShop/TerminalProductCatalog.cs:29-33）'
  - source: '随箱预装的储水箱'
    detail: '成交时脚本会额外创建一只大型养殖储水箱并直接装进设备的水箱槽，不需要另买（据 TackleShop/DevicePurchaseService.cs:185-199）'
related:
  - 'gf_fishery_water_tank'
  - 'gf_fishery_terminal'
  - 'gf_fish_training_tank'
  - 'gf_fishery_printer'
notes: '价格 900 是物品自身价值，终端实际售价 2000；占 6×4 格，类型为空（沿用原生 Ras）；带大型养殖缸挂接与原生类型，扩容上限宽高各 +4（据 Fishing.Items.special-devices.json:40-57; TackleShop/DeviceShopAvailability.cs:22-31; TackleShop/LargeAquacultureRuntime.cs:15-19）'
---
