import React from "react";
import { motion } from "framer-motion";
import { Sun, Moon, Waves, Crown } from "lucide-react";
import { useTheme } from "../context/ThemeContext";

const Footer = () => {
  const { theme, changeTheme, currentTheme } = useTheme();

  const themeButtons = [
    { id: "light", icon: Sun, color: "text-blue-500", label: "Light Mode" },
    { id: "dark", icon: Moon, color: "text-gray-700", label: "Dark Mode" },
    { id: "ocean", icon: Waves, color: "text-cyan-500", label: "Ocean Mode" },
    { id: "gold", icon: Crown, color: "text-amber-500", label: "Gold Mode" },
  ];

  return (
    <footer
      className={`${currentTheme.surface} ${currentTheme.border} border-t mt-20`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <h3
              className={`text-2xl font-bold bg-gradient-to-r ${currentTheme.primary} bg-clip-text text-transparent mb-4`}
            >
              OB365 School School
            </h3>
            <p className={`${currentTheme.textSecondary} max-w-md`}>
              Shaping the future through innovative education, technology
              integration, and global perspectives. Empowering students to
              become leaders in an interconnected world.
            </p>
          </div>

          <div>
            <h4 className={`font-semibold mb-4 ${currentTheme.text}`}>
              Quick Links
            </h4>
            <ul className="space-y-2">
              {[
                "Admissions",
                "Academic Calendar",
                "Student Portal",
                "Parent Portal",
              ].map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className={`${
                      currentTheme.textSecondary
                    } hover:${currentTheme.accent.replace(
                      "text-",
                      "text-"
                    )} transition-colors`}
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className={`font-semibold mb-4 ${currentTheme.text}`}>
              Connect
            </h4>
            <ul className="space-y-2">
              {[
                "Newsletter",
                "Alumni Network",
                "Career Opportunities",
                "Press Releases",
              ].map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className={`${
                      currentTheme.textSecondary
                    } hover:${currentTheme.accent.replace(
                      "text-",
                      "text-"
                    )} transition-colors`}
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div
          className={`mt-12 pt-8 ${currentTheme.border} border-t flex flex-col md:flex-row justify-between items-center`}
        >
          <p className={`${currentTheme.textSecondary} text-sm mb-4 md:mb-0`}>
            © 2024 OB365 School School. All rights reserved.
          </p>

          <div className="flex items-center space-x-2">
            <span className={`text-sm ${currentTheme.textSecondary} mr-4`}>
              Theme:
            </span>
            {themeButtons.map(({ id, icon: Icon, color, label }) => (
              <motion.button
                key={id}
                onClick={() => changeTheme(id)}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className={`p-2 rounded-full transition-all duration-200 ${
                  theme === id
                    ? `${currentTheme.card} ring-2 ring-offset-2 ring-offset-transparent`
                    : `${currentTheme.hover}`
                }`}
                title={label}
              >
                <Icon className={`h-5 w-5 ${color}`} />
              </motion.button>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
