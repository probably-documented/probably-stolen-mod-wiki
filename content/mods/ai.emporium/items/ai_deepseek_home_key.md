---
item_id: 'ai_deepseek_home_key'
mod: 'ai.emporium'
usage:
  - type: 'use'
    text: '夜间地点点「返回」时，条件满足会先弹「今晚回哪儿」：可以照原路回去，也可以顺路回家。前提是钥匙已到手、家里的路线已解锁（在这边到访满两次）、店已正常打烊且柜台前没有客人；地上还有东西没捡会先拦一次。'
    source: '据 DeepSeekHome.cs:546-565,614-622,885-930;DeepSeekChapter.cs:1335-1348'
  - type: 'use'
    text: '到家后能上饭桌吃饭、也能留宿；留宿按家等级稳伤、每夜回 2 点（可在设置里调到 0 到 5），等级 2 起次日首位交易客人好感 +15%（等级 3 为前两位），和吃便当的热饭劲同为 perfumeInfluence 1，谁先生效谁占用，不叠加。'
    source: '据 DeepSeekHome.cs:676-706;DeepSeekChapter.cs:783-795,1846-1862'
  - type: 'story'
    text: '钥匙不单发：她连同便条「配给站往里，第三个路口右转。门口有小鲸鱼。饭在锅里。主人的拖鞋在门口左边。」一起给；直接见面路线在第一次见面时就交钥匙，正常路线要等第一章两份赠礼谈完。'
    source: '据 DeepSeekChapter.cs:703-718,1677-1700;Localization/zh.csv:898'
  - type: 'use'
    text: '钥匙形状固定为 2×1，载入存档时如果被挤成别的尺寸，会自动在背包里转正归位，不用重新要一把。'
    source: '据 DeepSeekPresentation.cs:42-84'
sources:
  - source: '初次见面或赠礼后交接'
    detail: '她先把钥匙塞进前台，塞不下再放店铺库存，两处都满就留给玩家下次；钥匙只交一次，交过之后 key_delivered 置 1，之后不会再重复生成.(据 DeepSeekChapter.cs:703-718,1677-1700;AiCards.cs:23-45)'
  - source: '第一次见面保底到店'
    detail: '走首次见面路线时，她会专门排在队伍最前面到店，把钥匙和便条一起递出；这一次到店的日子会记下来，当天不会再重复插队.(据 DeepSeekFirstKeyVisit.cs:26-42,63-104,148-171)'
related:
  - 'ai_card_deepseek'
  - 'ai_deepseek_bento'
  - 'ai_deepseek_home_meal'
notes: '价格 0，占 2×1 格；DOCUMENT 加 IMPORTANT_TAG，value 0，AI 收购时按 DOCUMENT 保护跳过. 它是权限不是消耗品，回家一次不会用掉；家里路线解锁前，钥匙只保证认得门，不保证能从夜间接过去.(据 DeepSeekItems.cs:18-40;DeepSeekHome.cs:252-262;AiBuyFilter.cs:36-51)'
---
