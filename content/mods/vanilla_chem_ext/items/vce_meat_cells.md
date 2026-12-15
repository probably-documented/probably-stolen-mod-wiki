---
item_id: 'vce_meat_cells'
mod: 'vanilla_chem_ext'
usage:
  - type: 'craft'
    text: '在化学制剂成型机选「冻存管（细胞悬液）」配方: 容器里要有至少 25 毫升的干燥原料, 消耗 25 毫升产出一支装有 5000 微升细胞悬液的冻存管; 蛋白质占蛋白质与油脂合计的 75%-85%, 两者合计占总液体 95% 以上才允许输出。'
    source: '据 ArtificialMeat.cs:105-114,295-330;MeatCellsRatioPatch.cs:12-24;zh.csv:628,637-638'
  - type: 'use'
    text: '是容量 25 毫升的液体容器, 只能装细胞悬液; 把只含细胞悬液的容器拖到冻存管上可倒入, 两支冻存管可互相合并; 倒空后每秒检查并自动销毁空管(按住鼠标时不触发)。'
    source: '据 ArtificialMeat.cs:187,192-197,205-219,240-284;MeatVialCanTargetPatch.cs:11-17;MeatVialMayTargetPatch.cs:11-17'
  - type: 'process'
    text: '放进发酵罐菌种格可培养人造肉: 每 5000 微升悬液抵 1 块肉, 满管 25 毫升一轮可长 5 块; 两晚一轮, 每晚每块扣 750 千卡, 收获时从管里扣掉每块 5000 微升悬液, 空管自动销毁。'
    source: '据 Fermenter.cs:140,358-366,385-388,467-534;ArtificialMeat.cs:29,41-43,221-238'
  - type: 'limit'
    text: '配比不满足 95%/75%-85% 条件时成型机拒绝输出, 状态栏提示「蛋白质和油脂的比例不对」; 成型机不会给冻存管引入杂质; 空冻存管不能向饮水器等龙头接液体。'
    source: '据 ArtificialMeat.cs:273-284,295-315,358-368;MeatCellsRatioPatch.cs:12-24;MeatCellsNoImpurityPatch.cs:11-14;MeatCellsStatusLabelPatch.cs:11-14;zh.csv:631'
sources:
  - source: '化学制剂成型机'
    detail: '选「冻存管（细胞悬液）」配方, 25 毫升干燥的蛋白质/油脂原料压成一支装有 5000 微升细胞悬液的冻存管; 配比不合格不能输出。(据 ArtificialMeat.cs:105-114,295-330;MeatCellsFillPatch.cs:12-19;MeatCellsRatioPatch.cs:12-24)'
  - source: '发酵罐'
    detail: '装满细胞悬液的冻存管在发酵罐里用完后会剩下空管留在菌种格; 空管本身一次性, 倒空或自动检查时销毁。(据 Fermenter.cs:499-534;ArtificialMeat.cs:205-219;zh.csv:640)'
related:
  - 'vce_artificial_meat'
  - 'vce_fermenter'
  - 'vce.artificial_meat_notes'
  - 'vce_hplc'
  - 'vce_sep_funnel'
notes: '价格 20, 占 1×2; CHEMICAL_SUPPLIES/TOOL; 容量 25 毫升, 只能装细胞悬液; 贴图按液量分 empty/low/half/full 四档(阈值 30% 与 70%); 提示栏显示可培养几块人造肉。(据 ArtificialMeat.cs:177-203,262-271,384-398)'
---
