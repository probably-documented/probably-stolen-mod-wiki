---
item_id: 'agri_recipe_red_meat_tuber'
mod: 'agri_expansion'
title: ''
usage:
  - type: 'learn'
    text: '在物品栏激活后翻看纸条,点「学习这道菜」永久记住配方并消耗 1 张;学会后「赤汁肉薯」会出现在料理机的「精致菜品」(3 种配料)分类和灶边食谱簿里'
    source: '据 AgriCookingItems.cs:154-197、AgriCookingMachine.cs:137-169、AgriCookbook.cs:28-31,121-127'
  - type: 'sell'
    text: '未学会时可当商品出售,售价 200;已学会后再激活只显示「已经学会」,不会消耗纸条'
    source: '据 CookingRecipe.cs:21-47、AgriCookingItems.cs:147,177-196'
  - type: 'cookbook'
    text: '学会后《灶边食谱簿》会多出「赤汁肉薯」一页:前半页列配料与做法,后半页附一条食客留言,页脚有「返回食谱目录」按钮'
    source: '据 AgriCookbook.cs:128-148'
sources:
  - source: '小偷兜售'
    detail: '不是解锁赠送的三张起始食谱之一;普通小偷对话结束时有 30% 机会上架一张未学会的配方,食物小偷则必定上架一张,本张靠这两条途径刷出(据 AgriCookingRules.cs:43、AgriCookingThiefStockPatch.cs:12、AgriCookingFoodThiefStockPatch.cs:11、AgriCookingAccess.cs:110-120)'
    probability: '普通小偷 30%,食物小偷 100%'
  - source: '售价'
    detail: '3 种配料的食谱固定值 200(2 种 100、4 种 350)(据 CookingRecipe.cs:21-47)'
related:
  - 'agri_dish_red_meat_tuber'
  - 'agri_cooking_machine'
  - 'agri_cookbook'
  - 'redpulp'
  - 'agri_grainbird_meat_m'
notes: '纸条本身是 DOCUMENT,占 2×2 格;读过后配方进入存档,原纸条用完即消失。营养果是游戏本体食材,本 mod 数据里没有独立词条,故 related 只列数据中存在的物品(据 AgriCookingItems.cs:144-146、CookingRecipe.cs:19)。'
---
