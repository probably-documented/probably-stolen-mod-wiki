---
item_id: 'gf_drying_rack'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'process'
    text: '把支持的 22 种鱼挂上去风干，鱼种各有日数与售卖得率：沙丁鱼 1 天/80%/55 每公斤，玻璃鱼 1 天/10%/2400 每公斤，独角剑鱼 4 天/70%/15 每公斤，蓝晶鱼 4 天/45%/150 每公斤；完成后打开架子确认转换'
    source: '据 Fishing.Items.equipment.json:106-243; TackleShop.assets.fish_processing.json:24-203; TackleShop/NativeFishDryingRuntime.cs:163-218'
  - type: 'process'
    text: '风干只改售卖报价：产量 = 原重 × 得率（四舍五入、至少 1 克），价 = 产量 × 每公斤价 ÷ 1000（整数截断）；鱼的实际体重和热量不缩水，成品仍是那条鱼并打上风干标记，之后不能再风干也不能再切片'
    source: '据 TackleShop/NativeFishDryingRuntime.cs:88-101,120-145,163-239'
  - type: 'limit'
    text: '机器内部 10×10 格；风干输入只拒绝已经风干的物品，配置里只有 22 种鱼有配方，别的放进去不会开始加工。架子本体 6×2 格并带 GF_CANNED_STORAGE，可以放进罐头架'
    source: '据 Fishing.Items.equipment.json:87-106; TackleShop.assets.fish_processing.json:5-23; TackleShop/CannedRackNativeRuntime.cs:50-63'
sources:
  - source: '夜间渔具铺（旧渔网任务后）'
    detail: '把 1 个剑鱼吻突交给威利、完成旧渔网任务（剧情第 3 阶段）后上架 1 件，价格 300 信用点；之前不卖（据 TackleShop/StoryRuntime.cs:113,1636-1656; TackleShop/Runtime.cs:57-62,115-118）'
  - source: '威利终端（设备分类）'
    detail: '旧渔网任务后终端按「设备」类出售，价格 300，非消耗品每天限购 1 件（据 TackleShop/TerminalProductCatalog.cs:61-64; TackleShop/TerminalPurchaseQuota.cs:35-42）'
related:
  - 'gf_sardine'
  - 'gf_glass_fish'
  - 'gf_electric_eel'
  - 'gf_canned_goods_rack'
  - 'gf_processing_station'
notes: '价格 300，占 6×2 格，类型 HOUSEHOLD_GOOD；机器 10×10，共 22 条配方。运行时 Profiles 与配置表的每公斤价有 3 处不同：无支祁 126 对 63、穆斯贝尔之子 90 对 60、拉恩的噩梦 142 对 95，实际结算用运行时值（据 TackleShop/NativeFishDryingRuntime.cs:31-55; Fishing.Items.equipment.json:206-235）'
---
