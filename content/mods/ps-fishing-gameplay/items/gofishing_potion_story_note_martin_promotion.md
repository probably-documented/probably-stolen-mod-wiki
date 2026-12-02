---
item_id: 'gofishing_potion_story_note_martin_promotion'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'use'
    text: '激活后翻开仓库守卫的谢礼纸条：他当上队长了，留下的是一点小心意；署名「仓库的守卫」'
    source: '据 TackleShop.Mod.Items.Setup.Attachments/StoryPaperAttachment.cs:13-16,22-25; TackleShop/PotionStoryCatalog.cs:147,164-171'
  - type: 'story'
    text: 'martin 线最顺利的收尾：第一次委托交上的药剂提神 ≥ 40、sleep < 20、稳定度 ≥ 40、困倦 ≤ 40，且激动/失眠 ≤ 40、疲劳/口渴/恶心 ≤ 50，转 martin_success；3 天后他到店报告抓到小偷，再过 3 天日结排期才把纸条连同 500 信用点一起放进柜台'
    source: '据 TackleShop/PotionStoryCore.cs:213-216,329-335,165-171; TackleShop/PotionStoryRuntime.cs:164-174,186-190'
  - type: 'limit'
    text: '纸条 0 价值、2×2 格；与其他纸条不同的是，这个节点同时发放 500 信用点（整个药剂剧情里只有 eric_final_win 的现金是 1000）'
    source: '据 TackleShop/PotionStoryRuntime.cs:164-197; Fishing.Items.story-papers.json:117-139'
sources:
  - source: '升职谢礼与现金'
    detail: '第一次委托的药剂让守卫保持清醒并抓住小偷后，他先以 martin_success 节点到店报喜；再等 3 天转成 martin_promotion 时，日结排期同时发放纸条与 500 信用点，柜台放不下则两者都保留待领（据 TackleShop/PotionStoryCore.cs:329-335,213-216; TackleShop/PotionStoryScheduleService.cs:109-115; TackleShop/PotionStoryRuntime.cs:164-197,249-295）'
    probability: '不随机：第一次委托的药效同时满足提神与稳定档'
  - source: '剧情开线条件'
    detail: '药剂剧情要先在威利处开通 2000 信用点的「药剂设备采购」，合成器与搅拌机/制粉机到手并满 5 天后，夜间才按 50% 概率随机开线；守卫是四位委托人之一（据 TackleShop/WillyServiceCatalog.cs:18; TackleShop/PotionStoryEquipmentService.cs:12-40; TackleShop/PotionStoryCore.cs:123-130,132-157; TackleShop/PotionStoryScheduleService.cs:18-32）'
related:
  - 'gofishing_potion_story_note_martin_transfer'
  - 'gofishing_potion_story_note_martin_sleep_end'
  - 'gofishing_potion_story_note_martin_dock_fail'
  - 'gf_reagent_custom'
notes: '价格 0，占 2×2 格，类型 DOCUMENT，带 IMPORTANT_TAG；发放凭据为两条独立奖励（story/martin_promotion/paper 与 story/martin_promotion/cash），现金 500（据 Fishing.Items.story-papers.json:117-139; TackleShop/PotionStoryRuntime.cs:168-174,186-197）'
---
