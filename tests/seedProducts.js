// 测试数据 - 产品库示例数据
const sampleProducts = [
  {
    name: "不锈钢展示柜-标准款",
    category: "金属制品",
    subCategory: "不锈钢柜",
    type: "标准产品",
    status: "已发布",
    businessView: {
      mainImages: [
        { url: "/uploads/products/JS001-main1.jpg", description: "正面效果图" },
        { url: "/uploads/products/JS001-main2.jpg", description: "侧面效果图" }
      ],
      approximateSize: { length: 1200, width: 600, height: 1800, unit: "mm" },
      referencePrice: { min: 3500, max: 4500, unit: "元" },
      description: "304不锈钢材质，拉丝表面处理，适用于商场、酒店展示",
      sellingPoints: ["304不锈钢材质", "拉丝表面处理", "LED灯带照明", "可调节层板"]
    },
    workshopView: {
      designImages: [
        { url: "/uploads/products/JS001-design1.jpg" }
      ],
      drawings: [
        { 
          name: "加工图纸",
          dwgUrl: "/uploads/drawings/JS001.dwg",
          pdfUrl: "/uploads/drawings/JS001.pdf",
          previewUrl: "/uploads/drawings/JS001-preview.jpg",
          version: "V1.0"
        }
      ],
      detailSize: { length: 1200, width: 600, height: 1800, unit: "mm", tolerance: "±2mm" },
      bom: [
        { name: "304不锈钢板", spec: "1.2mm", quantity: 5, unit: "张", remark: "拉丝面" },
        { name: "不锈钢方管", spec: "25×25×1.5mm", quantity: 12, unit: "米", remark: "框架用" },
        { name: "LED灯带", spec: "12V 3000K", quantity: 2, unit: "米", remark: "暖白光" },
        { name: "层板托", spec: "不锈钢", quantity: 12, unit: "个", remark: "" }
      ],
      processRoute: [
        { seq: 1, name: "下料", device: "激光切割机", standardTime: 30, qualityStandard: "尺寸误差±1mm" },
        { seq: 2, name: "折弯", device: "数控折弯机", standardTime: 45, qualityStandard: "角度误差±0.5°" },
        { seq: 3, name: "焊接", device: "氩弧焊机", standardTime: 60, qualityStandard: "焊缝平整无气孔" },
        { seq: 4, name: "打磨", device: "角磨机", standardTime: 40, qualityStandard: "表面无毛刺" },
        { seq: 5, name: "组装", device: "手动", standardTime: 30, qualityStandard: "结构牢固" }
      ],
      qualityStandard: "表面无划痕，焊接牢固，尺寸误差±2mm"
    },
    shippingView: {
      explodedView: { url: "/uploads/products/JS001-exploded.jpg" },
      parts: [
        { seq: 1, name: "柜体框架", quantity: 1, image: "/uploads/parts/JS001-frame.jpg", checkPoints: ["无变形", "焊接牢固"] },
        { seq: 2, name: "层板", quantity: 3, image: "/uploads/parts/JS001-shelf.jpg", checkPoints: ["表面平整"] },
        { seq: 3, name: "LED灯带", quantity: 1, image: "/uploads/parts/JS001-led.jpg", checkPoints: ["能正常点亮"] },
        { seq: 4, name: "螺丝包", quantity: 1, image: "/uploads/parts/JS001-screws.jpg", checkPoints: ["配件齐全"] }
      ],
      packaging: { material: "木箱+泡沫", method: "整体包装", notes: "易碎面朝上" },
      installOrder: ["安装框架", "装入层板", "安装灯带", "通电测试"],
      siteRequirements: "需要220V电源，地面平整"
    },
    priceInfo: {
      costPrice: 2800,
      coefficient: 1.4,
      minPrice: 3500,
      maxPrice: 4500
    },
    attributes: [
      { name: "材质", value: "304不锈钢", unit: "" },
      { name: "表面", value: "拉丝", unit: "" },
      { name: "颜色", value: "银色", unit: "" },
      { name: "层数", value: "3", unit: "层" }
    ]
  },
  {
    name: "木质收银台-标准款",
    category: "木质制品",
    subCategory: "木质柜",
    type: "标准产品",
    status: "已发布",
    businessView: {
      mainImages: [
        { url: "/uploads/products/MZ001-main1.jpg", description: "整体效果图" }
      ],
      approximateSize: { length: 1500, width: 600, height: 1100, unit: "mm" },
      referencePrice: { min: 2800, max: 3800, unit: "元" },
      description: "E0级环保板材，钢琴烤漆表面，带抽屉和储物空间",
      sellingPoints: ["E0级环保板材", "钢琴烤漆", "大容量储物", "人体工学设计"]
    },
    workshopView: {
      designImages: [{ url: "/uploads/products/MZ001-design1.jpg" }],
      drawings: [
        {
          name: "加工图纸",
          dwgUrl: "/uploads/drawings/MZ001.dwg",
          pdfUrl: "/uploads/drawings/MZ001.pdf",
          previewUrl: "/uploads/drawings/MZ001-preview.jpg",
          version: "V1.0"
        }
      ],
      detailSize: { length: 1500, width: 600, height: 1100, unit: "mm", tolerance: "±3mm" },
      bom: [
        { name: "E0级密度板", spec: "18mm", quantity: 3, unit: "张", remark: "柜体用" },
        { name: "烤漆面板", spec: "定制", quantity: 1, unit: "套", remark: "白色" },
        { name: "抽屉轨道", spec: "三节静音", quantity: 4, unit: "副", remark: "" },
        { name: "拉手", spec: "铝合金", quantity: 6, unit: "个", remark: "" }
      ],
      processRoute: [
        { seq: 1, name: "开料", device: "精密裁板锯", standardTime: 20, qualityStandard: "尺寸精准" },
        { seq: 2, name: "封边", device: "封边机", standardTime: 30, qualityStandard: "封边平整" },
        { seq: 3, name: "打孔", device: "排钻", standardTime: 15, qualityStandard: "孔位准确" },
        { seq: 4, name: "组装", device: "手动", standardTime: 60, qualityStandard: "结构牢固" },
        { seq: 5, name: "烤漆", device: "烤漆房", standardTime: 240, qualityStandard: "表面光滑无气泡" }
      ],
      qualityStandard: "表面无划痕，抽屉推拉顺畅，尺寸误差±3mm"
    },
    shippingView: {
      explodedView: { url: "/uploads/products/MZ001-exploded.jpg" },
      parts: [
        { seq: 1, name: "柜体", quantity: 1, image: "/uploads/parts/MZ001-body.jpg", checkPoints: ["表面无划痕"] },
        { seq: 2, name: "抽屉", quantity: 2, image: "/uploads/parts/MZ001-drawer.jpg", checkPoints: ["推拉顺畅"] },
        { seq: 3, name: "配件包", quantity: 1, image: "/uploads/parts/MZ001-parts.jpg", checkPoints: ["配件齐全"] }
      ],
      packaging: { material: "纸箱+泡沫", method: "拆分包装", notes: "防潮" },
      installOrder: ["组装柜体", "安装抽屉", "调试轨道"],
      siteRequirements: "室内环境，避免阳光直射"
    },
    priceInfo: {
      costPrice: 2000,
      coefficient: 1.5,
      minPrice: 2800,
      maxPrice: 3800
    },
    attributes: [
      { name: "材质", value: "E0级密度板", unit: "" },
      { name: "表面", value: "钢琴烤漆", unit: "" },
      { name: "颜色", value: "白色", unit: "" },
      { name: "抽屉", value: "2", unit: "个" }
    ]
  },
  {
    name: "海鲜池-单层标准款",
    category: "海鲜池",
    subCategory: "单层海鲜池",
    type: "标准产品",
    status: "已发布",
    businessView: {
      mainImages: [
        { url: "/uploads/products/HXC001-main1.jpg", description: "效果图" }
      ],
      approximateSize: { length: 2000, width: 800, height: 900, unit: "mm" },
      referencePrice: { min: 8500, max: 12000, unit: "元" },
      description: "循环水系统，恒温控制，适用于酒店、餐厅",
      sellingPoints: ["循环水系统", "恒温控制", "增氧系统", "易清洁"]
    },
    workshopView: {
      designImages: [{ url: "/uploads/products/HXC001-design1.jpg" }],
      drawings: [
        {
          name: "加工图纸",
          dwgUrl: "/uploads/drawings/HXC001.dwg",
          pdfUrl: "/uploads/drawings/HXC001.pdf",
          previewUrl: "/uploads/drawings/HXC001-preview.jpg",
          version: "V1.0"
        }
      ],
      detailSize: { length: 2000, width: 800, height: 900, unit: "mm", tolerance: "±5mm" },
      bom: [
        { name: "不锈钢板", spec: "1.5mm 316", quantity: 8, unit: "张", remark: "耐腐蚀" },
        { name: "循环水泵", spec: "1000L/H", quantity: 1, unit: "台", remark: "" },
        { name: "制冷机", spec: "1P", quantity: 1, unit: "台", remark: "" },
        { name: "增氧泵", spec: "10W", quantity: 1, unit: "台", remark: "" },
        { name: "过滤棉", spec: "定制", quantity: 2, unit: "套", remark: "" }
      ],
      processRoute: [
        { seq: 1, name: "下料", device: "激光切割机", standardTime: 40, qualityStandard: "尺寸精准" },
        { seq: 2, name: "折弯", device: "数控折弯机", standardTime: 60, qualityStandard: "角度准确" },
        { seq: 3, name: "焊接", device: "氩弧焊机", standardTime: 120, qualityStandard: "焊缝平整，无渗漏" },
        { seq: 4, name: "打磨", device: