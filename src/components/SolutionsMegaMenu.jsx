import React from "react";
import styles from "./Header.module.css"; // Sử dụng chung file CSS với Header
import Icon from "./ui/Icon.jsx";

// Component này nhận prop là 'data' chứa thông tin của mega menu
export default function SolutionsMegaMenu({ data }) {
  return (
    <div className={styles.megaMenu}>
      <div className={styles.megaMenuContent}>
        {data.columns.map((column) => (
          <div key={column.heading} className={styles.megaMenuColumn}>
            <h3 className={styles.megaMenuHeading}>{column.heading}</h3>
            <ul className={styles.megaMenuList}>
              {column.items.map((item) => (
                <li key={item.title}>
                  {/* === SỬA LỖI Ở ĐÂY === */}
                  <a href={item.href} className={styles.megaMenuItem}>
                    <div
                      className={styles.iconWrapper}
                      style={{ backgroundColor: item.bgColor }}
                    >
                      <Icon
                        name={item.icon}
                        style={{ color: item.iconColor }}
                      />
                    </div>
                    <div className={styles.menuItemText}>
                      <span className={styles.menuItemTitle}>{item.title}</span>
                      {item.description && (
                        <span className={styles.menuItemDesc}>
                          {item.description}
                        </span>
                      )}
                    </div>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
