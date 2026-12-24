window.AUTO_PARTS_CATEGORIES = [
  { id: "performance", icon: "↗", ar: "الأداء والمحرك", en: "Performance", detailAr: "توربو · عادم · تبريد", detailEn: "Turbo · Exhaust · Cooling" },
  { id: "electronics", icon: "⌁", ar: "الكمبيوتر والكهرباء", en: "ECU & Electronics", detailAr: "ECU · حساسات · إشعال", detailEn: "ECU · Sensors · Ignition" },
  { id: "exterior", icon: "◇", ar: "الهيكل والخارجية", en: "Body & Exterior", detailAr: "إضاءة · أغطية · مرايا", detailEn: "Lighting · Hoods · Mirrors" },
  { id: "suspension", icon: "⌖", ar: "المكابح والتعليق", en: "Brakes & Suspension", detailAr: "مساعدات · أقراص · بطانات", detailEn: "Coilovers · Rotors · Pads" },
  { id: "drivetrain", icon: "⚙", ar: "نقل الحركة", en: "Drivetrain", detailAr: "كلتش · ناقل · دفرنس", detailEn: "Clutch · Gearbox · Diff" }
];

window.AUTO_PARTS_MANUFACTURERS = ["Toyota", "Nissan", "Hyundai", "Mitsubishi", "Mercedes", "BMW"];

window.AUTO_PARTS = [
  {
    id: 1, category: "performance", manufacturers: ["Toyota", "Nissan"], price: 2850,
    name: { ar: "شاحن توربيني Stage 2", en: "Stage 2 Turbocharger" },
    description: { ar: "استجابة أسرع وضغط أعلى لأداء لا يهدأ.", en: "Quicker spool and higher boost for a more responsive setup." },
    image: "images/turbocharger.jpg",
    badge: { ar: "الأكثر طلباً", en: "Bestseller" }
  },
  {
    id: 2, category: "performance", manufacturers: ["BMW", "Mercedes"], price: 1760,
    name: { ar: "نظام عادم رياضي", en: "Performance Exhaust System" },
    description: { ar: "صوت أعمق وتدفق محسّن من الفولاذ المقاوم للصدأ.", en: "A deeper note and improved flow in durable stainless steel." },
    image: "images/BMW M3 GTR engine.jpg"
  },
  {
    id: 3, category: "performance", manufacturers: ["Hyundai", "Mitsubishi"], price: 420,
    name: { ar: "فلتر هواء عالي التدفق", en: "High-Flow Air Intake" },
    description: { ar: "تنفّس أفضل للمحرك مع تركيب مباشر وسهل.", en: "More engine breathing with a simple direct-fit installation." },
    image: "images/hero-car.jpg"
  },
  {
    id: 4, category: "electronics", manufacturers: ["Toyota", "Nissan", "Mitsubishi"], price: 2140,
    name: { ar: "وحدة تحكم ECU قابلة للبرمجة", en: "Programmable ECU Module" },
    description: { ar: "تحكم دقيق بإعدادات المحرك وخرائط الأداء.", en: "Fine control over engine settings and performance maps." },
    image: "images/ecu-module.jpg",
    badge: { ar: "إصدار جديد", en: "New arrival" }
  },
  {
    id: 5, category: "electronics", manufacturers: ["Hyundai", "Toyota"], price: 315,
    name: { ar: "حساس أكسجين دقيق", en: "Precision O₂ Sensor" },
    description: { ar: "قراءات دقيقة لاستهلاك وقود أكثر كفاءة.", en: "Accurate readings for a more efficient fuel mixture." },
    image: "images/turbocharger.jpg"
  },
  {
    id: 6, category: "electronics", manufacturers: ["BMW", "Mercedes"], price: 680,
    name: { ar: "طقم إشعال Performance", en: "Performance Ignition Kit" },
    description: { ar: "شرارة ثابتة وتشغيل موثوق في كل الظروف.", en: "Consistent spark and reliable starts in every condition." },
    image: "images/BMW M3 GTR engine.jpg"
  },
  {
    id: 7, category: "exterior", manufacturers: ["Nissan", "Mitsubishi"], price: 1980,
    name: { ar: "غطاء محرك رياضي", en: "Sport Hood" },
    description: { ar: "تصميم انسيابي بلمسة جريئة ووزن أخف.", en: "A sharper profile with a lightweight, aerodynamic design." },
    image: "images/sport-hood.jpg"
  },
  {
    id: 8, category: "exterior", manufacturers: ["Toyota", "Hyundai"], price: 940,
    name: { ar: "مصابيح LED أمامية", en: "LED Headlight Pair" },
    description: { ar: "إضاءة واضحة ورؤية أفضل بتصميم عصري.", en: "Clearer visibility and a contemporary lighting signature." },
    image: "images/led-headlights.jpg",
    badge: { ar: "تركيب سهل", en: "Easy fit" }
  },
  {
    id: 9, category: "exterior", manufacturers: ["BMW", "Mercedes"], price: 560,
    name: { ar: "مرايا جانبية انسيابية", en: "Aerodynamic Side Mirrors" },
    description: { ar: "ملاءمة دقيقة ورؤية واسعة بتصميم رياضي.", en: "Precise fit and a wide view in a motorsport-inspired shape." },
    image: "images/side-mirrors.jpg"
  },
  {
    id: 10, category: "suspension", manufacturers: ["Nissan", "Toyota"], price: 3260,
    name: { ar: "مساعدات Coilover قابلة للتعديل", en: "Adjustable Coilover Kit" },
    description: { ar: "تحكم بارتفاع السيارة وثبات محسّن للمنعطفات.", en: "Dial in ride height and sharpen cornering stability." },
    image: "images/brake-components.jpg",
    badge: { ar: "اختيار المحترفين", en: "Pro pick" }
  },
  {
    id: 11, category: "suspension", manufacturers: ["Mercedes", "BMW"], price: 1120,
    name: { ar: "أقراص مكابح مثقبة", en: "Drilled Brake Rotors" },
    description: { ar: "تبريد أفضل وأداء كبح ثابت تحت الضغط.", en: "Improved cooling and dependable stopping under pressure." },
    image: "images/brake-components.jpg"
  },
  {
    id: 12, category: "suspension", manufacturers: ["Hyundai", "Mitsubishi"], price: 390,
    name: { ar: "بطانات مكابح سيراميك", en: "Ceramic Brake Pads" },
    description: { ar: "كبح هادئ وغبار أقل للقيادة اليومية.", en: "Quiet braking with less dust for everyday driving." },
    image: "images/performance-ignition.jpg"
  },
  {
    id: 13, category: "drivetrain", manufacturers: ["Nissan", "Mitsubishi"], price: 1590,
    name: { ar: "طقم كلتش مقوّى", en: "Heavy-Duty Clutch Kit" },
    description: { ar: "نقل عزم موثوق للمحركات المعدّلة.", en: "Confident torque transfer for tuned engines." },
    image: "images/clutch-kit.jpg"
  },
  {
    id: 14, category: "drivetrain", manufacturers: ["BMW", "Toyota"], price: 2480,
    name: { ar: "دفرنس محدود الانزلاق", en: "Limited-Slip Differential" },
    description: { ar: "تماسك محسّن وتوزيع متوازن للقوة.", en: "Better traction with balanced power delivery." },
    image: "images/BMW M3 GTR.jpg",
    badge: { ar: "أداء متقدم", en: "Track ready" }
  },
  {
    id: 15, category: "drivetrain", manufacturers: ["Hyundai", "Mercedes"], price: 740,
    name: { ar: "مبرد ناقل حركة", en: "Transmission Cooler" },
    description: { ar: "يحافظ على درجات حرارة التشغيل تحت السيطرة.", en: "Keeps operating temperatures in check on long drives." },
    image: "images/transmission-cooler.jpg"
  }
];

