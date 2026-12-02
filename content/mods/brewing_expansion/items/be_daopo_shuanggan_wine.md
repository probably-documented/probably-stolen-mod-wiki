---
item_id: 'be_daopo_shuanggan_wine'
mod: 'brewing_expansion'
usage:
  - type: 'craft'
    text: '水稻配黄葡萄, 两颗果实一起塞进空酒瓶, 再加酵母和 750 毫升水开酿, 发酵结束就定成稻珀双甘; 两颗果实的先后不影响结果, 也可把两种果实各压一份原浆在酿造桶里批量酿'
    source: '据 zh.csv `be_manual_flow_3`;FormalRecipeFermentation.cs:16-30;BarrelWine.cs:275-278;BrewingBarrel.cs:444-449'
  - type: 'sell'
    text: '成酒卖给上门的顾客按基础价 115 累计酿酒证书进度; 放进流年酒柜陈化, 每陈化 1 天价值 +3'
    source: '据 NiniCertificates.cs:15-34;LiunianWineAge.cs:15,33'
  - type: 'limit'
    text: '品质分按原版算: 两颗 2 分果实合 4 分, 用了两颗果实再 +1, 酵母与优质水各 +1; 满 6 分是琼浆玉液(+75%), 满 7 分是云液玉髓(+100%)'
    source: '据 zh.csv `be_manual_quality_rules`;BrewingWineQuality.cs:10,110-121'
sources:
  - source: '空瓶发酵'
    detail: '原版空酒瓶里放水稻、黄葡萄各一颗, 再加一份酵母与 750 毫升水; 发酵结束后配方表按这两颗果实把瓶子定成稻珀双甘（据 zh.csv `be_manual_flow_3`;FormalRecipeFermentation.cs:16-30;BarrelWine.cs:275-278）'
  - source: '酿造桶批量'
    detail: '水稻与黄葡萄各压一份原浆进桶的原料区, 空瓶区与酵母区补齐, 每瓶扣 750 毫升水; 两份原浆各有 4 次用量, 一批最多 4 瓶（据 BrewingBarrel.cs:310-320,444-449;FruitPulp.cs:9）'
related:
  - 'be_rice_fruit'
  - 'be_yellow_grape_fruit'
  - 'be_rice_seed'
  - 'be_yellow_grape_seed'
  - 'be_bipo_liuguang_wine'
  - 'be_gusui_wine'
  - 'be_large_brewing_barrel'
notes: '价格 115, 成品占 1×4 格; 凡间档双果酒, 与碧珀流光(黄葡萄配黄瓜)、故穗(水稻配小麦)同为 115 的组合酒。(据 BarrelWine.cs:40,43,45,442)'
---
