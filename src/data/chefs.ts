export interface Dish {
  name: string;
  price: number;
  description: string;
}

export interface Chef {
  id: number;
  name: string;
  area: string;
  rating: number;
  deliveryTime: string;
  startingPrice: number;
  signatureDish: string;
  dishes: Dish[];
}

export const chefs: Chef[] = [
  {
    id: 1,
    name: "أمينة المشويات",
    area: "القاهرة",
    rating: 4.8,
    deliveryTime: "15-25 دقيقة",
    startingPrice: 120,
    signatureDish: "مشويات كاملة",
    dishes: [
      {
        name: "مشويات كاملة",
        price: 250,
        description: "مشويات متنوعة من اللحوم الطازجة مع توابل خاصة"
      },
      {
        name: "كبدة مشوية",
        price: 180,
        description: "كبدة مشوية بطريقة تقليدية مع صلصة فواكه"
      },
      {
        name: "مشروح بالأرز",
        price: 150,
        description: "مشروح مع أرز بري وصوص الطماطم"
      }
    ]
  },
  {
    id: 2,
    name: "أحمد الطباخ",
    area: "الجيزة",
    rating: 4.6,
    deliveryTime: "25-40 دقيقة",
    startingPrice: 100,
    signatureDish: "محشي دجاج",
    dishes: [
      {
        name: "محشي دجاج",
        price: 160,
        description: "دجاج محشو بالأرز والبقدونس والبصل"
      },
      {
        name: "كشك محشي",
        price: 140,
        description: "كشك محشي بالأرز واللحمة المفرومة"
      },
      {
        name: "مكرونة بالبشاميل",
        price: 90,
        description: "مكرونة بالبشاميل والجبن واللحمة"
      }
    ]
  },
  {
    id: 3,
    name: "فاطمة المبدعة",
    area: "أكتوبر",
    rating: 4.9,
    deliveryTime: "20-30 دقيقة",
    startingPrice: 150,
    signatureDish: "حلويات سورية",
    dishes: [
      {
        name: "بقلاوة",
        price: 80,
        description: "بقلاوة سورية تقليدية مع جوز الهند"
      },
      {
        name: "كنافة نابلسية",
        price: 70,
        description: "كنافة نابلسية طرية مع جبن ناعم"
      },
      {
        name: "حلاوة طحينية",
        price: 60,
        description: "حلاوة طحينية بالزعفران والفستق"
      }
    ]
  },
  {
    id: 4,
    name: "محمد الشيف",
    area: "مدينة نصر",
    rating: 4.7,
    deliveryTime: "30-45 دقيقة",
    startingPrice: 130,
    signatureDish: "فطار مصري",
    dishes: [
      {
        name: "فول مدشوش",
        price: 50,
        description: "فول مدشوش بالبصل والطماطم والليمون"
      },
      {
        name: "طعمية",
        price: 45,
        description: "طعمية بالبصل والبقدونس والفلفل"
      },
      {
        name: "بيض بالتونة",
        price: 70,
        description: "بيض مسلوق مع تونة وصلصة الطماطم"
      }
    ]
  },
  {
    id: 5,
    name: "نورا الصحيحة",
    area: "المعادي",
    rating: 4.6,
    deliveryTime: "25-35 دقيقة",
    startingPrice: 110,
    signatureDish: "سلطة صحية",
    dishes: [
      {
        name: "سلطة كاملة",
        price: 60,
        description: "سلطة طازجة بالخضروات الطازجة والليمون"
      },
      {
        name: "جرجر صحي",
        price: 80,
        description: "جرجر بالدجاج المشوي والخضروات الطازجة"
      },
      {
        name: "سمك مشوي",
        price: 200,
        description: "سمك مشوي بالليمون والأعشاب الطازجة"
      }
    ]
  },
  {
    id: 6,
    name: "كريم المميز",
    area: "التجمع",
    rating: 4.8,
    deliveryTime: "30-40 دقيقة",
    startingPrice: 140,
    signatureDish: "عزوم عائلية",
    dishes: [
      {
        name: "مشوار عائلي",
        price: 350,
        description: "مشوار كامل للعائلة من 4 أشخاص"
      },
      {
        name: "كشك عائلي",
        price: 280,
        description: "كشك محشي للعائلة مع أطباق جانبية"
      },
      {
        name: "مشاوي عائلية",
        price: 300,
        description: "مشاوي متنوعة للعائلة مع أرز وصوص"
      }
    ]
  },
  {
    id: 7,
    name: "سارة الحلوة",
    area: "حلوان",
    rating: 4.7,
    deliveryTime: "35-50 دقيقة",
    startingPrice: 90,
    signatureDish: "حلويات مصرية",
    dishes: [
      {
        name: "عصير قمر الدين",
        price: 25,
        description: "عصير قمر الدين الطازج بالعسل"
      },
      {
        name: "كنافة بالقشطة",
        price: 65,
        description: "كنافة بالقشطة والجبن والسكر"
      },
      {
        name: "بمبة بالحليب",
        price: 30,
        description: "بمبة بالحليب والسكر والزعفران"
      }
    ]
  },
  {
    id: 8,
    name: "عمر الشيف",
    area: "شبرا",
    rating: 4.9,
    deliveryTime: "40-55 دقيقة",
    startingPrice: 120,
    signatureDish: "مشويات خاصة",
    dishes: [
      {
        name: "كبدة مشوية خاصة",
        price: 200,
        description: "كبدة مشوية بطريقة خاصة مع صلصة فواكه"
      },
      {
        name: "مشروح بالأرز",
        price: 160,
        description: "مشروح مع أرز بري وصوص الطماطم"
      },
      {
        name: "مشويات متنوعة",
        price: 220,
        description: "مشويات متنوعة من اللحوم الطازجة"
      }
    ]
  }
];
