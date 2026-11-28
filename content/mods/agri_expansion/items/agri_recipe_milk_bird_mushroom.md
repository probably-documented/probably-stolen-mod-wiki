---
item_id: 'agri_recipe_milk_bird_mushroom'
mod: 'agri_expansion'
title: ''
usage:
  - type: 'learn'
    text: '在物品栏激活后翻看纸条,点「学习这道菜」永久记住配方并消耗 1 张;学会后「奶香菌菇鸟肉」会出现在料理机的「精致菜品」(3 种配料)分类和灶边食谱簿里'
    source: '据 AgriCookingItems.cs:154-197、AgriCookingMachine.cs:140,156-169、AgriCookbook.cs:28-31,121-127'
  - type: 'sell'
    text: '未学会时可当商品出售,售价 200;已学会后再激活只显示「已经学会」,不会消耗纸条'
    source: '据 CookingRecipe.cs:21-47、AgriCookingItems.cs:147,177-196'
  - type: 'cookbook'
    text: '学会后《灶边食谱簿》会多出一页「奶香菌菇鸟肉」:列配料与做法,另附一条食客留言,页脚有「返回食谱目录」按钮'
    source: '据 AgriCookbook.cs:128-148'
sources:
  - source: '小偷兜售'
    detail: '烹饪工艺解锁后,普通小偷对话结束时有 30% 概率上架一张尚未学会的非初始食谱,食物小偷则必定上架一张,这张在候选里随机抽出;奶香菌菇鸟肉不是初始三张,只能这样买到(据 AgriCookingRules.cs:43、AgriCookingThiefStockPatch.cs:12,38、AgriCookingFoodThiefStockPatch.cs:11、AgriCookingAccess.cs:110-120)'
    probability: '普通小偷 30%,食物小偷 100%'
  - source: '售价'
    detail: '3 种配料的食谱固定值 200(2 种 100、4 种及以上 350)(据 CookingRecipe.cs:21-47)'
related:
  - 'agri_dish_milk_bird_mushroom'
  - 'agri_cooking_machine'
  - 'agri_cookbook'
  - 'agri_grainbird_meat_m'
  - 'agri_livestock_milk'
notes: '纸条是 DOCUMENT,占 2×2 格,贴图沿用游戏本体的便利贴;读过后配方进入存档,原纸条用完即消失。做法一栏会照原文印出「菇片与鸟肉分别煎香,兑奶小火煨熟」;学习按钮只在纸条仍归自己所有时可用(据 AgriLivestockCooking.cs:20、AgriCookingItems.cs:144-148,154-197)。'
---
