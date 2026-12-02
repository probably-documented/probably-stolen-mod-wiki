---
item_id: 'gofishing_potion_story_note_eric_final_fail'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'use'
    text: '在物品栏激活后翻开原版手写纸条：正文写他放弃了那扇铁门，两趟的花费已经超过收益，同伴也不想再去；署名是「装备齐全的探险家」'
    source: '据 TackleShop.Mod.Items.Setup.Attachments/StoryPaperAttachment.cs:13-16,22-25; TackleShop/PotionStoryCatalog.cs:142,164-171'
  - type: 'story'
    text: '这是探险家第二段委托（铁门）的「有力气但没撬开」结局：交上的药剂力量 strength < 40、但药效仍达标（稳定度 ≥ 40、sleep < 20、疲劳/口渴/困倦 ≤ 40、激动/失眠/恶心 ≤ 50）时转入此节点；力量达到 40 会转 eric_final_win（不发纸条，只发 1000 信用点），药效不达标则转 eric_door_fail'
    source: '据 TackleShop/PotionStoryCore.cs:319-328; TackleShop/PotionStoryRuntime.cs:168-172,186-190'
  - type: 'limit'
    text: '纸条本身 0 价值、占 2×2 格，没有任何配方或加工步骤使用它；它只记录剧情结果，读完这段剧情即结束'
    source: '据 Fishing.Items.story-papers.json:25-47'
sources:
  - source: '药剂委托的收尾回信'
    detail: '先在「装备齐全的探险家」第一次委托拿到 eric_success（成功抵达观测站），再在第二段委托交上力量不足但药效稳定的药剂；交付后节点转 eric_final_fail，3 天后日结排期把纸条直接放进柜台，柜台放不下就保留待领（据 TackleShop/PotionStoryCore.cs:165-171,319-328; TackleShop/PotionStoryScheduleService.cs:109-115; TackleShop/PotionStoryRuntime.cs:164-197,296-309）'
    probability: '不随机：strength < 40 且 药效 Work 成立'
  - source: '剧情开线条件'
    detail: '这条线不会凭空开始：要在威利处花 2000 信用点开通「药剂设备采购」，拿到合成器与搅拌机/制粉机并满 5 天后，夜间才有 50% 概率随机开一位委托人的故事（据 TackleShop/WillyServiceCatalog.cs:18; TackleShop/PotionStoryEquipmentService.cs:12-40; TackleShop/PotionStoryCore.cs:123-130,132-157; TackleShop/PotionStoryScheduleService.cs:18-32）'
related:
  - 'gofishing_potion_story_note_eric_give_up'
  - 'gofishing_potion_story_note_eric_unhealed'
  - 'gofishing_potion_story_note_eric_door_fail'
  - 'gf_reagent_custom'
notes: '价格 0，占 2×2 格，类型 DOCUMENT，带 IMPORTANT_TAG；名称借原版手写纸条（NativeTextPrefix item_handnote），图标是内置 32×32 纸条贴图，音效预设 Tiny（据 Fishing.Items.story-papers.json:25-47; TackleShop/PotionStoryPaperService.cs:68-80）'
---
