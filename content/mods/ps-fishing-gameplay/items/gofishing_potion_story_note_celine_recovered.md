---
item_id: 'gofishing_potion_story_note_celine_recovered'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'use'
    text: '激活纸条打开原版手写界面，正文是受伤后康复的回信：她已经能正常走路，剧院问她要不要回去管道具，以后不用再做危险动作；署名「剧院的替身演员」'
    source: '据 TackleShop.Mod.Items.Setup.Attachments/StoryPaperAttachment.cs:13-16,22-25; TackleShop/PotionStoryCatalog.cs:150,164-171'
  - type: 'story'
    text: 'celine 线唯一的「治好腿」结局：第一次委托把药配砸（力量 < 40，或药效不满足稳定档）让她受伤，第二次交付的药剂必须带维修 repair ≥ 40，且满足治疗档（稳定度 ≥ 40、疲劳/困倦/恶心 ≤ 50），才能拿到这张纸条'
    source: '据 TackleShop/PotionStoryCore.cs:349-355,253-260'
  - type: 'limit'
    text: '纸条本身 0 价值、占 2×2 格，没有配方使用它；它只记录剧情结果，读完这段剧情即结束'
    source: '据 Fishing.Items.story-papers.json:209-231; TackleShop/PotionStoryCore.cs:197-218'
sources:
  - source: '药剂委托的收尾回信'
    detail: '替身演员 celine 受伤后带着新委托上门（第一次委托失败才会进入 celine_injured），交上 repair ≥ 40 且符合治疗档的药剂即判定康复；3 天后日结排期把纸条放进前台物品栏（据 TackleShop/PotionStoryCore.cs:349-355,165-171; TackleShop/PotionStoryScheduleService.cs:109-115）'
    probability: '不随机：repair ≥ 40 且 Healing 成立'
related:
  - 'gofishing_potion_story_note_celine_unhealed'
  - 'gofishing_potion_story_note_celine_no_speed'
  - 'gofishing_potion_story_note_celine_plain_show'
  - 'gf_reagent_custom'
notes: '价格 0，占 2×2 格，类型 DOCUMENT，带 IMPORTANT_TAG；同一节点另一结果是 celine_unhealed（repair 不够或药效不达治疗档）（据 Fishing.Items.story-papers.json:209-231; TackleShop/PotionStoryCore.cs:354-355）'
---
