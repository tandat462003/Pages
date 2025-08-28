import React from "react";

// Component Icon nhận vào một "name" và các props khác (ví dụ: className, style)
export default function Icon({ name, className, ...props }) {
  // Bản đồ liên kết tên gọi của icon với class của Font Awesome
  const iconMap = {
    // Icons cho Header
    camera: "fa-solid fa-camera-retro",
    shield: "fa-solid fa-shield-halved",
    grid: "fa-solid fa-table-cells",
    warning: "fa-solid fa-triangle-exclamation",
    bell: "fa-solid fa-bell",
    fire: "fa-solid fa-fire-flame-curved",
    vehicle: "fa-solid fa-truck-medical",
    desktop: "fa-solid fa-desktop",
    bulb: "fa-regular fa-lightbulb",
    graduation: "fa-solid fa-graduation-cap",
    passport: "fa-solid fa-book-atlas",
    heart: "fa-regular fa-heart",
    buildings: "fa-solid fa-city",
    cart: "fa-solid fa-cart-shopping",
    industry: "fa-solid fa-industry",
    government: "fa-solid fa-building-columns",
    wave: "fa-solid fa-water",
    "user-check": "fa-solid fa-user-check",
    screens: "fa-solid fa-display",
    "file-medical": "fa-solid fa-file-medical",
    "building-yellow": "fa-regular fa-building",
    database: "fa-solid fa-database",

    // === THÊM 2 ICON MỚI CHO MENU "GIỚI THIỆU" ===
    "building-solid": "fa-regular fa-building",
    "check-circle": "fa-regular fa-circle-check",

    // Icon tin tức
    briefcase: "fa-solid fa-briefcase",
    "file-lines": "fa-solid fa-newspaper",
    bookmark: "fa-regular fa-bookmark",
    "user-plus": "fa-solid fa-user-plus",

    // Icons cho sản phẩm / dịch vụ
    server: "fa-solid fa-server",
    wrench: "fa-solid fa-wrench",

    // Icons chung
    chevronDown: "fas fa-chevron-down",
    search: "fas fa-search",
    menu: "fas fa-bars",
    close: "fas fa-times",

    // Icon mặc định nếu không tìm thấy
    default: "fa-solid fa-star",
  };

  // Lấy class icon từ bản đồ, nếu không có thì dùng icon mặc định
  const iconClassName = iconMap[name] || iconMap.default;

  // Kết hợp class mặc định với bất kỳ class nào được truyền vào từ bên ngoài
  const combinedClassName = `${iconClassName} ${className || ""}`.trim();

  // Trả về thẻ <i> với các class đã được kết hợp và các props khác
  return <i className={combinedClassName} {...props}></i>;
}
