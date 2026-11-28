---
item_id: 'agri_wine_builtin_tank'
mod: 'agri_expansion'
title: ''
usage:
  - type: 'water'
    text: '它是酿酒终端的内置水箱，容量随终端档位每档 3 L（3—18 L）；把盛水的容器拖到水箱上就把水转进去，只有终端不在发酵且水箱还有空位时才收，且只收含水的水容器'
    source: '据 AgriWineWaterTank.cs:14-17,67-79;AgriWineTerminal.cs:729-733'
  - type: 'auto'
    text: '打开终端时如果水箱槽是空的会自动补一个；它不能被拿走、不能当拖放目标被选中，也不能当普通水桶使用'
    source: '据 AgriWineWaterTank.cs:36-41;AgriWineTerminal.cs:378-400'
  - type: 'scan'
    text: '拿水质扫描仪（aquascan）拖到水箱上可以读水质；水质分沟渠水、铁锈水、幽灵水、普通水、优质水、纯水六档，直接参与这批酒的初始品质计算'
    source: '据 AgriWineWaterTank.cs:58-65,81-92;AgriWineCatalog.cs:222-227'
  - type: 'state'
    text: '它会显示当前酒液名称、本批升数、是否发酵中、品质与陈化天数，有留用水时另列一行；价格固定为 0'
    source: '据 AgriWineWaterTank.cs:94-134'
sources:
  - source: '酿酒终端自带'
    detail: '不是独立出售的物品：终端的水箱槽空着时自动生成，标识改成 agri_wine_builtin_tank，初始容量 3 L、售价 0，并禁用原版水箱标签（据 AgriWineWaterTank.cs:24-56;AgriWineTerminal.cs:378-400）'
  - source: '容量随终端扩容'
    detail: '终端每升一档就把水箱容量写成档位×3 L，并清掉水箱上的基础价格标签（据 AgriWineWaterTank.cs:94-110;AgriWineTerminal.cs:729-733）'
related:
  - 'agri_brewing_terminal'
  - 'agri_wine_barrel'
  - 'agri_wine_bottle_fine'
  - 'agri_wine_starter_0'
notes: '数据里只有名称「内置水箱」与价格 0，没有描述和占格；水质档次名与顺序见 AgriWineWaterTank.cs:87-91，容量以升显示到小数点后三位（据 AgriWineWaterTank.cs:54,33,120）。'
---
