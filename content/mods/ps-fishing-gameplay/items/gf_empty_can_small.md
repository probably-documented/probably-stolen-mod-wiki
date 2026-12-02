---
item_id: 'gf_empty_can_small'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'craft'
    text: '把整鱼、鱼肉和调料拖进罐里点 Start：内部 4×3，加工固定跨 2 天，产出小鱼罐头并消耗空罐；罐身价 5 计入成品材料总值'
    source: '据 TackleShop/FishCanRuntime.cs:76-96; TackleShop/FishProcessingContainerRuntime.cs:1330-1365; TackleShop/FishCanBatchCore.cs:36-44,79'
  - type: 'process'
    text: '正在加工的小空罐放进罐头架，每过一个游戏日把完成日提前 1 天，最少隔夜完成'
    source: '据 TackleShop.Logic.Items.Storage/CannedRackOperation.cs:20-70'
  - type: 'sell'
    text: '材料价 5 信用点；没装东西的空罐也能直接卖掉'
    source: '据 Fishing.Items.can.json:3-17'
sources:
  - source: '容器打印机打印'
    detail: '渔业打印机面板上的「小空罐头」按钮，每次耗 4 电产 1 件；要先在威利处付 300 信用点解锁「容器打印」（首次另送一台打印机）'
    probability: '每次点击固定 1 件，电池低于 4 电时拒绝工作（据 TackleShop/FisheryDeviceRuntime.cs:305-330; TackleShop/FisheryPrinterUI.cs:41-46; TackleShop/CanningAccessRuntime.cs:9-12）'
  - source: '威利商店订购'
    detail: '解锁容器打印后，渔业终端的威利商店把空罐当消耗品出售，价格按物品自身价值 5 结算'
    probability: '消耗品每天限购 5 件（据 TackleShop/TerminalProductCatalog.cs:88-98,146-170; TackleShop/TerminalPurchaseQuota.cs:25-41）'
related:
  - 'gf_empty_can_large'
  - 'gf_fish_can_small'
  - 'gf_canned_goods_rack'
  - 'tackle_shop_canning_manual'
notes: '价格 5，占 1×1 格，类型 MATERIAL，带 GF_CANNED_STORAGE；容器 4×3，加工跨 2 天并消耗罐体（据 Fishing.Items.can.json:3-17; TackleShop/FishCanRuntime.cs:76-96）'
---
