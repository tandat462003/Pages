import React, { useState } from "react";
import styles from "./Header.module.css";
import Icon from "./ui/Icon.jsx";

// BƯỚC 3.1: Import dữ liệu và component con
import { navLinks, megaMenuData } from "../data/menuData"; // Chú ý đường dẫn ../
import SolutionsMegaMenu from "./SolutionsMegaMenu.jsx";

export default function Header() {
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <a href="/" className={styles.logo}>
          <img
            src="/src/assets/images/logo.webp"
            alt="HCTECH Logo"
            width="150"
            height="40"
          />
        </a>

        <nav className={styles.nav}>
          <button
            className={styles.mobileToggle}
            onClick={() => setMobileMenuOpen(!isMobileMenuOpen)}
          >
            <Icon name={isMobileMenuOpen ? "close" : "menu"} />
          </button>
          <ul
            className={`${styles.navList} ${
              isMobileMenuOpen ? styles.navOpen : ""
            }`}
          >
            {navLinks.map((link) => (
              <li
                key={link.name}
                className={`${styles.navItem} ${
                  link.hasMegaMenu ? styles.hasMegaMenu : ""
                }`}
              >
                <a href={link.href} className={styles.navLink}>
                  {link.name}
                  {(link.children || link.hasMegaMenu) && (
                    <Icon name="chevronDown" className={styles.navChevron} />
                  )}
                </a>

                {/* BƯỚC 3.2: Sử dụng component SolutionsMegaMenu */}
                {link.hasMegaMenu ? (
                  <SolutionsMegaMenu data={megaMenuData} />
                ) : link.children ? (
                  <div className={styles.simpleDropdown}>
                    {/* ... (phần dropdown đơn giản giữ nguyên) ... */}
                    <ul className={styles.simpleDropdownList}>
                      {link.children.map((child) => (
                        <li key={child.title}>
                          <a
                            href={child.href}
                            className={styles.simpleDropdownItem}
                          >
                            <div
                              className={styles.iconWrapper}
                              style={{ backgroundColor: child.bgColor }}
                            >
                              <Icon
                                name={child.icon}
                                style={{ color: child.iconColor }}
                              />
                            </div>
                            <div className={styles.menuItemText}>
                              <span className={styles.menuItemTitle}>
                                {child.title}
                              </span>
                              <span className={styles.menuItemDesc}>
                                {child.description}
                              </span>
                            </div>
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.search}>
          <a href="/tim-kiem">
            <Icon name="search" />
            <span>Tìm kiếm</span>
          </a>
        </div>
      </div>
    </header>
  );
}
