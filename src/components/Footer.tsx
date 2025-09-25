import { memo } from "react";
import { useTranslation } from "react-i18next";

const Footer = () => {
  const { t } = useTranslation();

  return (
    <footer className="bg-slate-900 text-white py-12 mt-10">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h2 className="text-2xl font-bold mb-4 tracking-wider">
              {t("footer.brandTitle")}
            </h2>
            <p className="text-gray-400 leading-relaxed">
              {t("footer.brandDesc")}
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4">
              {t("footer.navTitle")}
            </h3>
            <ul className="space-y-2 text-gray-300">
              <li>
                <a href="" className="hover:text-white transition">
                  {t("footer.nav.portfolio")}
                </a>
              </li>
              <li>
                <a href="" className="hover:text-white transition">
                  {t("footer.nav.services")}
                </a>
              </li>
              <li>
                <a href="" className="hover:text-white transition">
                  {t("footer.nav.about")}
                </a>
              </li>
              <li>
                <a href="" className="hover:text-white transition">
                  {t("footer.nav.contacts")}
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4">
              {t("footer.socialTitle")}
            </h3>
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 flex items-center justify-center rounded-full bg-white text-slate-900 hover:bg-slate-700 hover:text-white transition"
              >
                FB
              </a>
              <a
                href="#"
                className="w-10 h-10 flex items-center justify-center rounded-full bg-white text-slate-900 hover:bg-slate-700 hover:text-white transition"
              >
                IG
              </a>
              <a
                href="#"
                className="w-10 h-10 flex items-center justify-center rounded-full bg-white text-slate-900 hover:bg-slate-700 hover:text-white transition"
              >
                LN
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-10 pt-6 text-center text-gray-400 text-sm">
          © {new Date().getFullYear()} {t("footer.brandTitle")} {t("footer.rights")}
        </div>
      </div>
    </footer>
  );
};

export default memo(Footer);
