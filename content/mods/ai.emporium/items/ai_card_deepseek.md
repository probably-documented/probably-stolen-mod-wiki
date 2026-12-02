---
item_id: 'ai_card_deepseek'
mod: 'ai.emporium'
usage:
  - type: 'use'
    text: '激活名片翻出一张可拖动的便签卡，角落画着一尾蓝色小鲸鱼，卡上只有手写号码和兼作备忘的几行字；卡片身份是文件，不能当商品摆出去。'
    source: '据 AiCardReading.cs:21-28;PaperBookRegistry.cs:697-712;AiEmporium.Books.card_deepseek.json'
  - type: 'order'
    text: '拿到卡后通讯录出现「DeepSeek（食物日用收购）」或按当前路线换成带货、送礼的称号，号码 2048；拨号能让她按通话说的日期到店，电话冷却默认 3 天。'
    source: '据 AiPhones.cs:13,177-181,336-348;AiCards.cs:227-296;AiSettings.cs:84-90'
  - type: 'use'
    text: '买下隔壁产业房并启用看护后，她的电话里多出「货物配送 · 店铺 ↔ 产业房」与产业房方案两项：放进保留物资、生产原料的货由她送到产业房，要从产业房取回的货点领取即可。'
    source: '据 AiPhones.cs:396-405;DeepSeekConstruction.cs:4228-4240'
  - type: 'story'
    text: '她平时来买食品、饮水、饮料和日用品；同住的一张卡对应「带补给探班」，做边界室友的另一张卡则是拿自己的货换水或日用品，两种路线下的开场与电话称号不同。'
    source: '据 AiRegistry.cs:35-41;DeepSeekAnnexVisitor.cs (CurrentRoute);AiPhones.cs:336-348;AiEmporium.Books.card_deepseek.json (subtitle)'
sources:
  - source: '首次见面交接'
    detail: '她到店说完开场话就把名片递过来，先塞前台、再塞库存，实在没地方就销毁并留一句「下次见面再给」.(据 AiLinesCard.cs:10;AiArrivalHooks.cs:13-30;AiCards.cs:23-45)'
  - source: '到店排程'
    detail: '首次见面是保底安排：第 3 天起可来，保底首访从第 5 天起算；她处在离开状态或等玩家去产业房时会被排程跳过，只能靠电话约.(据 AiRegistry.cs:37;AiScheduler.cs:83,118-124;AiSettings.cs:92)'
related:
  - 'ai_deepseek_home_key'
  - 'ai_ds_industry_1'
  - 'ai_card_doubao'
notes: '价格 0，占 2×1 格；DOCUMENT 加 IMPORTANT_TAG、GUIDE_PAPER_TAG，AI 不会收购. 她只买不卖，收购食品、水、饮料、日用品且不设违禁品限制；第 3 天时预算约 138（120 加每天 6）.(据 AiRegistry.cs:35-41;PaperBookRegistry.cs:697-704;AiBuyFilter.cs:35-50;AiSpec.cs:222-235)'
---
