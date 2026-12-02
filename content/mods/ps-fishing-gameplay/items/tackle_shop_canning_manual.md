---
item_id: 'tackle_shop_canning_manual'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'use'
    text: '在物品栏激活（需要保持能阅读）翻开两页图文手册：第 1 页「罐头加工」写整鱼 +1、鱼肉 +2、杂鱼与调料的影响，以及盐→盐腌、辣椒→辣味、鱼油→油浸；第 2 页「鱼合适做法」按三种腌法列出各自适合的鱼种'
    source: '据 TackleShop/CanningManualRuntime.cs:183-219; TackleShop.assets.canning_manual.pages.json:1-22; TackleShop.localization.zh.json:48-56'
  - type: 'learn'
    text: '手册只是查阅资料，不是解锁凭证：真正打开鱼罐头制作的是威利处的「容器打印」，这本记录随该解锁附赠；没读过手册也能用打印出的空罐做罐头'
    source: '据 TackleShop/WillyServiceCatalog.cs:17; TackleShop/FishProcessingContainerRuntime.cs:1130-1140; TackleShop/CanningManualRuntime.cs:183-189'
  - type: 'limit'
    text: '单件持有：商店与终端都把它当成一份，身上已有这本时不会再卖；容器打印解锁后柜台才会进 1 本，基础价 25'
    source: '据 TackleShop/WillyOwnedStockRuntime.cs:6-20; TackleShop/Runtime.cs:110-115; Fishing.Items.can.json:101-122'
sources:
  - source: '容器打印解锁赠品'
    detail: '在威利处花 300 信用点解锁「容器打印」，一次性发放 gf_fishery_printer 与这本记录；台面和仓库放不下时赠品保留，腾出位置后再领，已有解锁可补领一次（据 TackleShop/WillyServiceCatalog.cs:17; TackleShop/CanningAccessRuntime.cs:142-193,255-300）'
    probability: '不随机：解锁后必得一次'
  - source: '柜台补购'
    detail: '解锁容器打印后，柜台库存追加这本手册；因为属于单件持有物品，已持有时不会再上架可买（据 TackleShop/Runtime.cs:110-115,260-280; TackleShop/WillyOwnedStockRuntime.cs:6-20）'
related:
  - 'gf_fishery_printer'
  - 'gf_empty_can_small'
  - 'gf_fish_can_small'
  - 'gf_fish_can_large'
  - 'gf_canned_goods_rack'
notes: '价格 25，占 2×2 格，类型 DOCUMENT，带 IMPORTANT_TAG、GUIDE_PAPER_TAG；封面是内置 32×32 贴图 canning_manual.png，页面读自内嵌 canning_manual.pages.json（据 Fishing.Items.can.json:101-122; TackleShop/CanningManualRuntime.cs:128-155）'
---
