---
item_id: 'gofishing_potion_story_note_martin_dock_fail'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'use'
    text: '激活后翻开守卫的纸条：码头那边试了几天，还是干不动重活，他准备先找点别的糊口；署名「仓库的守卫」'
    source: '据 TackleShop.Mod.Items.Setup.Attachments/StoryPaperAttachment.cs:13-16,22-25; TackleShop/PotionStoryCatalog.cs:149,164-171'
  - type: 'story'
    text: 'martin 线「码头也干不动」的失败收尾：被辞退后进入 martin_job，交上的药剂力量 < 40 或药效不达标（稳定度 < 40，或 sleep ≥ 20，或疲劳/口渴/困倦 > 40，或激动/失眠/恶心 > 50），码头干几天就撑不住'
    source: '据 TackleShop/PotionStoryCore.cs:338-343; TackleShop/PotionStoryCatalog.cs:92-98'
  - type: 'limit'
    text: '0 价值、2×2 格，没有任何配方使用它；纸条到手即表示这条委托线结束'
    source: '据 Fishing.Items.story-papers.json:186-208'
sources:
  - source: '码头试工的回信'
    detail: '守卫连续两次没守住仓库（martin_first → martin_retry → martin_job）后准备去码头搬货，这次交上的药剂如果力量不足或药效不稳，就转 martin_dock_fail；3 天后日结排期把纸条放进柜台，柜台满时保留待领（据 TackleShop/PotionStoryCore.cs:329-343,165-171; TackleShop/PotionStoryScheduleService.cs:109-115; TackleShop/PotionStoryRuntime.cs:164-197,296-309）'
    probability: '不随机：strength < 40 或 药效 Work 不成立'
related:
  - 'gofishing_potion_story_note_martin_transfer'
  - 'gofishing_potion_story_note_martin_promotion'
  - 'gofishing_potion_story_note_martin_sleep_end'
  - 'gf_reagent_custom'
notes: '价格 0，占 2×2 格，类型 DOCUMENT，带 IMPORTANT_TAG；与 martin_transfer 共用 martin_job 节点，失败档只看力量与药效（据 Fishing.Items.story-papers.json:186-208; TackleShop/PotionStoryCore.cs:338-343）'
---
