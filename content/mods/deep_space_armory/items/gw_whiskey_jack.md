---
item_id: 'gw_whiskey_jack'
mod: 'deep_space_armory'
usage:
  - type: 'eat'
    text: '双击喝一口，一共 5 次，每次用掉 1 次使用次数；喝过之后会把图标重设回 2×4 的高清图，并刷新柜台上的显示。'
    source: '据 StoryItems.cs:47-90'
  - type: 'eat'
    text: '喝下的那一次就把「下次拾荒 +5 次搜索、且不会受伤」记进存档，多喝会累加（每次再加 5）；拾荒重置开始新一轮时一次性结算，搜索上限按累计值加上去，免伤次数按本轮上限与累计值取大者，等于下一次拾荒整轮不受伤。'
    source: '据 StoryItems.cs:103-119、WhiskeyEffects.cs:30-67、WhiskeyAttemptPatch.cs:8-14、WhiskeyResetPatch.cs:5-12'
  - type: 'eat'
    text: '每喝一次还会把 1 位上层区顾客排到第二天；这一条和剩余次数无关，喝完最后一口也会排。'
    source: '据 StoryItems.cs:103-113'
  - type: 'sell'
    text: '基准价 420，可以当奢侈品卖或计入资产；它同时带 LUXURY_ITEM 和 HOUSEHOLD_GOOD 两个类型。'
    source: '据 StoryItems.cs:38-42'
sources:
  - source: '白烨戈第一章的谢礼'
    detail: '第一章她开口借钱时选借 500 或 1000，对白结束当场把一瓶放到后柜台，同时加好感 10 或 20；后柜台放不下就直接销毁，之后再要也没有（据 Suppliers.cs:919-951、Suppliers.cs:1158-1197）。'
related:
  - 'gw_chocolate_liqueur'
  - 'gw_birch_letter'
  - 'gw_gift_ironblood'
notes: '价格 420、占 2×4；LUXURY_ITEM 与 HOUSEHOLD_GOOD，unitBaseValue 与 SetValue 都是 420。使用次数初始化为 5，喝光是按原版使用次数流程处理，源码没有额外的醉倒或成瘾判定（据 StoryItems.cs:13、StoryItems.cs:38-49）。'
---
