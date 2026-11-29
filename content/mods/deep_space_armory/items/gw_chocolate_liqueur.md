---
item_id: 'gw_chocolate_liqueur'
mod: 'deep_space_armory'
usage:
  - type: 'eat'
    text: '类型里有 FOOD，可以当食物吃掉；源码没有给它单独的饱食、醉酒或成瘾效果，实际恢复量按游戏本体的食物处理。'
    source: '据 StoryGifts.cs:21-25'
  - type: 'story'
    text: '白烨戈第三章的临别礼物：陪她喝一晚后，第二天和信一起送到店里；它和信都送到才会把任务阶段推到 3、好感加 10。'
    source: '据 BirchStory3.cs:151-170、BirchStory3.cs:201-226'
  - type: 'sell'
    text: '基准价 120，可以按这个价计入资产或出售；它是 LUXURY_ITEM，按普通商品处理。'
    source: '据 StoryGifts.cs:22-25'
sources:
  - source: '白烨戈第三章剧情'
    detail: '陪白烨戈喝完那晚的酒后，次日由送货流程把这盒巧克力放到店里，同一批还会送到白烨戈的信；放不下就保留礼物标记、第二天重试（据 BirchStory3.cs:201-250）。'
related:
  - 'gw_birch_letter'
  - 'gw_whiskey_jack'
  - 'gw_gift_ironblood'
notes: '价格 120、占 2×2；FOOD 与 LUXURY_ITEM 两个类型，带 IS_OWNED_TAG。没有单独的食用代码，也没有醉倒或成瘾判定（据 StoryGifts.cs:18-25）。'
---
