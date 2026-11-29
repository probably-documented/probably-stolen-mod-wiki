---
item_id: 'vce_gas_canister'
mod: 'vanilla_chem_ext'
usage:
  - type: 'drag-target'
    text: '拖到另一个气罐上可以把气体并过去,按目标罐剩余空间的比例分配,罐内温度按气量加权平均;装满时提示已满,多余气体留在原罐。'
    source: '据 GasCanister.cs:443-517'
  - type: 'drag-target'
    text: '装着氯化氢或一氧化氮时拖到有水的液体容器上,会溶成盐酸或硝酸,最多让酸占液体总量的 40%;装着甲醇蒸气时拖到任意液体容器上会冷凝成甲醇,不受水量限制。'
    source: '据 GasCanister.cs:56,519-597;zh.csv:228,238-240'
  - type: 'use'
    text: '装氢气放在加热板上:到 120°C 以上时氢气和氯气按 1:1 烧成两倍体积的氯化氢,每 tick 最多吃掉两者较小量的 10%(至少 1 毫升);到 150°C 以上时氢气还能和空气里的二氧化碳按 1:1 生成甲醇蒸气。右键可以把罐里的气体全部放掉。'
    source: '据 GasCanister.cs:46-54,375-416,418-441;zh.csv:228'
sources:
  - source: '卡特尔小贩'
    detail: '小贩每次摆货有 50% 上一只空空气罐,售价 25,可以反复买;买电解机时也会附带两只空罐。(据 CartelVendor.cs:143-149,200-211;Electrolyzer.cs:499-521)'
    probability: '每次摆货 50%'
related:
  - 'vce_electrolyzer'
  - 'vce_condenser'
  - 'vce_chlorine_tablets'
  - 'vce.electrolysis_notes'
notes: '价格 25,占 1×2;CHEMICAL_SUPPLIES/TOOL;容量 5000 毫升,不是液体容器;可装氢气、氯气、氯化氢、一氧化氮、甲醇蒸气,混装时改名为混合气罐;罐温从 24°C 起向 26°C 回落。(据 GasCanister.cs:22-58,109-147,268-283,285-337)'
---
