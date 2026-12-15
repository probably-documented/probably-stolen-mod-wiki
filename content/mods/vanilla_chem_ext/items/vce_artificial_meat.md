---
item_id: 'vce_artificial_meat'
mod: 'vanilla_chem_ext'
usage:
  - type: 'eat'
    text: '可食用的培养肉: 创建时按 1200 千卡初始化食物, 带 FOOD 与 LUXURY_ITEM 品类, 另有 BIO_PRINTABLE_TAG 和生物打印所需工作量 40。'
    source: '据 ArtificialMeat.cs:11-15,149-168;zh.csv:623-625'
  - type: 'process'
    text: '在发酵罐里培养: 把装有细胞悬液的冻存管放进菌种格, 两晚一轮, 每 5 毫升悬液长出 1 块人造肉, 每晚每块消耗 750 千卡(整轮 1500 千卡); 收获时每块从冻存管扣 5000 微升悬液, 用空后空管自动销毁, 悬液不足 5 毫升时发酵罐空转。'
    source: '据 Fermenter.cs:29-43,140,358-366,467-534;ArtificialMeat.cs:221-238;zh.csv:633,639-640'
  - type: 'sell'
    text: '基础价 159, 按 FOOD 与 LUXURY_ITEM 品类计价; 培养笔记注明它的价值和标签与原版大肉相同, 可以当大肉出售。'
    source: '据 ArtificialMeat.cs:158,164-166;zh.csv:640'
sources:
  - source: '发酵罐培养'
    detail: '把装着细胞悬液的冻存管放进发酵罐菌种格, 两晚一轮, 每 5 毫升悬液长出 1 块人造肉; 每块消耗 1500 千卡饲料热量并扣 5000 微升悬液, 悬液用完后冻存管自动销毁。(据 Fermenter.cs:140,358-366,467-534;ArtificialMeat.cs:226-238)'
related:
  - 'vce_meat_cells'
  - 'vce_fermenter'
  - 'vce.artificial_meat_notes'
  - 'vce_hplc'
  - 'vce_sep_funnel'
notes: '价格 159, 占 3×2; FOOD/LUXURY_ITEM; 食物初始化 1200 千卡, 带 BIO_PRINTABLE_TAG 与生物打印所需工作量 40; 代码常量 MEAT_VALUE 为 159、MEAT_KCAL 为 1200。(据 ArtificialMeat.cs:11-15,158-167)'
---
