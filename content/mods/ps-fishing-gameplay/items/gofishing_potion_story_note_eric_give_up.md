---
item_id: 'gofishing_potion_story_note_eric_give_up'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'use'
    text: '激活纸条打开原版手写界面，正文是探险家第一次行程的放弃信：还是没能进去，两趟的花费超过收益，还嫌制药水平不够；署名「装备齐全的探险家」'
    source: '据 TackleShop.Mod.Items.Setup.Attachments/StoryPaperAttachment.cs:13-16,22-25; TackleShop/PotionStoryCatalog.cs:143,164-171'
  - type: 'story'
    text: '第一次行程阶段（eric_first / eric_slow / eric_recovered）的失败收尾：如果此前已经折返过一次（TripRetries 已用掉）而这次仍是「力量 ≥ 40、提神 < 40、药效达标」，或者此前已经用掉唯一一次疗伤（RecoveryUsed）后仍没达到「力量与提神都 ≥ 40」的出发标准，就直接写这张纸条收尾'
    source: '据 TackleShop/PotionStoryCore.cs:286-310'
  - type: 'story'
    text: '与 eric_slow 的分界：同样「力量 ≥ 40、提神 < 40」在第一次交付时只会转到 eric_slow（3 天后他再来一次），第二次仍如此才转成 eric_give_up'
    source: '据 TackleShop/PotionStoryCore.cs:297-305,165-171'
  - type: 'limit'
    text: '0 价值、2×2 格；纸条不参与合成、加工或出售，读完这段剧情即结束，不会再有新的委托'
    source: '据 Fishing.Items.story-papers.json:48-70'
sources:
  - source: '药剂委托的收尾回信'
    detail: '第一次委托的药剂被判定为「有力气、提神不足」且他已折返过一次，或疗伤恢复后仍配不出合格的出发药剂，节点就转 eric_give_up；3 天后日结排期把纸条放进柜台，柜台放不下则保留待领（据 TackleShop/PotionStoryCore.cs:165-171,286-310; TackleShop/PotionStoryScheduleService.cs:109-115; TackleShop/PotionStoryRuntime.cs:164-197,296-309）'
    probability: '不随机：TripRetries 已记过一次，或 RecoveryUsed 已生效且药效不达出发档'
related:
  - 'gofishing_potion_story_note_eric_final_fail'
  - 'gofishing_potion_story_note_eric_unhealed'
  - 'gofishing_potion_story_note_eric_door_fail'
  - 'gf_reagent_custom'
notes: '价格 0，占 2×2 格，类型 DOCUMENT，带 IMPORTANT_TAG；与 eric_slow 共用同一套判定，只差折返次数或疗伤机会是否用完（据 Fishing.Items.story-papers.json:48-70; TackleShop/PotionStoryCore.cs:297-310）'
---
