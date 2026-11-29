---
item_id: 'ai_card_minimax'
mod: 'ai.emporium'
usage:
  - type: 'use'
    text: '印着便携摄像机图标的联络卡，翻开只有一处关闭按钮，可以拖着走；卡是纸质文件，不占货架位。她给卡时先把镜头盖打开，说卖的东西要先拍一张再谈价。'
    source: '据 AiCardReading.cs:21-27;PaperBookRegistry.cs:696-712;AiEmporium.Books.card_minimax.json;AiLinesCard.cs:19'
  - type: 'order'
    text: '通讯录里写「MiniMax（工具与补给）」，默认号码 4560；拨号后她次日到店，电话冷却 3 天。治安部常客号与 Claude 的 314 等号码同池，撞号时她的号会顺延到下一个空号。'
    source: '据 AiPhones.cs:22,112-126,329;AiCards.cs:227-296;AiSettings.cs:84-94'
  - type: 'sell'
    text: '她收食品、药品和饮水。带液态容器的水必须是纯度 9800 以上的干净水，空瓶和脏水一律不收；同样一瓶水若带酒或化学品标签，就按那个标签另行判定。'
    source: '据 AiRegistry.cs:267;AiClientFactory.cs:189-190;AiBuyFilter.cs:14-34'
  - type: 'use'
    text: '她带货只有四样：rds、turbo_booster、flashlight、wire，每次 2 到 3 件，全都按 TOOL 类摆出来，整包买下让 10%。'
    source: '据 AiRegistry.cs:268-272;AiClientFactory.cs:198-200'
sources:
  - source: '首次见面交接'
    detail: '她交代完「合作过的我都留一张」才递卡；卡先进前台，前台放不下再塞店内仓库，两处都满就销毁并说下次再给.(据 AiLinesCard.cs:19;AiArrivalHooks.cs:13-31;AiCards.cs:23-45)'
  - source: '到店排程'
    detail: '第 8 天起可以来店，保底首访从第 10 天起算，之后每次间隔 4 天；Tier2 基础判定 20%，叠加治安部声望，每天最多两位常客.(据 AiRegistry.cs:258-265;AiScheduler.cs:63-88,104-115,166-181)'
related:
  - 'ai_card_mimo'
  - 'ai_card_glm'
  - 'ai_trade_guide'
notes: '价格 0，占 2×1 格；DOCUMENT 加 IMPORTANT_TAG、GUIDE_PAPER_TAG，value 0，AI 不收购. 第 8 天预算约 380（300 加每天 10）；属治安部阵营，不收违禁品；拍照只是她的开场白，不产生任何记录.(据 AiRegistry.cs:258-272;PaperBookRegistry.cs:696-712;AiBuyFilter.cs:36-51;AiSpec.cs:222-235)'
---
