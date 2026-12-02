---
item_id: 'ai_deepseek_home_meal'
mod: 'ai.emporium'
usage:
  - type: 'eat'
    text: '一份家常饭菜，同样只有归属玩家才吃得下；一个营业日限一份，吃完扣 1 件。配额和便当共用，白天吃过便当，这一份当天就吃不进去。'
    source: '据 DeepSeekMeals.cs:99-106,146-153,198-207'
  - type: 'eat'
    text: '它比便当多一段结算：烟、酒、药物三种成瘾各减 1，只在已上瘾时生效；没上瘾时吃它只算一顿饭。'
    source: '据 DeepSeekMeals.cs:154,182-197'
  - type: 'use'
    text: '热饭劲一样是下一位交易客人好感 +15%，每个营业日一次；若在餐桌吃，效果记到第二天的首位客人，提示会写成「明日首位交易客人好感 +15%」。'
    source: '据 DeepSeekConstruction.cs:10377-10405;DeepSeekMeals.cs:146-181,228-249'
  - type: 'craft'
    text: '家里等级到 3 才会做这道；同样可以在饭桌前打包进店铺仓库，仓库满就倒回锅里──打包出的东西按等级换成家常菜，不再是便当。'
    source: '据 DeepSeekConstruction.cs:10254-10262,10342-10375'
sources:
  - source: '家宴打包'
    detail: '饭桌前选「打包」，等级 3 以上的家宴装出来的就是这道；等级不到 3 则仍给便当，两者共用同一份当日供应.(据 DeepSeekConstruction.cs:10256-10262,10347-10375)'
  - source: '买下店铺的契约饭'
    detail: '买下店铺、走完契约场景时，她额外送来一份家常菜，只发一次（deed_meal_owed）；若当时人在她家，直接塞店铺库存.(据 DeepSeekChapter.cs:1991-2020)'
related:
  - 'ai_deepseek_bento'
  - 'ai_deepseek_home_key'
  - 'ai_ds_industry_1'
notes: '价格 25，占 2×2 格；FOOD 加 PROCESSED_FOOD；营养 amenities_nutrition 记 8（第二参数 2），InitFoodItem 传 650；与便当同一份每日配额，按家里等级二选一产出；AI 会按 FOOD 收购.(据 DeepSeekItems.cs:42-64;DeepSeekMeals.cs:77-84;AiBuyFilter.cs:36-51)'
---
