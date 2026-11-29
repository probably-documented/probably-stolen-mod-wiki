---
item_id: 'gofishing_potion_story_note_martin_transfer'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'use'
    text: '激活后是一封从码头寄来的纸条：码头留下他了，钱比以前少一点，但每天日落就能回家，还能和儿子一起吃晚饭；署名「仓库的守卫」'
    source: '据 TackleShop.Mod.Items.Setup.Attachments/StoryPaperAttachment.cs:13-16,22-25; TackleShop/PotionStoryCatalog.cs:146,164-171'
  - type: 'story'
    text: 'martin 线「被辞退后去码头」的成功分支：两次提神药都没守住仓库（martin_first → martin_retry → martin_job）后他去码头找活，这次交上的药剂力量 ≥ 40 且药效达标（稳定度 ≥ 40、sleep < 20、疲劳/口渴/困倦 ≤ 40、激动/失眠/恶心 ≤ 50），码头就留下了他'
    source: '据 TackleShop/PotionStoryCore.cs:329-343; TackleShop/PotionStoryCatalog.cs:92-98'
  - type: 'limit'
    text: '0 价值、2×2 格，没有配方或加工用途；纸条到手即表示这条委托线结束，不会有后续换工作的剧情'
    source: '据 Fishing.Items.story-papers.json:140-162'
sources:
  - source: '码头工作的回信'
    detail: '第一次委托失败转 martin_retry、第二次仍失败转 martin_job（被辞退，准备去码头搬货），在 martin_job 交上力量与药效都达标的药剂就转 martin_transfer；3 天后日结排期把纸条放进柜台，柜台满时保留待领（据 TackleShop/PotionStoryCore.cs:329-343,165-171; TackleShop/PotionStoryScheduleService.cs:109-115; TackleShop/PotionStoryRuntime.cs:164-197,296-309）'
    probability: '不随机：strength ≥ 40 且 药效 Work 成立'
related:
  - 'gofishing_potion_story_note_martin_dock_fail'
  - 'gofishing_potion_story_note_martin_promotion'
  - 'gofishing_potion_story_note_martin_sleep_end'
  - 'gf_reagent_custom'
notes: '价格 0，占 2×2 格，类型 DOCUMENT，带 IMPORTANT_TAG；与 martin_dock_fail 共用 martin_job 节点，区别只在力量是否到 40、药效是否达标（据 Fishing.Items.story-papers.json:140-162; TackleShop/PotionStoryCore.cs:338-343）'
---
