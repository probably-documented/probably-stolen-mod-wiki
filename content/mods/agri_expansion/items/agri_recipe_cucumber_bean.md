---
item_id: 'agri_recipe_cucumber_bean'
mod: 'agri_expansion'
title: ''
usage:
  - type: 'learn'
    text: '在物品栏激活后翻看纸条,点「学习这道菜」永久记住配方并消耗 1 张;学会后「脆瓜拌豆」会出现在料理机的「普通菜品」(2 种配料)分类和灶边食谱簿里'
    source: '据 AgriCookingItems.cs:154-197、AgriCookingMachine.cs:137-169、AgriCookbook.cs:28-31,121-127'
  - type: 'sell'
    text: '未学会时可当商品出售,售价 100;已学会后再激活只显示「已经学会」,不会消耗纸条'
    source: '据 CookingRecipe.cs:21-47、AgriCookingItems.cs:147,177-196'
sources:
  - source: '小偷兜售'
    detail: '烹饪工艺解锁后,小偷被创建时按其对话结束有 30% 概率上架一张尚未学会的非初始食谱(据 AgriCookingThiefStockPatch.cs:12,31-39、AgriCookingAccess.cs:110-120)'
    probability: '30%'
  - source: '售价'
    detail: '2 种配料的食谱固定值 100(3 种 200、4 种 350)(据 CookingRecipe.cs:21-47)'
related:
  - 'agri_dish_cucumber_bean'
  - 'agri_cooking_machine'
  - 'agri_cookbook'
  - 'agri_recipe_red_bean'
notes: '纸条本身是 DOCUMENT,占 2×2 格;读过后配方进入存档,原纸条用完即消失。'
---
