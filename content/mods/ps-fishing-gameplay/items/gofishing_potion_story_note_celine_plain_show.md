---
item_id: 'gofishing_potion_story_note_celine_plain_show'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'use'
    text: '激活后翻开原版手写纸条，正文是替身演员转正后的第一篇回信：演出结束听见掌声，但知道观众不是为她鼓掌，至少名字被印上了节目单；署名「剧院的替身演员」'
    source: '据 TackleShop.Mod.Items.Setup.Attachments/StoryPaperAttachment.cs:13-16,22-25; TackleShop/PotionStoryCatalog.cs:155,164-171'
  - type: 'story'
    text: '这条纸条对应 celine 线的「平平收场」：第一次委托要拿到正式角色（力量 ≥ 40、提神 ≥ 40，且药效满足稳定档），第二次交付时药效仍满足稳定档、但提神 alertness < 40，就只演出平平；它和 celine_final 处于同一节点，只差在提神是否 ≥ 40'
    source: '据 TackleShop/PotionStoryCore.cs:244-251,344-353,356-365'
  - type: 'limit'
    text: '0 价值，2×2 格；纸条不参与任何合成或加工，读完即收尾，没有后续委托'
    source: '据 Fishing.Items.story-papers.json:324-346; TackleShop/PotionStoryCore.cs:197-218'
sources:
  - source: '药剂委托的收尾回信'
    detail: '先在「剧院的替身演员」第一次委托时交出让力量与提神都达标、药效稳定的药剂，拿到正式角色；第二次交付时药效仍稳定但提神不足，节点转到 celine_plain_show，3 天后纸条进前台物品栏（据 TackleShop/PotionStoryCore.cs:344-365,165-171; TackleShop/PotionStoryScheduleService.cs:109-115）'
    probability: '不随机：第二次交付时药效仍满足稳定档、且 alertness < 40'
related:
  - 'gofishing_potion_story_note_celine_no_speed'
  - 'gofishing_potion_story_note_celine_recovered'
  - 'gofishing_potion_story_note_celine_unhealed'
  - 'gf_reagent_custom'
notes: '价格 0，占 2×2 格，类型 DOCUMENT，带 IMPORTANT_TAG；同一段剧情还有 celine_final（提神也达标）与 celine_complaint（药效不稳定或副作用超限）两个旁支（据 Fishing.Items.story-papers.json:324-346; TackleShop/PotionStoryCore.cs:356-365）'
---
