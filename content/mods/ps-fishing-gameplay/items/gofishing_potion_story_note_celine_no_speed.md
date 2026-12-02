---
item_id: 'gofishing_potion_story_note_celine_no_speed'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'use'
    text: '在物品栏里激活就能打开原版手写阅读界面，正文是替身演员的排练回信：导演说她状态不对，最后没让她上台，也不知道下次机会要等多久；署名是「剧院的替身演员」'
    source: '据 TackleShop.Mod.Items.Setup.Attachments/StoryPaperAttachment.cs:13-16,22-25; TackleShop/PotionStoryCatalog.cs:154,164-171'
  - type: 'story'
    text: '这是 celine 线「没上台」的收尾：第一次委托交付药剂时力量 strength ≥ 40，且药效要满足稳定档（稳定度 ≥ 40、sleep < 20、疲劳/激动/失眠/困倦 ≤ 40、口渴/恶心 ≤ 50），但提神 alertness < 40 才会走到这个节点；读过纸条后该段剧情记为结束，她不会再上门'
    source: '据 TackleShop/PotionStoryCore.cs:244-251,344-353,197-218'
  - type: 'limit'
    text: '基础价值 0，卖不出价；没有任何配方、加工或交付步骤用到纸条，它只作为剧情记录存在'
    source: '据 Fishing.Items.story-papers.json:301-323'
sources:
  - source: '药剂委托的收尾回信'
    detail: '给「剧院的替身演员」交完第一次委托的成品药剂（gf_reagent_custom），药效落在「力量够、提神不够」那一档后，剧情节点转到 celine_no_speed；3 天后节点到期，日结排期直接把纸条放进前台物品栏，不是由访客送来（据 TackleShop/PotionStoryCore.cs:353,165-171; TackleShop/PotionStoryScheduleService.cs:109-115; TackleShop/PotionStoryRuntime.cs:286-295）'
    probability: '不随机：由交付药剂的效果值决定（strength ≥ 40 且 alertness < 40）'
related:
  - 'gofishing_potion_story_note_celine_plain_show'
  - 'gofishing_potion_story_note_celine_recovered'
  - 'gofishing_potion_story_note_celine_unhealed'
  - 'gf_reagent_custom'
notes: '价格 0，占 2×2 格，类型 DOCUMENT，带 IMPORTANT_TAG；名称借原版手写纸条（NativeTextPrefix item_handnote），图标是内置 32×32 贴图，音效预设 Tiny（据 Fishing.Items.story-papers.json:301-323; TackleShop/PotionStoryPaperService.cs:68-80）'
---
