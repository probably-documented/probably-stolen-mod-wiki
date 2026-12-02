---
item_id: 'gofishing_potion_story_note_martin_sleep_end'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'use'
    text: '激活后翻开守卫的感谢纸条：失眠问题解决了，以后可以好好工作；署名「仓库的守卫」'
    source: '据 TackleShop.Mod.Items.Setup.Attachments/StoryPaperAttachment.cs:13-16,22-25; TackleShop/PotionStoryCatalog.cs:148,164-171'
  - type: 'story'
    text: 'martin 线「药太猛」的收尾：第一次或第二次委托的药剂提神 ≥ 40、sleep < 20、稳定度 ≥ 40、困倦 ≤ 40，但激动/失眠 > 40 或 疲劳/口渴/恶心 > 50，会转 martin_sleep（小偷抓到了，他回家却睡不着）；此后再交任何一瓶有效药剂都直接转 martin_sleep_end，不再检查药效'
    source: '据 TackleShop/PotionStoryCore.cs:329-337'
  - type: 'limit'
    text: '0 价值、2×2 格；纸条不参与合成或加工，读完这段剧情即结束，守卫一家的问题到此为止'
    source: '据 Fishing.Items.story-papers.json:163-185'
sources:
  - source: '失眠问题的回信'
    detail: '把仓库守住的药带出了失眠副作用后，他会再上门讨一瓶助眠药；在 martin_sleep 交付时 Submit 直接转 martin_sleep_end，不看力量、修复或稳定度，只要求药剂本身通过基本校验；3 天后日结排期把纸条放进柜台，柜台满时保留待领（据 TackleShop/PotionStoryCore.cs:336-337,273-283; TackleShop/PotionStoryScheduleService.cs:109-115; TackleShop/PotionStoryRuntime.cs:164-197,296-309）'
    probability: '不随机：交付任意有效药剂即触发'
related:
  - 'gofishing_potion_story_note_martin_promotion'
  - 'gofishing_potion_story_note_martin_transfer'
  - 'gofishing_potion_story_note_martin_dock_fail'
  - 'gf_reagent_custom'
notes: '价格 0，占 2×2 格，类型 DOCUMENT，带 IMPORTANT_TAG；与 martin_success 同属第一次/第二次委托的成功档，差别在副作用：激动、失眠、疲劳、口渴、恶心任一超标就会被判成失眠线（据 Fishing.Items.story-papers.json:163-185; TackleShop/PotionStoryCore.cs:331-337）'
---
