---
item_id: 'tackle_shop_processing_manual'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'use'
    text: '激活后翻开加工台手册：总览页列出净水与瓶装、电力与电子、医疗与化学、武器与工具、鱼饵、随机加工、其他加工 7 个分类共 58 条配方，底部分类按钮切换分类、左右翻页，每页最多 5 条并标出材料与耗时'
    source: '据 TackleShop/ProcessingManualRuntime.cs:43-74; TackleShop/ProcessingManualView.cs:143-207; TackleShop.assets.processing_manual.pages.json; Localization/zh.csv:3231-3264'
  - type: 'craft'
    text: '照页里的条目在 10×10 加工台上备料即可复现：高级滤水器、免疫宁注射器、电击枪、闪光弹、八种鱼饵等都在册；加载时会逐条核对产出与材料，材料数或页大小对不上就直接报错不给看'
    source: '据 TackleShop/ProcessingManualView.cs:180-207; TackleShop.assets.processing_manual.pages.json'
  - type: 'limit'
    text: '高级鱼饵配方默认从鱼饵分类里滤掉，解锁高级鱼饵后才补回页里；所以同样的手册在解锁前后页数不一样'
    source: '据 TackleShop/ProcessingManualView.cs:211-261; TackleShop/AdvancedBaitRecipeRuntime.cs:13,57-67'
sources:
  - source: '威利渔具铺（修好旧渔网后）'
    detail: '剧情第 3 阶段开放旧网奖励货架，手册与加工台、风干架各 1 件一起上架，价格 50 信用点；在此之前货架上没有它（据 TackleShop/Runtime.cs:57-62,115-118; TackleShop/StoryRuntime.cs:113; Fishing.Items.documents.json:31）'
  - source: '渔业终端的威利商店'
    detail: '同一份库存会同步进终端货架，归入「使用手册」分类，标价 50 信用点；手册只保留一本，已经持有时不再出现在货架（据 TackleShop/Runtime.cs:98-111; TackleShop/TerminalProductCatalog.cs:57-74,136-143; TackleShop/WillyOwnedStockRuntime.cs:6-18）'
related:
  - 'gf_processing_station'
  - 'gf_drying_rack'
  - 'tackle_shop_potion_manual'
  - 'tackle_shop_willy_card'
notes: '价格 50，占格沿用旧图集 tutorial_page（数据里 Width 与 Height 为 0），类型 DOCUMENT，标签 IMPORTANT_TAG 与 TUTORIAL_PAPER_TAG；切换语言时会重建已打开的页面（据 Fishing.Items.documents.json:26-51; TackleShop/ProcessingManualRuntime.cs:112-129）'
---
