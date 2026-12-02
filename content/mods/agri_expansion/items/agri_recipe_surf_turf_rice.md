---
item_id: 'agri_recipe_surf_turf_rice'
mod: 'agri_expansion'
title: ''
usage:
  - type: 'learn'
    text: '在物品栏激活后翻看纸条,点「学习这道菜」永久记住配方并消耗 1 张;学会后「双鲜烩饭」出现在料理机的「奢华菜品」(4 种配料)分类和灶边食谱簿(agri_cookbook)里'
    source: '据 AgriCookingItems.cs:154-197、AgriCookingMachine.cs:137-169、AgriCookbook.cs:28-31,121-127'
  - type: 'sell'
    text: '未学会时可当商品出售,售价 350;已学会后再激活只显示「已经学会」,不会消耗纸条'
    source: '据 CookingRecipe.cs:21-47、AgriCookingItems.cs:147,177-196'
sources:
  - source: '小偷兜售'
    detail: '烹饪工艺(agri_expansion.COOKING)解锁后,小偷被创建时按其对话结束有 30% 概率上架一张尚未学会的非初始食谱,这张在候选里随机抽出;本批食谱都不在初始三张里,只能这样买到(据 AgriCookingThiefStockPatch.cs:10-13,31-39、AgriCookingAccess.cs:43-57,110-120)'
    probability: '30% 上架一张,再在未学会的非初始食谱中随机'
  - source: '售价'
    detail: '食谱固定值按配料数:2 种 100、3 种 200、4 种及以上 350,这张是 4 种配料'
related:
  - 'agri_dish_surf_turf_rice'
  - 'agri_cooking_machine'
  - 'agri_cookbook'
  - 'agri_grainbird_meat_m'
notes: '纸条是 DOCUMENT,占 2×2 格;读过后配方进入存档,原纸条用完即消失。纸条上会画出成品图并列出四种配料,做法写的是上城区包厢菜单那一版。'
---
