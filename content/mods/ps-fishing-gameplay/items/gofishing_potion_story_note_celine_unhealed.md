---
item_id: 'gofishing_potion_story_note_celine_unhealed'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'use'
    text: '激活后打开原版手写界面，正文是没治好的回信：医生说还得继续疗养，她暂时不回剧院，有人介绍她做居家工作；署名「剧院的替身演员」'
    source: '据 TackleShop.Mod.Items.Setup.Attachments/StoryPaperAttachment.cs:13-16,22-25; TackleShop/PotionStoryCatalog.cs:151,164-171'
  - type: 'story'
    text: '这是 celine 线的「没治好」收尾：受伤后第二次交付的药剂若维修 repair < 40，或药效不满足治疗档（稳定度 ≥ 40、疲劳/困倦/恶心 ≤ 50），就判定继续疗养，剧情到此结束'
    source: '据 TackleShop/PotionStoryCore.cs:354-355,253-260,197-218'
  - type: 'limit'
    text: '0 价值、2×2 格，不参与任何配方；纸条只是剧情记录，交付出去也不会再触发新委托'
    source: '据 Fishing.Items.story-papers.json:232-254'
sources:
  - source: '药剂委托的收尾回信'
    detail: '在 celine 受伤后的第二次委托上没有配出够用的修复药剂（repair 不足或药效不稳），剧情节点转到 celine_unhealed；3 天后纸条由日结排期自动放进前台物品栏（据 TackleShop/PotionStoryCore.cs:354-355,165-171; TackleShop/PotionStoryScheduleService.cs:109-115; TackleShop/PotionStoryRuntime.cs:286-295）'
    probability: '不随机：repair < 40，或 Healing 不成立'
related:
  - 'gofishing_potion_story_note_celine_recovered'
  - 'gofishing_potion_story_note_celine_no_speed'
  - 'gofishing_potion_story_note_celine_plain_show'
  - 'gf_reagent_synthesizer'
notes: '价格 0，占 2×2 格，类型 DOCUMENT，带 IMPORTANT_TAG；与 celine_recovered 共用 celine_injured 节点，只由 repair 与治疗档的判定分开（据 Fishing.Items.story-papers.json:232-254; TackleShop/PotionStoryCore.cs:354-355）'
---
