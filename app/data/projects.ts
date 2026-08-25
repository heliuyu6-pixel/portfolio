export type ProjectBoard = {
  src:string;
  width:number;
  height:number;
};

export type Project = {
  id:string;
  slug:string;
  cn:string;
  en:string;
  type:string;
  image:string;
  note:string;
  year:string;
  role:string;
  overview:string;
  services:string[];
  boards:ProjectBoard[];
};

export const projects:Project[] = [
  {
    id:'01', slug:'tokyo-bianliang', cn:'东京梦华录', en:'TOKYO BIANLIANG', type:'EDITORIAL / CULTURE', image:'/projects/01-tokyo-bianliang.jpg',
    note:'重构宋代城市记忆，以文字、材质与现代版式重新理解东京汴梁。', year:'2023—2024', role:'EDITORIAL DESIGN / ART DIRECTION',
    overview:'以“重构宋代城市记忆”为核心，将历史文本转译为当代视觉语言。项目在文字、版式、色彩与材质之间建立新的联系，让东京汴梁的城市文化以一本可阅读、可触摸的书重新发生。',
    services:['RESEARCH','EDITORIAL SYSTEM','BOOK DESIGN','MATERIAL STUDY'],
    boards:[{src:'/projects/boards/page-02.webp',width:1334,height:3874}],
  },
  {
    id:'02', slug:'wild-playland', cn:'疯玩游乐园', en:'WILD PLAYLAND', type:'IP / ILLUSTRATION', image:'/projects/02-wild-playland.jpg',
    note:'以角色、贴纸与周边建立欢乐、想象和探索感的游乐园 IP 体系。', year:'2024', role:'IP DESIGN / ILLUSTRATION',
    overview:'围绕游乐园 IP 展开角色塑造、视觉风格探索与品牌延展，将欢乐、想象与探索精神融入角色语言，使 IP 成为品牌与用户之间更有温度的情感接口。',
    services:['CHARACTER DESIGN','ILLUSTRATION','IP SYSTEM','MERCHANDISE'],
    boards:[{src:'/projects/boards/page-03.webp',width:1334,height:4460}],
  },
  {
    id:'03', slug:'pet-service-app', cn:'狗不理猫子', en:'PET SERVICE APP', type:'DIGITAL PRODUCT', image:'/projects/03-pet-app.jpg',
    note:'围绕陪伴、关怀、记录与分享，设计宠物全生命周期服务体验。', year:'2024', role:'PRODUCT DESIGN / UI',
    overview:'一款面向宠物用户的一站式服务平台。围绕陪伴、关怀、记录与分享，整合医疗、商城、养宠知识、社区交流与成长档案，建立覆盖宠物全生命周期的数字体验。',
    services:['USER EXPERIENCE','UI SYSTEM','SERVICE DESIGN','ILLUSTRATION'],
    boards:[{src:'/projects/boards/page-04.webp',width:1334,height:6501}],
  },
  {
    id:'04', slug:'windy-moon', cn:'不关风月', en:'WINDY MOON', type:'BRAND IDENTITY', image:'/projects/04-windy-moon.jpg',
    note:'用荧光粉蓝和反叛符号，打破传统情趣品牌的刻板视觉印象。', year:'2025', role:'BRAND STRATEGY / VISUAL IDENTITY',
    overview:'希望情趣能够正常化、阳光化，让女性需求被健康而坦率地表达。蛇形符号连接欲望与反抗，以荧光粉蓝和迷幻视觉打破行业中温柔、隐晦的惯性表达。',
    services:['BRAND STRATEGY','LOGO SYSTEM','PACKAGING','CAMPAIGN'],
    boards:[{src:'/projects/boards/page-05.webp',width:1334,height:7313}],
  },
  {
    id:'05', slug:'lovines', cn:"Lovine’s", en:'LOVINE’S', type:'BRAND / CAMPAIGN', image:'/projects/05-lovines.jpg',
    note:'为女性而设计的高端生活品牌，以复古海报语汇连接自信与亲密体验。', year:'2025—2026', role:'BRAND SYSTEM / CAMPAIGN',
    overview:'一个由女性为女性打造的高端生活品牌。通过复古海报、胸衣文化与更具叙事感的活动视觉，连接自爱、自信和亲密体验，并形成跨社交内容、电商与数字产品的完整品牌表达。',
    services:['BRAND DIRECTION','KEY VISUAL','SOCIAL CAMPAIGN','DIGITAL PRODUCT'],
    boards:[{src:'/projects/boards/page-06.webp',width:1334,height:7118},{src:'/projects/boards/page-07.webp',width:1334,height:4766}],
  },
  {
    id:'06', slug:'muye-camp', cn:'幕野营地', en:'MUYE CAMP', type:'VI / WAYFINDING', image:'/projects/06-muye.jpg',
    note:'把成都的松弛感放进自然露营、城市社交和户外生活方式中。', year:'2026', role:'VISUAL IDENTITY / WAYFINDING',
    overview:'以“自然露营 × 城市社交 × 户外生活方式”为核心，把成都年轻、松弛且富有生活气息的城市文化带入户外，建立从标志、色彩、字体到导视与周边的完整视觉体系。',
    services:['VISUAL IDENTITY','WAYFINDING','SPATIAL GRAPHICS','MERCHANDISE'],
    boards:[{src:'/projects/boards/page-08.webp',width:1334,height:5909}],
  },
  {
    id:'07', slug:'new-everything', cn:'新生万物', en:'NEW EVERYTHING', type:'VISUAL SYSTEM', image:'/projects/07-new-everything.jpg',
    note:'跨越 KV、线上传播、活动与空间，持续实验字体、色彩和动态材质。', year:'2026', role:'BRAND DESIGN / CAMPAIGN',
    overview:'从“NEW EVERYTHING”出发，在主视觉、创意 KV、线上传播、活动与线下空间中持续实验字体、色彩、几何图形、材质和动态感，形成统一又不断生长的视觉系统。',
    services:['BRAND SYSTEM','KEY VISUAL','SOCIAL CONTENT','CAMPAIGN DESIGN'],
    boards:[{src:'/projects/boards/page-09.webp',width:1334,height:6844},{src:'/projects/boards/page-10.webp',width:1334,height:4640},{src:'/projects/boards/page-11.webp',width:1334,height:3091}],
  },
  {
    id:'08', slug:'personal-projects', cn:'个人项目', en:'PERSONAL PROJECTS', type:'POSTER / AI / 3D', image:'/projects/boards/page-12.webp',
    note:'海报、长图、插画与生成实验，记录持续发生的视觉练习。', year:'2023—2026', role:'SELF-INITIATED / VISUAL EXPERIMENT',
    overview:'由海报、长图、插画与生成实验构成的持续练习。它们不被单一品牌任务限制，而是用来测试字体、叙事、图像生成与材质语言之间新的可能。',
    services:['POSTER','ILLUSTRATION','AI IMAGE','3D EXPERIMENT'],
    boards:[{src:'/projects/boards/page-12.webp',width:1334,height:8380}],
  },
];

export function getProject(slug:string) {
  return projects.find(project => project.slug === slug);
}
