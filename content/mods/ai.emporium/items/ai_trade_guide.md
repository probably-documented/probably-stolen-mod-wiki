---
item_id: 'ai_trade_guide'
mod: 'ai.emporium'
usage:
  - type: 'use'
    text: '翻开是三页对照表: Claude 到 GLM, GPT 到 Llama, MiMo 到 Seed, 每页五位常客, 每人一行姓名, 一行势力, 收与卖两栏; 书页窗口 648x568, 可拖动可缩放, 右上关闭, 底部左右翻页带页码.'
    source: '据 AiEmporium.Books.trade_guide.json:2-13,55-57,370,683;PaperBookRegistry.cs:706-711'
  - type: 'drag-target'
    text: '带 GUIDE_PAPER_TAG 与 IMPORTANT_TAG, 可以塞进 GLM 的名片夹 (名片夹只收已拥有的非容器 DOCUMENT), 也能放进本体的检视指南手册 (只收 GUIDE_PAPER_TAG 与放大镜).'
    source: '据 GlmFolio.cs:122-129;UnusedDirectory.cs:918;PaperBookRegistry.cs:701-704'
  - type: 'use'
    text: '表格里的势力不是写死的: 每次打开都按 AI 的 Faction 现查 StoreReputation, 声望系统改了派系名会跟着变; 收栏是她向你买, 卖栏是她带来卖, 两栏文本都在 zh.csv 的 book.trade_guide 段.'
    source: '据 AiNativeLocalization.cs:15-27;Localization/zh.csv:61-113'
  - type: 'story'
    text: 'GLM 第一次到店被拦下汇报时把 glm_folio_report_stage 从 0 推到 1, 下一段对话开头连名片夹一起交给你; 表先塞进名片夹再放前台或库存, 两处都满就等人腾位置.'
    source: '据 GlmFolio.cs:139-153,217-281'
sources:
  - source: 'GLM 的首次汇报'
    detail: '不是买来的: 只有 GLM 的那次汇报会发这本表, stage 已经推进过就不再给第二本.(据 GlmFolio.cs:139-153,261-262)'
    probability: '一次性 (glm_folio_report_stage 0 到 1)'
  - source: 'DLL 内嵌书页'
    detail: '三页内容与 trade_guide_sheet.png 都在 AiEmporium.dll 的嵌入资源里, 物品本体由 PaperBookRegistry 按 JSON 的 item 段生成.(据 AiEmporium.Books.trade_guide.json:996-1005;AiAssets.cs:188-213)'
related:
  - 'ai_glm_card_folio'
  - 'ai_card_glm'
  - 'ai_card_kimi'
  - 'ai_card_gpt'
notes: '价格 0; DOCUMENT + IMPORTANT_TAG + GUIDE_PAPER_TAG; 三页共十五位常客; 书页 648x568 (设计 324x284), 可拖动缩放; 占地待补充; AI 访客不收 DOCUMENT, 卖不掉.(据 PaperBookRegistry.cs:697-712;AiBuyFilter.cs:34-42)'
---
