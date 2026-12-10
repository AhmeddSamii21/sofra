export interface Dish {
  name: string;
  price: number;
  description: string;
  ingredients: string[];
  photo: string;
}

export interface ChefReview {
  id: string;
  author: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export interface Chef {
  id: number;
  name: string;
  area: string;
  rating: number;
  deliveryTime: string;
  startingPrice: number;
  signatureDish: string;
  bio: string;
  reviews: ChefReview[];
  dishes: Dish[];
}

const REVIEWS_STORAGE_KEY = 'reviews'

export const getUserReviews = (): Record<string, ChefReview[]> => {
  try {
    const saved = localStorage.getItem(REVIEWS_STORAGE_KEY)
    const parsed: unknown = saved ? JSON.parse(saved) : {}
    if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
      const result: Record<string, ChefReview[]> = {}
      for (const [key, value] of Object.entries(parsed as Record<string, unknown>)) {
        if (Array.isArray(value)) {
          result[key] = value as ChefReview[]
        }
      }
      return result
    }
  } catch {
    // تجاهل التخزين التالف
  }
  return {}
}

export const getChefReviews = (chef: Chef): ChefReview[] => [
  ...chef.reviews,
  ...(getUserReviews()[String(chef.id)] ?? []),
]

export const getChefAverageRating = (chef: Chef): number => {
  const reviews = getChefReviews(chef)
  if (reviews.length === 0) return chef.rating
  const total = reviews.reduce((sum, review) => sum + (Number(review?.rating) || 0), 0)
  return total / reviews.length
};

