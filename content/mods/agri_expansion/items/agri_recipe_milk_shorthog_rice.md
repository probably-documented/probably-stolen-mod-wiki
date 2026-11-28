---
item_id: 'agri_recipe_milk_shorthog_rice'
mod: 'agri_expansion'
title: ''
usage:
  - type: 'learn'
    text: '在物品栏激活后翻看纸条,点「学习这道菜」永久记住配方并消耗 1 张;学会后「奶汁豚肉烩饭」会出现在料理机的「奢华菜品」(4 种配料)分类和灶边食谱簿里'
    source: '据 AgriCookingItems.cs:154-197、AgriCookingMachine.cs:140,156-169、AgriCookbook.cs:28-31,121-127'
  - type: 'sell'
    text: '未学会时可当商品出售,售价 350;已学会后再激活只显示「已经学会」,不会消耗纸条'
    source: '据 CookingRecipe.cs:21-47、AgriCookingItems.cs:147,177-196'
  - type: 'cookbook'
    text: '学会后《灶边食谱簿》会多出一页「奶汁豚肉烩饭」:列配料与做法,另附一条食客留言,页脚有「返回食谱目录」按钮'
    source: '据 AgriCookbook.cs:128-148'
sources:
  - source: '小偷兜售'
    detail: '烹饪工艺解锁后,普通小偷对话结束时有 30% 概率上架一张尚未学会的非初始食谱,食物小偷则必定上架一张,这张在候选里随机抽出;奶汁豚肉烩饭不是初始三张,只能这样买到(据 AgriCookingRules.cs:43、AgriCookingThiefStockPatch.cs:12,38、AgriCookingFoodThiefStockPatch.cs:11、AgriCookingAccess.cs:110-120)'
    probability: '普通小偷 30%,食物小偷 100%'
  - source: '售价'
    detail: '4 种配料的食谱固定值 350(2 种 100、3 种 200)(据 CookingRecipe.cs:21-47)'
related:
  - 'agri_dish_milk_shorthog_rice'
  - 'agri_cooking_machine'
  - 'agri_cookbook'
  - 'agri_livestock_milk'
  - 'golden_ear'
notes: '纸条是 DOCUMENT,占 2×2 格,贴图沿用游戏本体的便利贴;读过后配方进入存档,原纸条用完即消失。这张抄自上城区餐厅的午市菜单,做法一栏照原文印出;学习按钮只在纸条仍归自己所有时可用(据 AgriLivestockCooking.cs:25、AgriCookingItems.cs:144-148,154-197)。'
---
