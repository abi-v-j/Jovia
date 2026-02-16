import React, { useEffect, useMemo, useState } from "react";
import { Link, useLocation } from "react-router";
import { motion, AnimatePresence } from "framer-motion";
import styles from "./Sidebar.module.css";

import HomeIcon from "@mui/icons-material/Home";
import CategoryIcon from "@mui/icons-material/Category";
import PlaceIcon from "@mui/icons-material/Place";
import ClassIcon from "@mui/icons-material/Class";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";

const Sidebar = ({ isMobileOpen = true, onClose }) => {
  const location = useLocation();

  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
  const [openLocation, setOpenLocation] = useState(false);

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // auto open dropdown when inside routes
  useEffect(() => {
    if (
      location.pathname.startsWith("/admin/district") ||
      location.pathname.startsWith("/admin/place")
    ) {
      setOpenLocation(true);
    }
  }, [location.pathname]);

  const menuItems = useMemo(
    () => [
      {
        path: "/admin/",
        label: "Dashboard",
        key: "Dashboard",
        icon: <HomeIcon className={styles.menuIcon} />,
      },
      {
        path: "/admin/category",
        label: "Category",
        key: "Category",
        icon: <CategoryIcon className={styles.menuIcon} />,
      },
      {
        path: "/admin/subcategory",
        label: "SubCategory",
        key: "SubCategory",
        icon: <ClassIcon className={styles.menuIcon} />,
      },
    ],
    []
  );

  const activeKey = useMemo(() => {
    const p = location.pathname;

    const exact = menuItems.find((m) => m.path === p);
    if (exact) return exact.key;

    const prefix = menuItems.find((m) => m.path !== "/admin/" && p.startsWith(m.path));
    if (prefix) return prefix.key;

    if (p.startsWith("/admin")) return "Dashboard";
    return "";
  }, [location.pathname, menuItems]);

  const locationActive =
    location.pathname.startsWith("/admin/district") ||
    location.pathname.startsWith("/admin/place");

  const sidebarVariants = { open: { x: 0 }, closed: { x: -290 } };

  return (
    <>
      <AnimatePresence>
        {isMobileOpen && isMobile && (
          <motion.div
            className={styles.overlay}
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />
        )}
      </AnimatePresence>

      <motion.aside
        className={styles.sidebarContainer}
        initial={false}
        animate={isMobile ? (isMobileOpen ? "open" : "closed") : "open"}
        variants={sidebarVariants}
        transition={{ type: "spring", stiffness: 320, damping: 30 }}
      >
        {/* Header */}
        <div className={styles.sidebarHeader}>
          <div className={styles.brandCard}>
            <div className={styles.brandAvatar}>A</div>
            <div className={styles.brandText}>
              <h3 className={styles.brandTitle}>Admin Panel</h3>
              <p className={styles.brandSub}>Dashboard</p>
            </div>
          </div>
        </div>

        {/* Menu */}
        <ul className={styles.menuList}>
          {menuItems.map((item) => {
            const isActive = activeKey === item.key;
            return (
              <li key={item.key} className={styles.menuItem}>
                <Link
                  to={item.path}
                  className={`${styles.menuLink} ${isActive ? styles.active : ""}`}
                  onClick={() => isMobile && onClose?.()}
                >
                  {item.icon}
                  <span className={styles.menuText}>{item.label}</span>
                  {isActive && <span className={styles.activeDot} />}
                </Link>
              </li>
            );
          })}

          {/* Location dropdown */}
          <li className={styles.menuItem}>
            <button
              type="button"
              className={`${styles.menuLink} ${styles.dropdownBtn} ${
                locationActive ? styles.activeSoft : ""
              }`}
              onClick={() => setOpenLocation((s) => !s)}
            >
              <PlaceIcon className={styles.menuIcon} />
              <span className={styles.menuText}>Location</span>
              <KeyboardArrowDownIcon
                className={`${styles.chev} ${openLocation ? styles.chevOpen : ""}`}
              />
            </button>

            <AnimatePresence initial={false}>
              {openLocation && (
                <motion.div
                  className={styles.dropdown}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.18 }}
                >
                  <Link
                    to="/admin/district"
                    className={`${styles.subLink} ${
                      location.pathname.startsWith("/admin/district") ? styles.subActive : ""
                    }`}
                    onClick={() => isMobile && onClose?.()}
                  >
                    District
                  </Link>

                  <Link
                    to="/admin/place"
                    className={`${styles.subLink} ${
                      location.pathname.startsWith("/admin/place") ? styles.subActive : ""
                    }`}
                    onClick={() => isMobile && onClose?.()}
                  >
                    Place
                  </Link>
                </motion.div>
              )}
            </AnimatePresence>
          </li>
        </ul>

        <div className={styles.sidebarFooter}>
          <p>© 2026</p>
        </div>
      </motion.aside>
    </>
  );
};

export default Sidebar;
