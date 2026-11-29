---
item_id: 'be_misc_wine'
mod: 'brewing_expansion'
usage:
  - type: 'craft'
    text: '两种凡间档果实配错就出杂酿, 比如辣椒配水稻、小麦配柠檬; 加酵母和 750 毫升水照样能在空酒瓶里发酵, 只是名字和价钱都掉到最低'
    source: '据 BarrelWine.cs:395-418;Localization/zh.csv:653'
  - type: 'craft'
    text: '走酿造桶也绕不过去: 两份原浆对应的果实不在配方表里, 每瓶出来的仍是杂酿, 空瓶、酵母与 750 毫升水的账照扣'
    source: '据 BrewingBarrel.cs:449,485-490;BarrelWine.cs:410-418'
  - type: 'sell'
    text: '基础价 80, 全 mod 最低, 比最便宜的单酿 115 还低 35; 当酒卖出去仍按基础价值累计证书进度, 只是每瓶记的少'
    source: '据 BarrelWine.cs:68,450-451;CertificateCustomerSale.cs:10-12'
  - type: 'limit'
    text: '只有两味凡间档果实错配才落成杂酿; 混进远来档是异调(115)、情思档是错付(220)、遗光档是余烬(460)'
    source: '据 BarrelWine.cs:69-71,410-418;BrewingFruits.cs:41-56'
sources:
  - source: '空酒瓶发酵'
    detail: '手册把错配按果实档位分成四档: 凡间材料错配 → 杂酿、远来 → 异调、情思 → 错付、遗光 → 余烬 (据 Localization/zh.csv:370-371;BarrelWine.cs:410-418)'
  - source: '酿造桶批量'
    detail: '酿造桶只按两份原浆的果实 id 求酒款, 不核对配方表; 求不出名字就是杂酿, 果实品质分照常加到酒上 (据 BrewingBarrel.cs:449,485-490)'
related:
  - 'be_yidiao_wine'
  - 'be_cuofu_wine'
  - 'be_yujin_wine'
  - 'be_brewing_manual'
  - 'be_large_brewing_barrel'
notes: '价格 80, 成品占 1×4 格; 配方页在手册失败手札一章的第一条, 同页并列异调、错付、余烬三档. (据 BarrelWine.cs:68,442;BrewingManualRecipes.cs:346)'
---
