---
item_id: 'gofishing_potion_story_note_edwin_garden_fail'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'use'
    text: '激活后打开原版手写界面，正文是他把花养死后的告别：看起来自己不适合养花，准备离开这里，谢谢你的帮助；署名「恍惚的丈夫」'
    source: '据 TackleShop.Mod.Items.Setup.Attachments/StoryPaperAttachment.cs:13-16,22-25; TackleShop/PotionStoryCatalog.cs:159,164-171'
  - type: 'story'
    text: '养花委托的另一结局：第二次交付的药剂若力量 strength < 40，或药效不达标（稳定度 < 40、sleep ≥ 20、疲劳/口渴/困倦 > 40，或激动/失眠/恶心 > 50），花就养不活；与 edwin_final 同一节点，只由药效判定分开'
    source: '据 TackleShop/PotionStoryCore.cs:235-242,382-387'
  - type: 'limit'
    text: '0 价值、2×2 格；纸条不参与配方，也不会带来后续委托，读完这条线就结束'
    source: '据 Fishing.Items.story-papers.json:416-439; TackleShop/PotionStoryCore.cs:197-218'
sources:
  - source: '药剂委托的收尾回信'
    detail: '在「恍惚的丈夫」的养花委托里交上药效不够的药剂，节点转到 edwin_garden_fail；到期那天的日结排期把纸条直接放进前台物品栏，不需要访客上门（据 TackleShop/PotionStoryCore.cs:382-387,165-171; TackleShop/PotionStoryScheduleService.cs:109-115; TackleShop/PotionStoryRuntime.cs:286-295）'
    probability: '不随机：strength < 40 或 Work 不成立'
related:
  - 'gofishing_potion_story_note_edwin_final'
  - 'gofishing_potion_story_note_edwin_restless'
  - 'gofishing_potion_story_note_edwin_strong'
  - 'gf_reagent_custom'
notes: '价格 0，占 2×2 格，类型 DOCUMENT，带 IMPORTANT_TAG；前置是他先拿到 edwin_garden 的养花委托（第一次委托要落在轻度镇静那一档）（据 Fishing.Items.story-papers.json:416-439; TackleShop/PotionStoryCore.cs:366-375）'
---
