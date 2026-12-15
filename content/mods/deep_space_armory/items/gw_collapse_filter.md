---
item_id: 'gw_collapse_filter'
mod: 'deep_space_armory'
usage:
  - type: 'drag-target'
    text: '拖到液体容器上净化：目标必须已拥有、带 LIQUID_CONTAINER_TAG、非空且水纯度低于 9800；消耗耐久 = ceil(容器总液量毫升/100) 点（每 100 mL 1 点），耐久不够就只提示不生效；成功后净化成基础水并提升到优质水（水纯度至少 9900，最多 6 轮移除除水与 collapse_fluid 外可被净水器去除的污染物）。水纯度已到 9800 以上会提示已经很干净、不扣耐久。'
    source: '据 CollapseFilter.cs:57-152'
  - type: 'craft'
    text: '在便携数控机床插任意带系列芯片：工作量 50，材料金属锭 1 + 坍塌结晶 1；实际产出不是配置的 1 台，而是 CountFor(size,purity)=1+(size+purity)/50（至少 1、最多 5），默认 50/50 的晶体出 3 台；完工每台固定耐久 600/600/600、价格 400。'
    source: '据 MachineRecipes.cs:23-55、MachineRecipes.cs:116-128、MachineController.cs:666-683、MachineController.cs:1097-1100、CollapseFilter.cs:168-189'
  - type: 'process'
    text: '每个周期结算结束回复 60 点耐久（上限 600），初始 600；所以净化完放一晚就能回 60 点，相当于补 6 L 水的净化额度。'
    source: '据 CollapseFilter.cs:39-45、CollapseFilter.cs:74-100'
sources:
  - source: '便携数控机床（gw_machine_cnc）'
    detail: '任意带系列的芯片都能做这条配方：金属锭 1 与坍塌结晶 1 磨成一到五台（取决于晶体大小与纯度之和），工作量 50；产出时 ApplyFixedStats 把耐久写回 600 并定价 400（据 MachineRecipes.cs:39-55、MachineRecipes.cs:116-128、MachineController.cs:666-683、MachineController.cs:1097-1100、CollapseFilter.cs:168-189）。'
related:
  - 'gw_collapse_crystal'
  - 'gw_collapse_seed_crystal'
  - 'gw_collapse_pure'
  - 'gw_machine_cnc'
  - 'gw_anti_rad_agent'
notes: '价格 400、占 1×2；物品类型 HOUSEHOLD_GOOD，耐久上限与初始值都是 600、每周期回复 60，没有违禁等级；说明里的每 100 mL 耗 1 点耐久与源码 ceil(总液量/100000 微升) 一致（据 CollapseFilter.cs:25-55、CollapseFilter.cs:74-100）。'
---
