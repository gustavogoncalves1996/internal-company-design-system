import React, { useState, useCallback, useId } from 'react';
import styles from './Sidebar.module.css';
import { cn } from '../../../utils/cn';

/* ------------------------------------------------------------------ */
/*  Types                                                              */
/* ------------------------------------------------------------------ */

/**
 * A single navigation entry inside the sidebar.
 *
 * @property label      – visible text
 * @property href       – link destination
 * @property icon       – ReactNode rendered before the label (e.g. SVG)
 * @property badge      – small counter / text badge on the right
 * @property children   – nested items (creates a collapsible group)
 * @property active     – marks the item as currently active
 * @property disabled   – prevents interaction
 */
export interface SidebarItem {
  label: string;
  href?: string;
  icon?: React.ReactNode;
  badge?: React.ReactNode;
  children?: SidebarItem[];
  active?: boolean;
  disabled?: boolean;
}

/**
 * A titled group of sidebar items.
 */
export interface SidebarGroup {
  title?: string;
  items: SidebarItem[];
}

export interface SidebarProps {
  /** Brand / logo area rendered at the top */
  brand?: React.ReactNode;
  /** Grouped navigation entries */
  groups: SidebarGroup[];
  /** Footer content rendered at the bottom of the sidebar */
  footer?: React.ReactNode;
  /** If `true` the sidebar is collapsed (icon-only mode) */
  collapsed?: boolean;
  /** Called when the collapse toggle is clicked */
  onToggleCollapse?: () => void;
  /** Width of the expanded sidebar. @default '16rem' */
  width?: string;
  /** Additional className */
  className?: string;
}

/* ------------------------------------------------------------------ */
/*  Sub-components                                                     */
/* ------------------------------------------------------------------ */

interface NavItemProps {
  item: SidebarItem;
  collapsed: boolean;
  depth?: number;
}

const ChevronIcon: React.FC<{ open: boolean }> = ({ open }) => (
  <svg
    className={cn(styles.chevron, open && styles.chevronOpen)}
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="none"
    aria-hidden="true"
  >
    <path d="M6 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const NavItem: React.FC<NavItemProps> = ({ item, collapsed, depth = 0 }) => {
  const [open, setOpen] = useState(false);
  const id = useId();
  const hasChildren = item.children && item.children.length > 0;

  const handleToggle = useCallback(() => setOpen((p) => !p), []);

  const content = (
    <>
      {item.icon && <span className={styles.itemIcon}>{item.icon}</span>}
      {!collapsed && <span className={styles.itemLabel}>{item.label}</span>}
      {!collapsed && item.badge && <span className={styles.itemBadge}>{item.badge}</span>}
      {!collapsed && hasChildren && <ChevronIcon open={open} />}
    </>
  );

  /* ---------- collapsible group ---------- */
  if (hasChildren) {
    return (
      <li className={styles.navLi} role="none">
        <button
          type="button"
          className={cn(
            styles.navItem,
            item.active && styles.navItemActive,
            item.disabled && styles.navItemDisabled,
          )}
          style={{ paddingLeft: `${0.75 + depth * 0.75}rem` }}
          aria-expanded={open}
          aria-controls={id}
          onClick={handleToggle}
          disabled={item.disabled}
        >
          {content}
        </button>
        {!collapsed && (
          <ul id={id} className={cn(styles.subList, open && styles.subListOpen)} role="group">
            {item.children!.map((child, idx) => (
              <NavItem key={idx} item={child} collapsed={collapsed} depth={depth + 1} />
            ))}
          </ul>
        )}
      </li>
    );
  }

  /* ---------- simple link ---------- */
  const Tag = item.href ? 'a' : 'span';

  return (
    <li className={styles.navLi} role="none">
      <Tag
        {...(item.href ? { href: item.href } : {})}
        className={cn(
          styles.navItem,
          item.active && styles.navItemActive,
          item.disabled && styles.navItemDisabled,
        )}
        style={{ paddingLeft: `${0.75 + depth * 0.75}rem` }}
        role="menuitem"
        tabIndex={item.disabled ? -1 : 0}
        aria-disabled={item.disabled || undefined}
        aria-current={item.active ? 'page' : undefined}
      >
        {content}
      </Tag>
    </li>
  );
};

/* ------------------------------------------------------------------ */
/*  Sidebar                                                            */
/* ------------------------------------------------------------------ */

/**
 * `Sidebar` – Admin-style collapsible side-navigation.
 *
 * @example
 * ```tsx
 * const [collapsed, setCollapsed] = useState(false);
 *
 * <Sidebar
 *   brand={<img src="/logo.svg" alt="Acme" />}
 *   collapsed={collapsed}
 *   onToggleCollapse={() => setCollapsed(c => !c)}
 *   groups={[
 *     {
 *       title: 'Main',
 *       items: [
 *         { label: 'Dashboard', href: '/', icon: <DashIcon />, active: true },
 *         { label: 'Analytics', href: '/analytics', icon: <ChartIcon /> },
 *         {
 *           label: 'Settings',
 *           icon: <GearIcon />,
 *           children: [
 *             { label: 'Profile', href: '/settings/profile' },
 *             { label: 'Team', href: '/settings/team' },
 *           ],
 *         },
 *       ],
 *     },
 *   ]}
 *   footer={<UserAvatarRow />}
 * />
 * ```
 */
export const Sidebar: React.FC<SidebarProps> = ({
  brand,
  groups,
  footer,
  collapsed = false,
  onToggleCollapse,
  width = '16rem',
  className,
}) => {
  return (
    <aside
      className={cn(styles.sidebar, collapsed && styles.sidebarCollapsed, className)}
      style={{ '--sidebar-width': width } as React.CSSProperties}
      aria-label="Sidebar navigation"
    >
      {/* ---- Brand ---- */}
      {brand && <div className={styles.brand}>{brand}</div>}

      {/* ---- Toggle ---- */}
      {onToggleCollapse && (
        <button
          type="button"
          className={styles.collapseBtn}
          onClick={onToggleCollapse}
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
            aria-hidden="true"
            className={cn(styles.collapseIcon, collapsed && styles.collapseIconFlipped)}
          >
            <path d="M13 4l-6 6 6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      )}

      {/* ---- Navigation ---- */}
      <nav className={styles.nav}>
        {groups.map((group, gi) => (
          <div key={gi} className={styles.group}>
            {group.title && !collapsed && (
              <span className={styles.groupTitle}>{group.title}</span>
            )}
            <ul className={styles.navList} role="menu">
              {group.items.map((item, ii) => (
                <NavItem key={ii} item={item} collapsed={collapsed} />
              ))}
            </ul>
          </div>
        ))}
      </nav>

      {/* ---- Footer ---- */}
      {footer && <div className={styles.footer}>{footer}</div>}
    </aside>
  );
};
