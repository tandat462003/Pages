/**
 * @file src/data/routes.js
 * @description Nơi định nghĩa tập trung tất cả các đường dẫn (URL) của trang web.
 */

export const ROUTES = {
  // --- Các trang chính ---
  HOME: "/",
  ABOUT_US: "/who",
  WHY_US: "/why",
  SOLUTIONS: "/giai-phap",
  PRODUCTS: "/san-pham",
  NEWS: "/tin-tuc",
  RECRUITMENT: "/tuyen-dung",
  CONTACT: "/lien-he",

  // --- Chi tiết Giải pháp (Hệ thống camera) ---
  SOLUTION_ATGT: "/atgt",
  SOLUTION_ANTT: "/antt",
  SOLUTION_PRISON_MONITORING: "/giam-sat-trai-giam",
  SOLUTION_EMERGENCY_CENTER: "/trung-tam-ung-cuu-su-co",
  SOLUTION_CENTRALIZED_ALARM: "/bao-dong-tap-trung",
  SOLUTION_FIRE_ALARM: "/bao-chay-khan-cap",
  SOLUTION_VEHICLE_MONITORING: "/giam-sat-xe-chuyen-dung",

  // --- Chi tiết Giải pháp (Chuyển đổi số) ---
  SOLUTION_DIGITAL_SCIENCE_TECH: "/chuyen-doi-so-khcn",
  SOLUTION_DIGITAL_AGRICULTURE: "/chuyen-doi-so-nong-nghiep",
  SOLUTION_DIGITAL_EDUCATION: "/chuyen-doi-so-giao-duc",
  SOLUTION_DIGITAL_CULTURE_TOURISM: "/chuyen-doi-so-vh-tt-dl",
  SOLUTION_DIGITAL_HEALTHCARE: "/chuyen-doi-so-y-te",
  SOLUTION_DIGITAL_URBAN_INFRASTRUCTURE: "/chuyen-doi-so-ha-tang-do-thi",
  SOLUTION_DIGITAL_COMMERCE: "/chuyen-doi-so-cong-thuong",
  SOLUTION_DIGITAL_INDUSTRIAL_ZONE: "/chuyen-doi-so-kcn",
  SOLUTION_DIGITAL_GOVERNMENT: "/chuyen-doi-so-ubnd",

  // --- Chi tiết Giải pháp (Giải pháp khác) ---
  SOLUTION_OTHER_TRAFFIC_ANALYSIS: "/do-dem-luu-luong",
  SOLUTION_OTHER_FACE_RECOGNITION: "/diem-danh-khuon-mat",
  SOLUTION_OTHER_TELEMEDICINE: "/kham-chua-benh-tu-xa",
  SOLUTION_OTHER_EHR: "/benh-an-dien-tu",
  SOLUTION_OTHER_SMART_IZ: "/kcn-thong-minh",
  SOLUTION_OTHER_DIGITIZATION: "/so-hoa-tai-lieu",

  // --- Chi tiết Sản phẩm ---
  PRODUCT_SOFTWARE: "/san-pham/phan-mem",
  PRODUCT_HARDWARE: "/san-pham/phan-cung",
  PRODUCT_OTHER_DEVICES: "/san-pham/thiet-bi-khac",

  // --- Chi tiết Tin tức ---
  NEWS_PROJECTS: "/tin-tuc/du-an-tieu-bieu",
  NEWS_ABOUT_HCTECH: "/tin-tuc/tin-ve-hctech",
  NEWS_RELATED_POSTS: "/tin-tuc/bai-viet-lien-quan",
};
