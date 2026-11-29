---
item_id: 'gofishing_potion_story_note_eric_door_fail'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'use'
    text: '激活纸条读到他的第二封回信：门就在面前，但还是没能打开，看来没机会见到里面的东西了；署名「装备齐全的探险家」'
    source: '据 TackleShop.Mod.Items.Setup.Attachments/StoryPaperAttachment.cs:13-16,22-25; TackleShop/PotionStoryCatalog.cs:145,164-171'
  - type: 'story'
    text: 'eric 线撬门失败的收尾：第一次委托要配到力量 ≥ 40、提神 ≥ 40 且药效满足工作档，他才会带矿石回来并提出撬铁门；第二次交付的药剂只要不满足工作档（稳定度 < 40、sleep ≥ 20、疲劳/口渴/困倦 > 40，或激动/失眠/恶心 > 50），门就撬不开，力量高低都不影响这一条'
    source: '据 TackleShop/PotionStoryCore.cs:235-242,293-296,319-328'
  - type: 'limit'
    text: '0 价值、2×2 格，没有配方使用；撬门失败后这条线结束，拿不到最终的分红'
    source: '据 Fishing.Items.story-papers.json:94-116; TackleShop/PotionStoryCore.cs:197-218'
sources:
  - source: '药剂委托的收尾回信'
    detail: '先在第一次委托里让他成功上山（拿到 5 份 common_ore 与撬门委托），第二次交付的药剂药效不稳定或副作用超限就算撬门失败，节点转到 eric_door_fail；3 天后纸条进前台物品栏（据 TackleShop/PotionStoryCore.cs:319-328,165-171,188-190; TackleShop/PotionStoryScheduleService.cs:109-115）'
    probability: '不随机：第二次交付时 Work 不成立'
related:
  - 'gofishing_potion_story_note_eric_death'
  - 'gofishing_potion_story_note_eric_unhealed'
  - 'gofishing_potion_story_note_eric_final_fail'
  - 'gf_reagent_custom'
notes: '价格 0，占 2×2 格，类型 DOCUMENT，带 IMPORTANT_TAG；同一次撬门委托还有 eric_final_win（力量 ≥ 40 且药效达标）与 eric_final_fail（力量 < 40 但药效达标）两个旁支（据 Fishing.Items.story-papers.json:94-116; TackleShop/PotionStoryCore.cs:319-328）'
---
