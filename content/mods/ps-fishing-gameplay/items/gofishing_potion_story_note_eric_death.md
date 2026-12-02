---
item_id: 'gofishing_potion_story_note_eric_death'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'use'
    text: '激活纸条打开原版手写界面，正文只有一句控诉：你的药剂害死了我朋友，你这个杀人凶手；署名不是探险家本人，而是「探险家的朋友」'
    source: '据 TackleShop.Mod.Items.Setup.Attachments/StoryPaperAttachment.cs:13-16,22-25; TackleShop/PotionStoryCatalog.cs:141,164-171'
  - type: 'story'
    text: 'eric 线的死亡结局：第一次委托（或中途退回重来的 eric_slow、伤好后重来的 eric_recovered）交上来的药剂力量 strength < 20，判定为药剂太弱当场出事，直接跳到死亡节点，后面的撬门与分红都不会发生'
    source: '据 TackleShop/PotionStoryCore.cs:286-292'
  - type: 'limit'
    text: '0 价值、2×2 格，纸条没有配方用途；这条支线一旦走到死亡就没有后续委托，也不会有矿石或分红'
    source: '据 Fishing.Items.story-papers.json:2-24; TackleShop/PotionStoryCore.cs:165-171,197-218'
sources:
  - source: '药剂委托的收尾回信'
    detail: '第一次给「装备齐全的探险家」交药剂时力量不到 20，剧情节点立刻转到 eric_death；3 天后纸条由日结排期放进前台物品栏，不用等访客上门（据 TackleShop/PotionStoryCore.cs:286-292,165-171; TackleShop/PotionStoryScheduleService.cs:109-115; TackleShop/PotionStoryRuntime.cs:286-295）'
    probability: '不随机：交付药剂的 strength < 20'
related:
  - 'gofishing_potion_story_note_eric_door_fail'
  - 'gofishing_potion_story_note_eric_unhealed'
  - 'gofishing_potion_story_note_eric_give_up'
  - 'gf_reagent_custom'
notes: '价格 0，占 2×2 格，类型 DOCUMENT，带 IMPORTANT_TAG；唯一署名不是委托人的纸条，作者是探险家的朋友（据 Fishing.Items.story-papers.json:2-24; TackleShop/PotionStoryCatalog.cs:164-171）'
---
