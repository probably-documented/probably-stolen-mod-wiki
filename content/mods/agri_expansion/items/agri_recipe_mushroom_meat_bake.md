---
item_id: 'agri_recipe_mushroom_meat_bake'
mod: 'agri_expansion'
title: ''
usage:
  - type: 'learn'
    text: '在物品栏激活后翻看纸条,点「学习这道菜」永久记住配方并消耗 1 张;学会后「菌菇肉焗饭」会出现在料理机的「奢华菜品」(4 种配料)分类和灶边食谱簿里'
    source: '据 AgriCookingItems.cs:154-197、AgriCookingMachine.cs:140,156-157、AgriCookbook.cs:28-31,121-127'
  - type: 'sell'
    text: '未学会时可当商品出售,售价 350;已学会后再激活只显示「已经学会」,不会消耗纸条'
    source: '据 CookingRecipe.cs:21-47、AgriCookingItems.cs:147,177-196'
  - type: 'cookbook'
    text: '学会后《灶边食谱簿》会多出一页「菌菇肉焗饭」:列配料与做法,另附一条食客留言,页脚有「返回食谱目录」按钮'
    source: '据 AgriCookbook.cs:128-148'
sources:
  - source: '小偷兜售'
    detail: '烹饪工艺解锁后,小偷被创建时按其对话结束有 30% 概率上架一张尚未学会的非初始食谱,这张在候选里随机抽出;菌菇肉焗饭的食谱不是初始三张,只能这样买到(据 AgriCookingThiefStockPatch.cs:10-13,31-39、AgriCookingAccess.cs:110-120)'
    probability: '30% 上架一张,再在未学会的非初始食谱中随机'
  - source: '售价'
    detail: '食谱固定值按配料数:2 种 100、3 种 200、4 种及以上 350,这张是 4 种配料(据 CookingRecipe.cs:21-47)'
related:
  - 'agri_dish_mushroom_meat_bake'
  - 'agri_cooking_machine'
  - 'agri_cookbook'
  - 'golden_ear'
  - 'agri_recipe_mushroom_meat'
notes: '纸条是 DOCUMENT,占 2×2 格,贴图沿用游戏本体的便利贴;读过后配方进入存档,原纸条用完即消失。这张是上城区宴会后厨的备餐记录,做法照原文印在纸上;学习按钮只在纸条仍归自己所有时可用(据 AgriCookingRules.cs:37、AgriCookingItems.cs:144-148,154-197)。'
---
