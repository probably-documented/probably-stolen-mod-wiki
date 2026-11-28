---
item_id: 'agri_animal_filter_tank'
mod: agri_expansion
title: ''
usage:
  - type: 'purify'
    text: '放进养殖区「海水过滤器」改造位后手动灌水，容量 10L；该区工作槽里的阴沟罗非鱼每晚按体重净化：每 100g 体重去除当前杂质的 5%，净化出的清水直接留在罐里，杂质剩不足 1mL 时一次清干净'
    source: '据 AgriFarm.cs:740-746,757-781,384-390;FarmAnimalUpgradeRules.cs:88-100'
  - type: 'build'
    text: '不是买来的：在集成农场养殖区的空改造位选「海水过滤器」，投 6 份空气藻、3 份 3D 打印耗材、3 份金属锭后由系统生成并锁进该槽位，玩家不能自己把别的水箱塞进去'
    source: '据 AgriFarm.cs:911-916,993-1012;AgriFarm.cs:476-490'
  - type: 'limit'
    text: '鱼在挨饿时那晚不干活，也就不净化；它也当不了普通水箱用（原版水箱标签被关掉），拆掉养殖区或清空改造位时罐子连同里面的水一起销毁，材料与设备都不返还'
    source: '据 AgriFarm.cs:377-392,740-746,857-872'
sources:
  - source: '养殖区改造生成'
    detail: '每建一处「海水过滤器」改造就会配一只过滤器待净化水箱，槽位固定、无需另外购买（据 AgriFarm.cs:901-916,1002-1012）'
related:
  - 'agri_integrated_farm'
  - 'agri_integrated_farm_manual'
  - 'agri_farm_handbook'
  - 'agri_crop_handbook'
notes: '名字里的 10L 就是它的容量；数据里没有价格与图标，因为它由原版水槽克隆而来、价格继承原版（据 AgriFarm.cs:376-392）。'
---
