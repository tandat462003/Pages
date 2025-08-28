import type { ImageMetadata } from "astro";

// === Import tĩnh ảnh gốc (Astro sẽ tối ưu tự động) ===
import imgLanLan from "../assets/images/violations/1.webp";
import imgVuotDenDo from "../assets/images/violations/2.webp";
import imgQuaTocDo from "../assets/images/violations/3.webp";
import imgNguocChieu from "../assets/images/violations/4.webp";
import imgDauXe from "../assets/images/violations/5.webp";
import imgKhongMu from "../assets/images/violations/6.webp";
import imgChoQuaNguoi from "../assets/images/violations/7.webp";
import imgTaiNan from "../assets/images/violations/8.webp";
import imgUnTac from "../assets/images/violations/9.webp";

export interface ViolationItem {
  id: string;
  icon: string;          // class Font Awesome Free
  iconColor: string;
  title: string;
  description: string;
  alt: string;
  image: ImageMetadata;  // ảnh import tĩnh -> dùng trực tiếp cho <Image />
  priority?: boolean;    // true => eager + fetchpriority=high cho 3 mục đầu
}

export const violationsData: ViolationItem[] = [
  {
    id: "violation-1",
    icon: "fa-solid fa-road",        // FREE
    iconColor: "#579ef8",
    title: "Lấn làn",
    description: "Nhận diện phương tiện chạy lấn làn, ghi nhận hình ảnh, biển số xe.",
    image: imgLanLan,
    alt: "Đi sai làn",
    priority: true,
  },
  {
    id: "violation-2",
    icon: "fa-solid fa-traffic-light",   // FREE
    iconColor: "#89c57e",
    title: "Vượt đèn đỏ",
    description: "Nhận diện phương tiện vượt đèn đỏ, ghi nhận hình ảnh, biển số xe.",
    image: imgVuotDenDo,
    alt: "Vượt đèn đỏ",
    priority: true,
  },
  {
    id: "violation-3",
    icon: "fa-solid fa-gauge-high",      // FREE
    iconColor: "#f7d77e",
    title: "Quá tốc độ",
    description: "Phát hiện xe chạy quá tốc độ, ghi nhận tốc độ và biển số xe.",
    image: imgQuaTocDo,
    alt: "Quá tốc độ",
    priority: true,
  },
  {
    id: "violation-4",
    icon: "fa-solid fa-right-left",      // FREE (đi ngược chiều)
    iconColor: "#e74c3c",                // đỏ cảnh báo
    title: "Đi ngược chiều",
    description: "Nhận diện xe đi ngược chiều, cảnh báo nguy cơ tai nạn.",
    image: imgNguocChieu,
    alt: "Đi ngược chiều",
  },
  {
    id: "violation-5",
    icon: "fa-solid fa-square-parking",  // FREE
    iconColor: "#b296c0",
    title: "Đậu xe trái phép",
    description: "Phát hiện xe đậu đỗ không đúng nơi quy định, gây cản trở giao thông.",
    image: imgDauXe,
    alt: "Đậu xe trái phép",
  },
  {
    id: "violation-6",
    icon: "fa-solid fa-helmet-safety",   // FREE
    iconColor: "#b09560",
    title: "Không đội mũ bảo hiểm",
    description: "Phát hiện người đi xe máy không đội mũ bảo hiểm, tăng cường an toàn.",
    image: imgKhongMu,
    alt: "Không đội mũ bảo hiểm",
  },
  {
    id: "violation-7",
    icon: "fa-solid fa-users",           // FREE
    iconColor: "#e5a07c",
    title: "Chở quá số người trên xe máy",
    description: "Phát hiện xe máy chở quá số người quy định, vi phạm luật giao thông.",
    image: imgChoQuaNguoi,
    alt: "Chở quá số người",
  },
  {
    id: "violation-8",
    icon: "fa-solid fa-triangle-exclamation",  // FREE
    iconColor: "#e07871",
    title: "Cảnh báo tai nạn",
    description: "Phát hiện và cảnh báo sớm các vụ tai nạn giao thông, hỗ trợ ứng cứu.",
    image: imgTaiNan,
    alt: "Cảnh báo tai nạn",
  },
  {
    id: "violation-9",
    icon: "fa-solid fa-person-walking-arrow-loop-left", // FREE thay cho PRO
    iconColor: "#b278c2",
    title: "Cảnh báo ùn tắc",
    description: "Phân tích và cảnh báo khu vực có mật độ giao thông tăng cao, ùn tắc.",
    image: imgUnTac,
    alt: "Cảnh báo ùn tắc",
  },
];
