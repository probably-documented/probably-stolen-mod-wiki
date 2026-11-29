---
item_id: 'te_story_book_forty_seven'
mod: 'tobacco_expansion'
usage:
  - type: 'use'
    text: '双击或右键「打开」进翻页界面，底部箭头翻页、右上角按钮放大；全书 10 页，不消耗，可反复翻阅。'
    source: '据 StoryBooks.cs:41-48,96-113,122-189;zh.csv te_story_description'
  - type: 'story'
    text: '讲的是编号「四十七」的核心区刺客：从小被当刀训练，任务后窥见命令背后的交易，自己剜掉皮下追踪信标，翻过垃圾山，从被炸开的接驳缺口爬进外环区。'
    source: '据 StoryBooks.cs:45;zh.csv te_story_forty_seven_page_01-10'
  - type: 'story'
    text: '另外两本能看到后续：她在外环开种子工坊，收留了从上层区逃出来的泥泥，后来泥泥把对外号码改成 4747 冒她接单。'
    source: '据 zh.csv te_story_nini_page_07-17,te_story_short_stories_page_04-09'
sources:
  - source: '辰子香烟商店'
    detail: '柜台的固定货位，每次到店上架一本；外环区声望低于 −60 时商店关门，买不到。(据 TobaccoShopLayout.cs:145-149;TobaccoShop.cs:230-248;OuterTobaccoReputation.cs:44)'
related:
  - 'te_story_book_nini'
  - 'te_story_book_short_stories'
  - 'te_tobacco_seed'
  - 'te_tobacco_manual'
notes: '价格 50，占 2×2 格，品类 DOCUMENT；商店售价受原版难度与活动折扣影响。(据 StoryBooks.cs:41,100-106;zh.csv te_manual_1_0)'
---
