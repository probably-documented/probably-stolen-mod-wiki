---
item_id: 'pcrepair.contact_card_27571'
mod: 'pcexpansion'
usage:
  - type: 'use'
    text: '拨 27571 找神秘人：只要当前有犯罪计数或调查证据，接通并听完两段对话后，所有犯罪计数清零、证据等级归零，同时把下一次可用日推到 10 天后。'
    source: '据 MysteriousContactRuntime.cs:270-290、MysteriousContactRules.cs:17-40'
  - type: 'limit'
    text: '没有犯罪记录和证据时拨号不会消耗冷却；第一段对话没走完就挂断、或通话中途被打断，也不写入冷却。已经派出的执法人员和既成处罚不受这次清除影响。'
    source: '据 MysteriousContactRuntime.cs:180-195、MysteriousContactRuntime.cs:230-290、zh.csv:528'
  - type: 'sell'
    text: '名片只值 50 C，可以当普通文件卖掉；电话联系资格来自江白剧情，不靠把这张纸留在包里维持。'
    source: '据 NpcItemDefinitions.cs:94-97、MysteriousContactRuntime.cs:176-206'
sources:
  - source: '江白住店剧情的告别奖励'
    detail: '第 20 天起、江白第一次住店剧情已结束且治安部声望到过 50 后，他会来请求借住；答应后住 7 天，告别对话结束时把 27571 名片当报酬交到柜台（据 NpcStoriesRuntime.cs:433-440、JiangbaiStoryRules.cs:54-64、JiangbaiStoryRules.cs:96-112、JiangbaiStoryRuntime.cs:751-770、JiangbaiStoryRuntime.cs:839-880）。'
    probability: '剧情来源，拒绝借住则错过'
related:
  - 'pcrepair.contact_card_0504'
  - 'pcrepair.collection.jiang_bai_hat'
  - 'pcrepair.security_seizure_small'
  - 'pcrepair.security_seizure_large'
notes: '价值 50 C、占 1×2；DOCUMENT 类，不是消耗品，拨号不会扣掉名片。号码 27571，成功处理后冷却 10 天；冷却是按存档日推进的（据 NpcItemDefinitions.cs:94-97、MysteriousContactRules.cs:33-40、MysteriousContactRuntime.cs:189-195）。'
---
