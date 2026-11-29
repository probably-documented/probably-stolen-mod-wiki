---
item_id: 'gofishing_potion_story_note_edwin_final'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'use'
    text: '激活纸条翻到正文：他一直不擅长养活东西，靠药剂养活了一盆玫瑰，想在阳台上搭一个小花园，觉得妻子会喜欢；署名「恍惚的丈夫」'
    source: '据 TackleShop.Mod.Items.Setup.Attachments/StoryPaperAttachment.cs:13-16,22-25; TackleShop/PotionStoryCatalog.cs:157,164-171'
  - type: 'story'
    text: 'edwin 线最好的收尾：第一次或重试的委托要配出「轻度镇静」——sleep 在 20 到 64 之间、提神 alertness < 20、稳定度 ≥ 40、激动与失眠 ≤ 40、疲劳/口渴/困倦/恶心 ≤ 50，他才会问起养花的药；第二次交付力量 strength ≥ 40 且达到工作档（稳定度 ≥ 40、sleep < 20、疲劳/口渴/困倦 ≤ 40、激动/失眠/恶心 ≤ 50），玫瑰才养得活'
    source: '据 TackleShop/PotionStoryCore.cs:235-242,366-375,382-387'
  - type: 'limit'
    text: '纸条 0 价值、2×2 格，不参与合成；读完这段剧情结束，他不会再带新委托上门'
    source: '据 Fishing.Items.story-papers.json:370-392; TackleShop/PotionStoryCore.cs:197-218'
sources:
  - source: '药剂委托的收尾回信'
    detail: '先给「恍惚的丈夫」配出轻度镇静的药剂，他会提出养花的新委托；第二次交付的药剂力量足够且药效稳定，节点落到 edwin_final，3 天后纸条进前台物品栏（据 TackleShop/PotionStoryCore.cs:366-387,165-171; TackleShop/PotionStoryScheduleService.cs:109-115）'
    probability: '不随机：第二次交付 strength ≥ 40 且 Work 成立'
related:
  - 'gofishing_potion_story_note_edwin_garden_fail'
  - 'gofishing_potion_story_note_edwin_restless'
  - 'gofishing_potion_story_note_edwin_strong'
  - 'gf_reagent_custom'
notes: '价格 0，占 2×2 格，类型 DOCUMENT，带 IMPORTANT_TAG；与 edwin_garden_fail 共用 edwin_garden 节点，差别只在第二次交付的药剂够不够强、够不够稳（据 Fishing.Items.story-papers.json:370-392; TackleShop/PotionStoryCore.cs:382-387）'
---
