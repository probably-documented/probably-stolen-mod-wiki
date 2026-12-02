---
item_id: 'gofishing_potion_story_note_celine_complaint'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'use'
    text: '激活后打开手写纸条阅读界面，正文是「你药剂的副作用影响了我上台演出，我恨你。」，落款为「剧院的替身演员」'
    source: '据 TackleShop.Mod.Items.Setup.Attachments/StoryPaperAttachment.cs:9-27; TackleShop/PotionStoryCatalog.cs:153,12-22'
  - type: 'story'
    text: '席琳的正式演出因舞台状态不达标而失败时生成这张投诉纸条；舞台判定要求稳定度 ≥40、睡眠效果 <20、疲惫/激动/失眠/困倦 ≤40、口渴/恶心 ≤50，任一条不满足就转成本节点，3 天后纸条自动放进店前货架'
    source: '据 TackleShop/PotionStoryCore.cs:244-252,356-360; TackleShop/PotionStoryScheduleService.cs:112-128; TackleShop/PotionStoryRuntime.cs:176-197'
  - type: 'limit'
    text: '售价 0，带 IMPORTANT_TAG；占 2×2 格，只能当剧情纪念物阅读或留存，卖不出信用点'
    source: '据 Fishing.Items.story-papers.json:279-300; TackleShop/PotionStoryRuntime.cs:176-197'
sources:
  - source: '药剂委托剧情「剧院的替身演员」'
    detail: '席琳第二次上门委托正式演出的提神药剂；交付后若药剂没能通过舞台判定，剧情节点转到 celine_complaint，结算纸条在 3 天后自动发放（据 TackleShop/PotionStoryCatalog.cs:100-110,152-153; TackleShop/PotionStoryCore.cs:356-360; TackleShop/PotionStoryScheduleService.cs:112-128）'
related:
  - 'gofishing_potion_story_note_celine_final'
  - 'gofishing_potion_story_note_celine_plain_show'
  - 'gofishing_potion_story_note_celine_recovered'
  - 'gf_reagent_synthesizer'
notes: '价格 0，占 2×2 格，类型 DOCUMENT，带 IMPORTANT_TAG；正文与落款由 story_paper 附件按节点写入，不能改字；同一委托的成功结局是 celine_final，普通结局是 celine_plain_show（据 Fishing.Items.story-papers.json:279-300; TackleShop/PotionStoryCore.cs:344-365）'
---
