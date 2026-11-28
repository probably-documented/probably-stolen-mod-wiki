---
item_id: 'agri_recipe_drink_crisp'
mod: 'agri_expansion'
title: ''
usage:
  - type: 'learn'
    text: '在物品栏激活后可翻看配料与做法;若尚未学会,点「学习这款饮品」会永久记住配方并消耗 1 张。但解锁料理工艺时本配方已自带,正常流程里通常一开始就是「已经学会」'
    source: '据 AgriCookingItems.cs:154-197、AgriCookingRules.cs:50-65、AgriCookingAccess.cs:55'
  - type: 'recipe'
    text: '配料表只列脆节瓜 ×1,饮品另注明普通／优质／纯水每份 500 mL;做法是脆节瓜切碎榨汁、滤去粗渣后加水拌匀'
    source: '据 AgriCookingItems.cs:170-176、AgriDrinkRules.cs:14'
  - type: 'sell'
    text: '未学会时可当商品出售,售价 100;已学会后再激活只显示「已经学会」,不会消耗纸条'
    source: '据 CookingRecipe.cs:21-47、AgriCookingItems.cs:147,177-196'
  - type: 'cookbook'
    text: '学会后《灶边食谱簿》会多出「脆瓜清饮」一页:列配料、做法和一条骑车送货人的食客留言,页脚有「返回食谱目录」按钮'
    source: '据 AgriCookbook.cs:128-148、AgriCookbookText.cs:47'
sources:
  - source: '解锁料理工艺自带'
    detail: '这张便签不对应三张起始食谱之一;脆瓜清饮在解锁「料理工艺」时直接视为已学会,小偷只会兜售未学会的非起始配方,因此这张便签在正常流程里不会被上架(据 AgriCookingRules.cs:43,50-65、AgriCookingAccess.cs:55,110-120)'
  - source: '售价'
    detail: '1 种配料的饮品食谱固定值 100(2 种 200、3 种及以上 350)(据 CookingRecipe.cs:21-47)'
related:
  - 'agri_dish_drink_crisp'
  - 'agri_cooking_machine'
  - 'agri_cookbook'
  - 'crisp_gourd'
notes: '纸条本身是 DOCUMENT,占 2×2 格;读过后配方进入存档,原纸条用完即消失。贴图沿用游戏本体的便利贴(据 AgriCookingItems.cs:144-146、CookingRecipe.cs:19)。正常游玩中更像资料性物品,实际做脆瓜清饮不需要它。'
---
