---
item_id: 'gofishing_potion_story_note_edwin_restless'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'use'
    text: '激活纸条读到他的抱怨：药好像没什么用，昨晚又睁着眼睛到天亮，分不清自己睡着还是醒着，还怀疑妻子想让他去找她，说明天要和她好好聊聊；署名「恍惚的丈夫」'
    source: '据 TackleShop.Mod.Items.Setup.Attachments/StoryPaperAttachment.cs:13-16,22-25; TackleShop/PotionStoryCatalog.cs:158,164-171'
  - type: 'story'
    text: 'edwin 线「没睡好」的结局：第一次委托的药剂 sleep 落在 20 到 64 之间却不够格当养花那一档（提神 ≥ 20、稳定度 < 40，或激动/失眠超过 40、疲劳/口渴/困倦/恶心超过 50）；又或者第一次的 sleep < 20 被退回重试后，第二次仍然 sleep < 20，也会走到这里'
    source: '据 TackleShop/PotionStoryCore.cs:366-381'
  - type: 'limit'
    text: '0 价值、2×2 格，没有配方用到；纸条只记录结果，读过即收尾，不会再出现第三次委托'
    source: '据 Fishing.Items.story-papers.json:393-415; TackleShop/PotionStoryCore.cs:197-218'
sources:
  - source: '药剂委托的收尾回信'
    detail: '「恍惚的丈夫」第一次委托时药效偏在中间档（有镇静但提神、稳定性或副作用超过养花那一档的限值），或重试后睡眠效果仍然不足，剧情就会落到 edwin_restless；3 天后纸条自动进前台物品栏（据 TackleShop/PotionStoryCore.cs:366-381,165-171; TackleShop/PotionStoryScheduleService.cs:109-115）'
    probability: '不随机：sleep ≥ 20 但不满足养花条件，或重试后 sleep 仍 < 20'
related:
  - 'gofishing_potion_story_note_edwin_strong'
  - 'gofishing_potion_story_note_edwin_final'
  - 'gofishing_potion_story_note_edwin_garden_fail'
  - 'gf_reagent_custom'
notes: '价格 0，占 2×2 格，类型 DOCUMENT，带 IMPORTANT_TAG；和 edwin_strong 的区别在 sleep 是否到 65，和 edwin_retry 的区别在是否还有一次改药机会（据 Fishing.Items.story-papers.json:393-415; TackleShop/PotionStoryCore.cs:368-381）'
---
