---
item_id: 'gw_birch_letter'
mod: 'deep_space_armory'
usage:
  - type: 'use'
    text: '放进物品格后启用，会打开白烨戈留下的手写信；启用前要先过 HealthData.CanRead()，当前状态读不了信时点了也不会打开。'
    source: '据 StoryGifts.cs:42-53'
  - type: 'story'
    text: '白烨戈第三章的临别礼物：她好感到 80、任务阶段到 2 之后会在次日上门，当晚选陪她喝酒，第二天这封信和酒心巧克力一起送到店里；两件都送到才把任务阶段推到 3、好感加 10。'
    source: '据 BirchStory3.cs:115-127、BirchStory3.cs:151-170、BirchStory3.cs:201-226'
  - type: 'limit'
    text: '价格 0、占 2×2 格，属于 DOCUMENT；带 IMPORTANT_TAG，不能吃，也不参与任何制造或加工配方。'
    source: '据 StoryGifts.cs:34-41'
sources:
  - source: '白烨戈第三章剧情'
    detail: '陪白烨戈喝完那晚的酒后，次日由送货流程把信放到店里；同一批还会送到酒心巧克力，任意一件放不下就保留礼物标记，第二天再试（据 BirchStory3.cs:151-170、BirchStory3.cs:201-250）。'
related:
  - 'gw_chocolate_liqueur'
  - 'gw_whiskey_jack'
  - 'gw_ironblood_note'
notes: '价格 0、占 2×2；DOCUMENT，带 IS_OWNED_TAG 与 IMPORTANT_TAG。信的内容在 zh.csv 的 gw.story.letter.text，署名白烨戈（据 Localization/zh.csv:1041-1043、StoryGifts.cs:34-42）。'
---