const partSpecifications = [
  ["TUR-2048", "OEM", 7, ["Toyota Supra", "Nissan 370Z"], 1],
  ["EXH-1180", "Commercial", 2, ["BMW M3", "Mercedes C-Class"], 2],
  ["AIR-0315", "Commercial", 12, ["Hyundai Elantra", "Mitsubishi Lancer"], 3],
  ["ECU-7721", "OEM", 4, ["Toyota Corolla", "Nissan Altima"], 1],
  ["SNS-4030", "Commercial", 18, ["Hyundai Tucson", "Toyota Camry"], 2],
  ["IGN-6180", "Commercial", 3, ["BMW 3 Series", "Mercedes C-Class"], 3],
  ["BDY-1980", "Commercial", 1, ["Nissan Patrol", "Mitsubishi Pajero"], 2],
  ["LGT-0940", "OEM", 9, ["Toyota Camry", "Hyundai Sonata"], 1],
  ["MIR-0560", "Commercial", 5, ["BMW 3 Series", "Mercedes C-Class"], 3],
  ["SUS-3260", "Commercial", 6, ["Nissan 370Z", "Toyota Supra"], 2],
  ["BRK-1120", "OEM", 8, ["Mercedes C-Class", "BMW 3 Series"], 1],
  ["BRK-0390", "Commercial", 14, ["Hyundai Elantra", "Mitsubishi Lancer"], 3],
  ["CLT-1590", "Commercial", 2, ["Nissan 370Z", "Mitsubishi Lancer"], 2],
  ["DRV-2480", "OEM", 1, ["BMW M3", "Toyota Supra"], 1],
  ["TRN-0740", "Commercial", 10, ["Hyundai Tucson", "Mercedes C-Class"], 3]
];

window.AUTO_PARTS = window.AUTO_PARTS.map((part, index) => {
  const [partNumber, partType, stock, compatibleVehicles, grade] = partSpecifications[index];
  return {
    ...part,
    partNumber,
    partType,
    stock,
    compatibleVehicles,
    grade,
    gallery: [part.image]
  };
});
