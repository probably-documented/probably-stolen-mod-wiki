---
item_id: 'agri_dish_tuber_patty'
mod: 'agri_expansion'
title: ''
usage:
  - type: 'cook'
    text: '在料理机(agri_cooking_machine)里投入营养果、肉类各 1 份,选中已学会的「营养果肉饼」制作,即时出餐、不耗电;投料规格按小/标准/大/巨大分别计 0.5/1/2/3 的品质系数,成品品质取各料的均值'
    source: '据 AgriCookingRules.cs:20、AgriCookingProduction.cs:129-199、AgriCookingMachine.cs:348-357'
  - type: 'eat'
    text: '可直接食用,热量按投入食材累计;成品会继承原料中最新鲜一份的新鲜度,原料带动物朊病毒标签时成品也会带上'
    source: '据 AgriCookingItems.cs:44、AgriCookingItems.cs:112-124'
  - type: 'sell'
    text: '放进外卖终端,开门营业后逐步售出;也可把整张阵营订单一次交付,订单按总价值 1.5 倍结算并给 1—3 点下单阵营声望,未卖出的成品仍会变质'
    source: '据 AgriDelivery.cs:107、AgriDelivery.cs:223-225'
  - type: 'limit'
    text: '成品带 AGRI_COOKED_DISH 标签,不能再当料理原料下锅;每件占 3×2 格且不堆叠'
    source: '据 AgriCookingItems.cs:43,77、AgriCookingProduction.cs:12'
sources:
  - source: '料理机烹制'
    detail: '需先学会「营养果肉饼」食谱;营养果与肉类各 1 份,成品无固定售价,由食材标准价值×1.2 加 30 再乘品质实时算出(据 AgriCookingRules.cs:77-85、AgriCookingProduction.cs:190)'
  - source: '食谱来源'
    detail: '「营养果肉饼」是解锁「料理工艺」时赠送的三张家常食谱之一,随料理机、食谱簿一起发放(据 AgriCookingAccess.cs:45-68、AgriCookingRules.cs:43)'
related:
  - 'agri_recipe_tuber_patty'
  - 'agri_cooking_machine'
  - 'agri_dish_red_meat_tuber'
  - 'agri_dish_gourd_cake'
notes: '数据里 price 为空,售价是动态的;占 3×2 格,不能堆叠。营养果与肉类用的是原版食材,本 mod 数据里没有对应物品 ID。双份概率按投料规格累计:小 −25、标准 0、大 +25、巨大 +50 个百分点,合计限制在 0—100%,两份标准料时为 0%;穿厨师制服另有约 15% 乘制服加成的概率多做一份(据 AgriCookingRules.cs:72-75、AgriCookingProduction.cs:172-180)。'
---
