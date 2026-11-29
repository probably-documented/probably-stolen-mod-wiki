---
item_id: 'aq_empty_shell'
mod: 'native_aquaculture_expansion'
usage:
  - type: 'sell'
    text: '开壳最常见的结局, 基础价只有 2; 攒一整堆卖掉也换不了几个钱'
    source: '据 ExtensionItemDirectory.cs:23、PearlLottery.cs:7-31'
  - type: 'limit'
    text: '带的是打捞物标签而不是生态材料标签, 放进养殖缸不加任何活力; 壳本身也不能再开一次'
    source: '据 ExtensionItemDirectory.cs:44-57、TankEcology.cs:218-225、ShellOpening.cs:19-26'
sources:
  - source: '完整海贝开壳'
    detail: '用带刃具标签的刀具对自己的完整海贝使用, 掷 0-9999 落在 0-6999 时产物是空海贝壳; 每次开壳消耗 1 只海贝. (据 PearlLottery.cs:7-31、ShellOpening.cs:28-42)'
    probability: '70%'
related:
  - 'aq_sea_clam'
  - 'aq_pearl'
  - 'aq_large_pearl'
notes: '基础价 2, 占地 2×1; 旧存档里没带新版掷点标记的海贝沿用旧概率, 那时空壳率是 85%. (据 ExtensionItemDirectory.cs:23、ItemFootprints.cs:38、PearlLottery.cs:12-15)'
---
