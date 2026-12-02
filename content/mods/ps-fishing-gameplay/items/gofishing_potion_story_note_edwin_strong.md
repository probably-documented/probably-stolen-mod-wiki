---
item_id: 'gofishing_potion_story_note_edwin_strong'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'use'
    text: '激活纸条读到的是一封近乎责怪的信：她消失了，好久没梦到她，他只是想稍微睡一下，不是现在这样；署名「恍惚的丈夫」'
    source: '据 TackleShop.Mod.Items.Setup.Attachments/StoryPaperAttachment.cs:13-16,22-25; TackleShop/PotionStoryCatalog.cs:156,164-171'
  - type: 'story'
    text: 'edwin 线最差的收尾：第一次或重试的委托里药剂 sleep ≥ 65，镇静过头，直接盖掉了他想保留的那点幻影；判定排在养花分支之前，哪怕其他指标都合格也照样走这条'
    source: '据 TackleShop/PotionStoryCore.cs:366-371'
  - type: 'limit'
    text: '0 价值、2×2 格；纸条没有配方用途，读过这段剧情就结束，不会再给他配第二次药'
    source: '据 Fishing.Items.story-papers.json:347-369; TackleShop/PotionStoryCore.cs:197-218'
sources:
  - source: '药剂委托的收尾回信'
    detail: '「恍惚的丈夫」第一次委托时把镇静效果配到 65 以上，节点直接转到 edwin_strong；到期那天的日结排期把纸条放进前台物品栏，不算访客赠送（据 TackleShop/PotionStoryCore.cs:366-371,165-171; TackleShop/PotionStoryScheduleService.cs:109-115）'
    probability: '不随机：交付药剂的 sleep ≥ 65'
related:
  - 'gofishing_potion_story_note_edwin_restless'
  - 'gofishing_potion_story_note_edwin_final'
  - 'gofishing_potion_story_note_edwin_garden_fail'
  - 'gf_reagent_custom'
notes: '价格 0，占 2×2 格，类型 DOCUMENT，带 IMPORTANT_TAG；这一条只出现在第一次或重试的委托上，养花委托（edwin_garden）不会再判成 edwin_strong（据 Fishing.Items.story-papers.json:347-369; TackleShop/PotionStoryCore.cs:366-387）'
---
