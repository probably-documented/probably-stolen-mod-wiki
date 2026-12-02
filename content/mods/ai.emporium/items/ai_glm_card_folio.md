---
item_id: 'ai_glm_card_folio'
mod: 'ai.emporium'
usage:
  - type: 'use'
    text: '深紫封皮的名片册，打开是 10×10 格收纳：只收已归属、带 DOCUMENT 标签、不是容器、也不是它自己的文件，所以名片和交易指南能夹进去，箱子一类塞不进去。'
    source: '据 GlmFolio.cs:102-129'
  - type: 'use'
    text: '第一次向治安部举报 GLM 时她当场拦下，两段对话后店里多出一本名片夹和一张来客交易对照表，指南先被放夹子里；夹子优先摆柜台外侧，柜台放不下再进店内仓库。'
    source: '据 GlmFolio.cs:131-153,217-281'
  - type: 'use'
    text: '柜台和仓库同时满时不会丢件：系统提示「腾出空位后会自动补发」，之后只要这两处有一格空出来，就会把夹子补送到店里。'
    source: '据 GlmFolio.cs:155-200,217-256;Localization/zh.csv:1877'
  - type: 'story'
    text: '只发一次：举报拦截只会触发一次（阶段从 0 记到 1 再记到 2），之后无论再举报她几次都不会再送第二本；它本身可以当文档收进档案箱。'
    source: '据 GlmFolio.cs:139-153,259-267;Localization/zh.csv:1876'
sources:
  - source: '第一次举报拦截'
    detail: '她作为客人时第一次被举报会插一段拦截：先说手先挪开、别让楼上知道，再顺手把这本旧夹子塞过来，夹子里的熟客备忘就是来客交易对照表.(据 GlmFolio.cs:131-153;Localization/zh.csv:319-320)'
  - source: '柜台与仓库补发'
    detail: '生成时先给夹子和指南都设归属，再把指南装进夹子，然后按柜台、仓库的顺序找位置；两处都满就挂起等待，空间一空自动补送.(据 GlmFolio.cs:217-281)'
related:
  - 'ai_card_glm'
  - 'ai_trade_guide'
  - 'ai_card_seed'
notes: '价格 0，占 2×4 格；DOCUMENT 加 CONTAINER_TAG，AI 收购时按 DOCUMENT 保护跳过. 10×10 格只收文档类；它不在 GLM 的带货清单里，只能靠第一次举报拿到；夹子与对照表是一套，指南已经在里面.(据 GlmFolio.cs:102-129,217-281;PaperBookRegistry.cs:696-712;AiRegistry.cs:88-94;AiBuyFilter.cs:36-51)'
---