export const chefs: Chef[] = [
  {
    id: 1,
    name: "أمينة المشويات",
    area: "القاهرة",
    rating: 4.7,
    deliveryTime: "15-25 دقيقة",
    startingPrice: 150,
    signatureDish: "مشويات كاملة",
    bio: "أمينة طاهية مشويات مشهورة بأصالة النكهة واللحوم الطازجة",
    reviews: [
      {
        id: "r1",
        author: "محمد علي",
        rating: 5,
        comment: "مشويات لا تُنسى، اللحوم الطازجة والنكهة أصيلة وشرقية",
        createdAt: "2026-11-18T10:30:00.000Z",
      },
      {
        id: "r2",
        author: "سارة هندي",
        rating: 4,
        comment: "تجربة رائعة، التوصيل كان خلال خمس عشرة دقيقة",
        createdAt: "2026-12-01T18:15:00.000Z",
      },
      {
        id: "r3",
        author: "أحمد رمزي",
        rating: 5,
        comment: "الكبدة المشوية على الفحم مذهلة حقا",
        createdAt: "2026-12-04T20:05:00.000Z",
      },
    ],
    dishes: [
      {
        name: "مشويات كاملة",
        price: 250,
        description: "مشويات متنوعة من اللحوم الطازجة مع توابل خاصة",
        ingredients: ["لحم غنم", "دجاج", "بصل", "بهارات"],
        photo: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&h=400&q=80"
      },
      {
        name: "كبدة مشوية",
        price: 180,
        description: "كبدة مشوية على الفحم بطريقة تقليدية مع البصل والفلفل",
        ingredients: ["كبدة", "بصل", "فلفل", "بهارات"],
        photo: "https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?auto=format&fit=crop&w=600&h=400&q=80"
      },
      {
        name: "مشويات بالأرز",
        price: 150,
        description: "مشوي مع أرز بري وصوص الطماطم",
        ingredients: ["مشوي", "أرز بري", "طماطم", "بهارات"],
        photo: "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?auto=format&fit=crop&w=600&h=400&q=80"
      },
      {
        name: "لحمة مشوية",
        price: 240,
        description: "قطع لحم غنم مشوية على الفحم مع تتبيلة شرقية",
        ingredients: ["لحمة غنم", "بصل", "طماطم", "بهارات"],
        photo: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=600&h=400&q=80"
      },
      {
        name: "طائر مشوي",
        price: 210,
        description: "طائر مشوي مع صلصة الليمون والبهارات",
        ingredients: ["دجاج", "ليمون", "بهارات"],
        photo: "https://images.unsplash.com/photo-1598103442097-8b74394b95c6?auto=format&fit=crop&w=600&h=400&q=80"
      }
    ]
  },
  {
    id: 2,
    name: "أحمد الطباخ",
    area: "الجيزة",
    rating: 4.5,
    deliveryTime: "25-40 دقيقة",
    startingPrice: 90,
    signatureDish: "محشي دجاج",
    bio: "أحمد شيف متخصص في أطباق الدجاج التقليدية والتراث الشرقي",
    reviews: [
      {
        id: "r1",
        author: "فاطمة نصر",
        rating: 5,
        comment: "المحشي مثالي لعشاء العائلة، الأرز والبقدونس والدجاج مميزون",
        createdAt: "2026-11-22T12:00:00.000Z",
      },
      {
        id: "r2",
        author: "خالد منصور",
        rating: 4,
        comment: "نكهة تاريخية حقيقية، لكن التوصيل أطول قليلا من المعتاد",
        createdAt: "2026-12-02T09:40:00.000Z",
      },
    ],
    dishes: [
      {
        name: "محشي دجاج",
        price: 160,
        description: "دجاج محشو بالأرز والبقدونس والبصل",
        ingredients: ["دجاج", "أرز", "بقدونس", "بصل"],
        photo: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=600&h=400&q=80"
      },
      {
        name: "كشك محشي",
        price: 140,
        description: "كشك محشي بالأرز واللحمة المفرومة",
        ingredients: ["كشك", "أرز", "لحمة مفرومة", "بهارات"],
        photo: "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=600&h=400&q=80"
      },
      {
        name: "مكرونة بالبشاميل",
        price: 90,
        description: "مكرونة بالبشاميل والجبن واللحمة",
        ingredients: ["مكرونة", "بشاميل", "جبن", "لحمة"],
        photo: "https://images.unsplash.com/photo-1611270629569-8b357cb88da9?auto=format&fit=crop&w=600&h=400&q=80"
      },
      {
        name: "محشية بالخضار",
        price: 120,
        description: "محشية دجاج بالخضروات الطازجة والأرز والبقدونس",
        ingredients: ["دجاج", "خضروات", "أرز", "بقدونس"],
        photo: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&h=400&q=80"
      },
      {
        name: "كشك باللحم",
        price: 160,
        description: "كشك محشي باللحم المفروم والأرز البري",
        ingredients: ["كشك", "لحمة", "أرز"],
        photo: "https://images.unsplash.com/photo-1541518763669-27fef04b14ea?auto=format&fit=crop&w=600&h=400&q=80"
      }
    ]
  },
  {
    id: 3,
    name: "فاطمة المبدعة",
    area: "أكتوبر",
    rating: 5.0,
    deliveryTime: "20-30 دقيقة",
    startingPrice: 40,
    signatureDish: "حلويات سورية",
    bio: "فاطمة صاحبة حلويات متميزة تحب الحفاظ على أصالة الحلويات الشرقية",
    reviews: [
      {
        id: "r1",
        author: "نور الكندي",
        rating: 5,
        comment: "بقلاوة طرية وكنافة ناعمة، حلويات متميزة ونادرة",
        createdAt: "2026-11-19T16:20:00.000Z",
      },
      {
        id: "r2",
        author: "زينب أحمد",
        rating: 5,
        comment: "مهلبية بالشاي والهيل والدقيق تجربة لا تُنسى",
        createdAt: "2026-12-03T21:10:00.000Z",
      },
    ],
    dishes: [
      {
        name: "بقلاوة",
        price: 80,
        description: "بقلاوة سورية تقليدية محشوة بالفستق",
        ingredients: ["عجين رقيق", "فستق", "سكر", "زبدة"],
        photo: "https://images.unsplash.com/photo-1519676867240-f03562e64548?auto=format&fit=crop&w=600&h=400&q=80"
      },
      {
        name: "كنافة نابلسية",
        price: 70,
        description: "كنافة نابلسية طرية مع جبن ناعم",
        ingredients: ["كنافة", "جبن ناعم", "قطر", "ماء زهر"],
        photo: "https://images.unsplash.com/photo-1579888944880-d98341245702?auto=format&fit=crop&w=600&h=400&q=80"
      },
      {
        name: "حلاوة طحينية",
        price: 60,
        description: "حلاوة طحينية بالزعفران والفستق",
        ingredients: ["طحينة", "زعفران", "فستق", "سكر"],
        photo: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=600&h=400&q=80"
      },
      {
        name: "مهلبية",
        price: 40,
        description: "مهلبية شرقية بالشاي والهيل والدقيق",
        ingredients: ["دقيق", "شاي", "هيل", "سكر"],
        photo: "https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=600&h=400&q=80"
      },
      {
        name: "كعك العيد",
        price: 55,
        description: "كعك عيد تقليدي بالقطر والزبدة والماء الزهر",
        ingredients: ["دقيق", "قطر", "زبدة", "ماء زهر"],
        photo: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=600&h=400&q=80"
      }
    ]
  },
  {
    id: 4,
    name: "محمد الشيف",
    area: "مدينة نصر",
    rating: 4.5,
    deliveryTime: "30-45 دقيقة",
    startingPrice: 45,
    signatureDish: "فطار مصري",
    bio: "محمد شيف فطور مصري يقدم نكهات الصباح الأصيلة والعائلية",
    reviews: [
      {
        id: "r1",
        author: "عبدالله محمود",
        rating: 5,
        comment: "الكشري والطعمية أصالة الطعام المصري في بيته",
        createdAt: "2026-11-25T08:00:00.000Z",
      },
      {
        id: "r2",
        author: "مريم سليم",
        rating: 4,
        comment: "الفول المدشوش من أفضل ما جربنا في المدينة",
        createdAt: "2026-12-02T14:45:00.000Z",
      },
    ],
    dishes: [
      {
        name: "فول مدشوش",
        price: 50,
        description: "فول مدشوش بالبصل والطماطم والليمون",
        ingredients: ["فول", "بصل", "طماطم", "ليمون"],
        photo: "https://images.unsplash.com/photo-1590412200988-a436970781fa?auto=format&fit=crop&w=600&h=400&q=80"
      },
      {
        name: "طعمية",
        price: 45,
        description: "طعمية مصرية مقرمشة بالفول والبقدونس والبصل",
        ingredients: ["فول", "بقدونس", "بصل", "فلفل"],
        photo: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=600&h=400&q=80"
      },
      {
        name: "بيض بالتونة",
        price: 70,
        description: "بيض مسلوق مع تونة وصلصة الطماطم",
        ingredients: ["بيض", "تونة", "طماطم", "ليمون"],
        photo: "https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=600&h=400&q=80"
      },
      {
        name: "شاورمة دجاج",
        price: 55,
        description: "شاورمة دجاج بالبهارات والتوابل المصرية",
        ingredients: ["دجاج", "بهارات", "توابل"],
        photo: "https://images.unsplash.com/photo-1561651823-34feb02250e4?auto=format&fit=crop&w=600&h=400&q=80"
      },
      {
        name: "كشري",
        price: 60,
        description: "كشري مصري بالعدس والأرز والمكرونة والصلصة",
        ingredients: ["أرز", "عدس", "مكرونة", "صلصة"],
        photo: "https://images.unsplash.com/photo-1574484284002-952d92456975?auto=format&fit=crop&w=600&h=400&q=80"
      }
    ]
  },
  {
    id: 5,
    name: "نورا الصحيحة",
    area: "المعادي",
    rating: 4.5,
    deliveryTime: "25-35 دقيقة",
    startingPrice: 60,
    signatureDish: "سلطة صحية",
    bio: "نورا متخصصة في الأطباق الصحية الهاضمة من الخضروات والأسماك",
    reviews: [
      {
        id: "r1",
        author: "يوسف عابد",
        rating: 5,
        comment: "السمك المشوي بالأعشاب الطازجة فطور صحي حقيقي",
        createdAt: "2026-11-28T11:00:00.000Z",
      },
      {
        id: "r2",
        author: "هدى جمال",
        rating: 4,
        comment: "جرجر بالدجاج المشوي خفيف ومميز",
        createdAt: "2026-12-01T19:30:00.000Z",
      },
    ],
    dishes: [
      {
        name: "سلطة كاملة",
        price: 60,
        description: "سلطة طازجة بالخضروات الطازجة والليمون",
        ingredients: ["خضروات", "ليمون", "زيت"],
        photo: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=600&h=400&q=80"
      },
      {
        name: "جرجر صحي",
        price: 80,
        description: "جرجر بالدجاج المشوي والخضروات الطازجة",
        ingredients: ["دجاج مشوي", "خضروات", "صلصة"],
        photo: "https://images.unsplash.com/photo-1607532941433-304659e8198a?auto=format&fit=crop&w=600&h=400&q=80"
      },
      {
        name: "سمك مشوي",
        price: 200,
        description: "سمك مشوي بالليمون والأعشاب الطازجة",
        ingredients: ["سمك", "ليمون", "أعشاب"],
        photo: "https://images.unsplash.com/photo-1510130387422-82bed34b37e9?auto=format&fit=crop&w=600&h=400&q=80"
      },
      {
        name: "سلطة الفتة",
        price: 70,
        description: "سلطة فتة بالخضروات الطازجة واللبن والليمون",
        ingredients: ["خبز", "خضروات", "لبن", "ليمون"],
        photo: "https://images.unsplash.com/photo-1432139555190-58524dae6a55?auto=format&fit=crop&w=600&h=400&q=80"
      },
      {
        name: "سمك مقلي",
        price: 150,
        description: "سمك مقلي مقرمش بالليمون والبهارات",
        ingredients: ["سمك", "ليمون", "بهارات", "زيت"],
        photo: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=600&h=400&q=80"
      }
    ]
  },
  {
    id: 6,
    name: "كريم المميز",
    area: "التجمع",
    rating: 5.0,
    deliveryTime: "30-40 دقيقة",
    startingPrice: 280,
    signatureDish: "عزومة عائلية",
    bio: "كريم شيف متخصص في العزومات العائلية الكبيرة والمشاوي",
    reviews: [
      {
        id: "r1",
        author: "عم أحمد",
        rating: 5,
        comment: "مشوار عائلي للعيلة كاملة، الأطباق متنوعة ولذيذة",
        createdAt: "2026-11-27T13:10:00.000Z",
      },
      {
        id: "r2",
        author: "رنا فاروق",
        rating: 5,
        comment: "عزومة عائلية بسندوتشات اللحم والسمك ممتازة",
        createdAt: "2026-12-05T17:25:00.000Z",
      },
    ],
    dishes: [
      {
        name: "مشوار عائلي",
        price: 350,
        description: "مشوار كامل للعائلة من 4 أشخاص",
        ingredients: ["لحم", "دجاج", "أرز", "مخمرات"],
        photo: "https://images.unsplash.com/photo-1603360946369-dc9bb6258143?auto=format&fit=crop&w=600&h=400&q=80"
      },
      {
        name: "كشك عائلي",
        price: 280,
        description: "كشك محشي للعائلة مع أطباق جانبية",
        ingredients: ["كشك", "لحمة", "أرز", "بهارات"],
        photo: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=600&h=400&q=80"
      },
      {
        name: "مشاوي عائلية",
        price: 300,
        description: "مشاوي متنوعة للعائلة مع أرز وصوص",
        ingredients: ["مشاوي", "لحم", "دجاج", "أرز"],
        photo: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=600&h=400&q=80"
      },
      {
        name: "مشوار دجاج",
        price: 330,
        description: "مشوار دجاج كامل للعائلة من 3 أشخاص",
        ingredients: ["دجاج", "بهارات", "أرز", "صلصة"],
        photo: "https://images.unsplash.com/photo-1532550907401-a500c9a57435?auto=format&fit=crop&w=600&h=400&q=80"
      },
      {
        name: "عزومة عائلية",
        price: 420,
        description: "عزومة عائلية بسندوتشات اللحم والسمك المتنوعة",
        ingredients: ["لحم", "سمك", "دجاج", "مخمرات"],
        photo: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=600&h=400&q=80"
      }
    ]
  },
  {
    id: 7,
    name: "سارة الحلوة",
    area: "حلوان",
    rating: 4.5,
    deliveryTime: "35-50 دقيقة",
    startingPrice: 25,
    signatureDish: "حلويات مصرية",
    bio: "سارة صاحبة حلويات حلوان الشهيرة، محبوبة العائلات وأطباقها مميزة",
    reviews: [
      {
        id: "r1",
        author: "ليلى الحسيني",
        rating: 5,
        comment: "حلاوة بالمكسرات وعصير قمر الدين مذهل",
        createdAt: "2026-11-30T15:40:00.000Z",
      },
      {
        id: "r2",
        author: "محمد قندق",
        rating: 4,
        comment: "بمبة بالحليب والزعفران لذيذة جدا",
        createdAt: "2026-12-03T10:05:00.000Z",
      },
    ],
    dishes: [
      {
        name: "عصير قمر الدين",
        price: 25,
        description: "عصير قمر الدين الطازج بالعسل",
        ingredients: ["عصير", "عسل", "ليمون"],
        photo: "https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=600&h=400&q=80"
      },
      {
        name: "كنافة بالقشطة",
        price: 65,
        description: "كنافة بالقشطة والجبن والسكر",
        ingredients: ["كنافة", "قشطة", "جبن", "سكر"],
        photo: "https://images.unsplash.com/photo-1598110750624-207050c4f28c?auto=format&fit=crop&w=600&h=400&q=80"
      },
      {
        name: "بمبة بالحليب",
        price: 30,
        description: "بمبة بالحليب والسكر والزعفران",
        ingredients: ["بمبة", "حليب", "سكر", "زعفران"],
        photo: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=600&h=400&q=80"
      },
      {
        name: "جبنيات",
        price: 35,
        description: "جبنيات شرقية بالقطر والزبدة والماء الزهر",
        ingredients: ["جبن", "قطر", "زبدة", "ماء زهر"],
        photo: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=600&h=400&q=80"
      },
      {
        name: "حلاوة بالمكسرات",
        price: 45,
        description: "حلاوة طحينية غنية بالمكسرات والزعفران",
        ingredients: ["طحينة", "مكسرات", "سكر", "زعفران"],
        photo: "https://images.unsplash.com/photo-1590080875515-8a3a8dc5735e?auto=format&fit=crop&w=600&h=400&q=80"
      }
    ]
  },
  {
    id: 8,
    name: "عمر الشيف",
    area: "شبرا",
    rating: 5.0,
    deliveryTime: "40-55 دقيقة",
    startingPrice: 160,
    signatureDish: "مشويات خاصة",
    bio: "عمر شيف المشويات الخاصة يجمع بين البهارات الشرقية واللحوم المشوية",
    reviews: [
      {
        id: "r1",
        author: "أسامة رشيد",
        rating: 5,
        comment: "مشويات لحم مع صلصة الفلفل والبهارات جودة ممتازة",
        createdAt: "2026-12-01T20:30:00.000Z",
      },
      {
        id: "r2",
        author: "نوره محمود",
        rating: 5,
        comment: "كبدة مشوية خاصة بطريقة مميزة وكلاسيكية",
        createdAt: "2026-12-04T21:50:00.000Z",
      },
    ],
    dishes: [
      {
        name: "كبدة مشوية خاصة",
        price: 200,
        description: "كبدة مشوية على الفحم بتتبيلة خاصة مع البصل والفلفل",
        ingredients: ["كبدة", "بصل", "فلفل", "بهارات"],
        photo: "https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=600&h=400&q=80"
      },
      {
        name: "مشروح بالأرز",
        price: 160,
        description: "مشروح مع أرز بري وصوص الطماطم",
        ingredients: ["مشروح", "أرز بري", "طماطم", "بهارات"],
        photo: "https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=600&h=400&q=80"
      },
      {
        name: "مشويات متنوعة",
        price: 220,
        description: "مشويات متنوعة من اللحوم الطازجة",
        ingredients: ["لحوم", "دجاج", "توابل"],
        photo: "https://images.unsplash.com/photo-1600891964092-4316c288032e?auto=format&fit=crop&w=600&h=400&q=80"
      },
      {
        name: "مشوي الدجاج",
        price: 170,
        description: "مشوي دجاج متبل بالبهارات الشرقية والأرز",
        ingredients: ["دجاج", "بهارات", "أرز", "ليمون"],
        photo: "https://images.unsplash.com/photo-1563379926898-05f4575a45d8?auto=format&fit=crop&w=600&h=400&q=80"
      },
      {
        name: "مشويات لحم",
        price: 260,
        description: "مشويات لحم مشوية مع صلصة الفلفل والبهارات",
        ingredients: ["لحم", "فلفل", "بهارات", "أرز"],
        photo: "https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?auto=format&fit=crop&w=600&h=400&q=80"
      }
    ]
  }
];
