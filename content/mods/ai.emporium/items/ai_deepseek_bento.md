---
item_id: 'ai_deepseek_bento'
mod: 'ai.emporium'
usage:
  - type: 'eat'
    text: '只有归属玩家的便当才吃得下；一个营业日限一份，吃完扣 1 件、最后一件直接销毁，吃过之后操作按钮会变成「今天已吃过便当」。'
    source: '据 DeepSeekMeals.cs:99-106,146-153,198-207,272-282'
  - type: 'use'
    text: '吃下后当天的热饭劲：下一位交易客人好感 +15%（perfumeInfluence 设为 1），只对交易、收购、出售类客人结算，每个营业日生效一次，已有更强的效果不会被它覆盖。'
    source: '据 DeepSeekMeals.cs:168-181,228-249;Localization/zh.csv:1032'
  - type: 'eat'
    text: '便当只顶饱、不压瘾：同样一口饭，只有家常菜才额外缓解烟、酒、药物各 1 点，便当没有这段结算。'
    source: '据 DeepSeekMeals.cs:154,182-197'
  - type: 'craft'
    text: '在她家餐桌选「打包」，当天那份饭会装进餐盒扣紧放进店铺仓库；仓库塞不下就倒回锅里温着，改天再装。打包和当场吃掉的都是同一份，不会两头都占。'
    source: '据 DeepSeekConstruction.cs:10304-10340,10347-10375'
sources:
  - source: '离家与过夜赠食'
    detail: '离开她家（不留宿）或在家过夜时，她当天会塞一份便当进店铺库存，每天只给一次，隶属日期记在 bento_day；饭盒外面附一张写着「便当」的便条.(据 DeepSeekChapter.cs:1816-1830,1846-1858)'
  - source: '家宴打包'
    detail: '在她家饭桌前把当天的饭打包，按家里等级决定装的是便当还是家常菜：等级低于 3 出便当，3 级以上换成家常菜.(据 DeepSeekConstruction.cs:10254-10262,10342-10368)'
related:
  - 'ai_deepseek_home_meal'
  - 'ai_deepseek_home_key'
  - 'ai_card_deepseek'
notes: '价格 12，占 2×2 格；FOOD 加 PROCESSED_FOOD；营养 amenities_nutrition 记 4（第二参数 2），InitFoodItem 传 400；它不带 DOCUMENT 或 AI_DS_FIXED 保护，AI 会按 FOOD 收购，但 DeepSeek 自己只买不卖.(据 DeepSeekItems.cs:42-64;DeepSeekMeals.cs:77-84;AiRegistry.cs:35-41;AiBuyFilter.cs:36-51)'
---
