"use client";

// MENU PROFIL di kanan navbar: sapaan nama, dropdown (Profil saya, Pengaturan, Keluar), dan saklar mode gelap.

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useTheme } from "@/hooks/useTheme";
import { useAuth, type AuthUser } from "./AuthProvider";

export default function ProfileMenu({ user }: { user: AuthUser }) {
  const router = useRouter();
  const { logout } = useAuth();
  const { darkMode, toggleTheme } = useTheme();
  const [profileOpen, setProfileOpen] = useState(false); // dropdown utama terbuka?
  const [settingsOpen, setSettingsOpen] = useState(false); // panel pengaturan terbuka?
  const menuRef = useRef<HTMLDivElement>(null);

  const displayName = user.fullName || user.username;

  // Klik di luar menu → tutup dropdown.
  useEffect(() => {
    const closeOnOutsideClick = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setProfileOpen(false);
        setSettingsOpen(false);
      }
    };
    document.addEventListener("mousedown", closeOnOutsideClick);
    return () => document.removeEventListener("mousedown", closeOnOutsideClick);
  }, []);

  const onLogout = async () => {
    await logout();
    router.push("/login");
  };

  return (
    <div className="profile-menu" ref={menuRef}>
      <button
        className="profile-trigger"
        type="button"
        aria-expanded={profileOpen}
        onClick={() => {
          setProfileOpen((open) => !open);
          setSettingsOpen(false);
        }}
      >
        <span className="profile-avatar" aria-hidden="true">{displayName.charAt(0).toUpperCase()}</span>
        <span className="profile-greeting"><small>Halo,</small><strong>{displayName}</strong></span>
        <span aria-hidden="true">⌄</span>
      </button>

      {profileOpen && (
        <div className="profile-dropdown">
          <div className="profile-dropdown-heading"><strong>{displayName}</strong><small>@{user.username}</small></div>

          <Link href="/profile" onClick={() => setProfileOpen(false)}><span aria-hidden="true">♙</span> Profil saya <span className="menu-arrow">›</span></Link>

          <button type="button" className="profile-dropdown-item" onClick={() => setSettingsOpen((open) => !open)}><span aria-hidden="true">⚙</span> Pengaturan aplikasi <span className="menu-arrow">{settingsOpen ? "⌃" : "›"}</span></button>

          {settingsOpen && (
            <div className="settings-panel">
              <div>
                <span><strong>Tampilan</strong><small>Sesuaikan tema aplikasi</small></span>
                <button
                  type="button"
                  className={`theme-switch ${darkMode ? "is-on" : ""}`}
                  onClick={toggleTheme}
                  role="switch"
                  aria-checked={darkMode}
                  aria-label="Aktifkan mode gelap"
                >
                  <span />
                </button>
              </div>
              <p>{darkMode ? "Mode gelap aktif" : "Mode terang aktif"}</p>
            </div>
          )}

          <button type="button" className="profile-dropdown-item logout-item" onClick={onLogout}><span aria-hidden="true">↪</span> Keluar dari akun</button>
        </div>
      )}
    </div>
  );
}
