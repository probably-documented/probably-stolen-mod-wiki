---
item_id: 'te_tobacco_sign'
mod: 'tobacco_expansion'
usage:
  - type: 'use'
    text: '摆进展示柜（按物品 id 认, 不看摆在哪一格）, 开店时才会把自家客人排进队伍；一收起来, 当天还没进门的会被当场清掉。'
    source: '据 Visitors.cs:163-166、338-343、401-418'
  - type: 'story'
    text: '辰子每天只来一次, 带 5 张起的一次性公司贴牌（外环区声望每 20 点加 1 张, 最多加 10 张）；烟贩按日期轮换下层、黑市、上层三家之一, 每家带 3 包起的烟。'
    source: '据 Visitors.cs:352-361、477-500;OuterTobaccoReputation.cs:36-40'
  - type: 'limit'
    text: '委托不靠它: 桌上的外环区委托机自己就能接单、交单、领奖, 既不需要辰子在场, 也不需要摆灯牌。'
    source: '据 Localization/zh.csv:20'
sources:
  - source: '辰子香烟商店'
    detail: '摆在辰子香烟商店的固定货位 (9,8), 标价 100；已经持有一块时不再补货。(据 TobaccoShopLayout.cs:192;TobaccoShop.cs:313-314)'
related:
  - 'te_tobacco_manual'
  - 'te_producer_stamp_machine'
  - 'te_disposable_producer_label_1'
  - 'te_cigarette_regular'
  - 'te_cigarette_inspection_guide'
notes: '价格 100, 占 2×2 格；作为展示柜特殊物品初始化, 只保留 SUBSTANCE 品类, 不再带普通家居品类。(据 Items.cs:138-142;ItemDefinitions.cs:22)'
---
