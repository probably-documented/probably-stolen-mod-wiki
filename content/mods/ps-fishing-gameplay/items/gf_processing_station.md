---
item_id: 'gf_processing_station'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'process'
    text: '10×10 的加工台台面按 58 条配方处理鱼器官和其他材料：免疫宁注射器（净水囊 1 加血袋、酒精）、高级滤水器（滤水器 3 加净水囊 3）、净水器（净水囊 2 加金属锭、电子元件、线材 2、螺母 2）等'
    source: '据 Fishing.Items.station.json:18-309; TackleShop/AdvancedBaitRecipeRuntime.cs:10'
  - type: 'craft'
    text: '八种高级鱼饵（持久 / 强效的鼠屎球、鱼肉糜、琉璃鱼饵、闪光鱼饵）默认从配方表里隐藏，剧情解锁高级鱼饵后才重新出现'
    source: '据 TackleShop/AdvancedBaitRecipeRuntime.cs:13,57-67; Fishing.Items.station.json:862-995'
  - type: 'story'
    text: '第一次买下加工台会记下购买日（ProcessingStationPurchaseDay），鱼饵试炼主线从那天起按修好旧渔网后的固定日程推进'
    source: '据 TackleShop/StoryRuntime.cs:55,1071-1075'
  - type: 'craft'
    text: '鱼器官在这里换成武器与工具：电击枪用导电肌腱 1 加线材 2，闪光弹用发热腺体 1 加助熔剂 2、废金属 1，外科手术工具套装用剑鱼吻突 1 加普通医疗品、螺母、枪械零件各 1'
    source: '据 Fishing.Items.station.json:61-149,178-203'
sources:
  - source: '威利渔具铺（修好旧渔网后）'
    detail: '剧情第 3 阶段解锁旧网奖励货架，加工台与加工手册、风干架一起上架 1 件，价格 500 信用点；之前不卖（据 TackleShop/Runtime.cs:57-62,115-118; TackleShop/StoryRuntime.cs:113; Fishing.Items.station.json:8）'
related:
  - 'gf_drying_rack'
  - 'tackle_shop_processing_manual'
  - 'gf_purification_sac'
  - 'gf_conductive_tendon'
notes: '价格 500，占 3×3 格，类型 MACHINE；台面 10×10，内置 58 条配方；购买当天写入剧情进度（据 Fishing.Items.station.json:3-20; TackleShop/StoryRuntime.cs:1071-1075）'
---
