---
item_id: 'be_wine_yeast_hentai'
mod: 'brewing_expansion'
usage:
  - type: 'craft'
    text: '空酒瓶里放果实、这支酵母和 750 毫升水开酿, 成酒被固定成念何事(基础价 250): 放哪种果实、放一颗还是两颗都不看, 只要瓶里有它就按它出酒'
    source: '据 FormalRecipeFermentation.cs:32-46;RemainingItems.cs:237-240'
  - type: 'process'
    text: '这一瓶的发酵剩余时间会被写成 4, 普通成品只写 1; 同样一夜过去它还没出酒, 要多走几轮'
    source: '据 FormalRecipeFermentation.cs:56-59;BrewingBarrel.cs:476-484'
  - type: 'limit'
    text: '一次性酵母: 生成时摘掉可重复使用标签, 用一次就消耗; 酿造桶里也要每瓶各备一支, 不能像金色酵母反应器那样反复取用'
    source: '据 RemainingItems.cs:237-240;BrewingBarrel.cs:317-320,472-475'
sources:
  - source: '四十七的酿酒商店'
    detail: '夜晚去酿酒商店, 货架坐标(3,9)摆着一支, 基础价 233, 与三种普通酵母同一排; 买走离店再进店会重新补货（据 FormalShopLayout.cs:51-54;FormalShop.cs:170-189,287-320;RemainingItems.cs:65）'
related:
  - 'be_nian_heshi_wine'
  - 'be_gui_lili_wine'
  - 'be_lychee_fruit'
  - 'be_osmanthus_fruit'
  - 'be_large_brewing_barrel'
  - 'be_brewing_manual'
notes: '价格 233, 占 1×2 格; 描述说它由桂花荔枝磨粉制成, 但代码只按 BE_HENTAI_YEAST 标签接管发酵结果, 不读瓶子里的果实组合; 它酿出的念何事是 1.0 版本的彩蛋酒。(据 RemainingItems.cs:65,238;FormalRecipeFermentation.cs:41;Localization/zh.csv:195)'
---
