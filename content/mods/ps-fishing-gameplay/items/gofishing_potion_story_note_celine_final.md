---
item_id: 'gofishing_potion_story_note_celine_final'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'use'
    text: '激活后打开手写纸条阅读界面，正文是「新海报出来了，第三行就是我的名字……谢谢你的帮助。」，落款为「剧院的替身演员」'
    source: '据 TackleShop.Mod.Items.Setup.Attachments/StoryPaperAttachment.cs:9-27; TackleShop/PotionStoryCatalog.cs:152,12-22'
  - type: 'story'
    text: '席琳的正式演出成功时生成这张感谢纸条：舞台状态通过（稳定度 ≥40、睡眠 <20、各项副作用在阈值内）且警觉 ≥40 才转成本节点；3 天后纸条自动放进店前货架'
    source: '据 TackleShop/PotionStoryCore.cs:244-252,356-365; TackleShop/PotionStoryScheduleService.cs:112-128; TackleShop/PotionStoryRuntime.cs:176-197'
  - type: 'limit'
    text: '售价 0，带 IMPORTANT_TAG；占 2×2 格，只能当剧情纪念物阅读或留存，卖不出信用点'
    source: '据 Fishing.Items.story-papers.json:256-277; TackleShop/PotionStoryRuntime.cs:176-197'
sources:
  - source: '药剂委托剧情「剧院的替身演员」'
    detail: '完成席琳的正式演出委托并拿到最好结局后，剧情节点转到 celine_final，纸条在 3 天后自动发放；同一委托的失败结局是 celine_complaint，警觉不足则是 celine_plain_show（据 TackleShop/PotionStoryCatalog.cs:152-153; TackleShop/PotionStoryCore.cs:356-365; TackleShop/PotionStoryScheduleService.cs:112-128）'
related:
  - 'gofishing_potion_story_note_celine_complaint'
  - 'gofishing_potion_story_note_celine_plain_show'
  - 'gofishing_potion_story_note_celine_no_speed'
  - 'gofishing_potion_story_note_celine_recovered'
  - 'gf_reagent_synthesizer'
notes: '价格 0，占 2×2 格，类型 DOCUMENT，带 IMPORTANT_TAG；正文与落款由 story_paper 附件按节点写入；这张是席琳线的成功结局，纸条本身没有任何数值效果（据 Fishing.Items.story-papers.json:256-277; TackleShop.Mod.Items.Setup.Attachments/StoryPaperAttachment.cs:20-27）'
---
