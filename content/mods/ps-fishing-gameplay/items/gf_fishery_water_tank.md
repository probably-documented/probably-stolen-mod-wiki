---
item_id: 'gf_fishery_water_tank'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'use'
    text: '把整只水箱拖进养殖系统的水箱槽，为 24×4 的养殖面供水；容量标签写 60000000（物品简介作 60 升），创建时是空的，得先自己灌满'
    source: '据 Fishing.Items.special-devices.json:58-77; TackleShop/LargeAquacultureRuntime.cs:68-73; Localization/zh.csv:2381-2383'
  - type: 'limit'
    text: '水量只解决「有没有水」，不会增加滤芯的处理能力；水脏了仍要靠滤芯或换水，换水就是把水箱取出再装回'
    source: '据 Localization/zh.csv:2383; TackleShop/LargeAquacultureRuntime.cs:68-73; TackleShop.Mod.Integration.LegacyAquaculture/LegacyWaterTankCapacity.cs:5-10'
sources:
  - source: '随养殖设备预装'
    detail: '订购大型循环水养殖系统或训练水养殖系统时，脚本会创建 1 只大型养殖储水箱并直接装进设备水箱槽，不能单独在商店买到（据 TackleShop/DevicePurchaseService.cs:185-199）'
related:
  - 'gf_fishery_ecosystem'
  - 'gf_fish_training_tank'
  - 'gf_fishery_terminal'
notes: '价格 300，数据里没有独立占格（宽高 0），沿用原生 WaterTank 形状；类型为空，带 aquaculture_water_tank 挂接。容量按运行时标签 60000000 计，物品简介写 60 升；存档规范化文案仍写「容量36升」，属文案未同步（据 Fishing.Items.special-devices.json:58-77; TackleShop/LargeAquacultureRuntime.cs:68-73; TackleShop/FishingItemLocalization.cs:109-114）'
---
