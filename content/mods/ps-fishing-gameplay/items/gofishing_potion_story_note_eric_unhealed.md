---
item_id: 'gofishing_potion_story_note_eric_unhealed'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'use'
    text: '激活后翻出探险家的告别纸条：养伤比想的难，手到现在还没什么知觉，他打算放弃后面的行程；署名「装备齐全的探险家」'
    source: '据 TackleShop.Mod.Items.Setup.Attachments/StoryPaperAttachment.cs:13-16,22-25; TackleShop/PotionStoryCatalog.cs:144,164-171'
  - type: 'story'
    text: '这是疗伤委托的失败收尾：他在第一次行程受伤（eric_injured_fast / eric_injured_plain）后等一瓶恢复药，交上的药剂修复 repair < 40，或药效不满足治疗档（稳定度 ≥ 40 且 疲劳/困倦/恶心 ≤ 50），就转 eric_unhealed；达标则转 eric_recovered，还能再下第二趟'
    source: '据 TackleShop/PotionStoryCore.cs:311-318,253-260'
  - type: 'limit'
    text: '纸条自身 0 价值、占 2×2 格，没有任何配方会用到它；它是这条支线的终点，之后不会再为探险家配药'
    source: '据 Fishing.Items.story-papers.json:71-93'
sources:
  - source: '疗伤失败的回信'
    detail: '第一次行程因药剂不达标让他受伤后，他会带着新的疗伤委托回来；这次交上的药若修复不足或稳定度不够，节点转 eric_unhealed，3 天后纸条由日结排期放进柜台，柜台满时保留（据 TackleShop/PotionStoryCore.cs:306-318,165-171; TackleShop/PotionStoryScheduleService.cs:109-115; TackleShop/PotionStoryRuntime.cs:164-197,296-309）'
    probability: '不随机：repair < 40 或 Healing 不成立'
related:
  - 'gofishing_potion_story_note_eric_give_up'
  - 'gofishing_potion_story_note_eric_final_fail'
  - 'gofishing_potion_story_note_eric_door_fail'
  - 'gf_reagent_custom'
notes: '价格 0，占 2×2 格，类型 DOCUMENT，带 IMPORTANT_TAG；同一疗伤节点另一结果是 eric_recovered（继续第二趟），差别只在 repair 与治疗档（据 Fishing.Items.story-papers.json:71-93; TackleShop/PotionStoryCore.cs:311-318）'
---
