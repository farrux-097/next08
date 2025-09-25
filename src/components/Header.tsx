import { memo } from 'react';
import logo from '../assets/logo (11).svg'
import { useTranslation } from 'react-i18next';

const Header = () => {
    const { t, i18n } = useTranslation()

    const handleChangeLanguage = (e: any) => {
        i18n.changeLanguage(e.target.value);
    };

    return (
        <header className="absolute z-100 top-0 left-0 w-full mt-[32px]">
            <nav className="container flex items-center justify-between">
                <div className="flex items-center gap-[22px]">
                    <img src={logo} alt="" />
                    <p className="text-[15px] text-white w-full max-w-[220px]">{t("header.tagline")}</p>
                </div>
                <div className="flex justify-between gap-[23px] max-lg:gap-[10px]">
                    <button className="duration-300 hover:scale-105 leading-[140%] text-white border-[1px] border-white py-[7px] px-[30px] rounded-[15px] max-md:hidden">{t("header.phone")}</button>
                    <button className="duration-300 hover:scale-105 text-white border-[1px] border-white rounded-full py-[12px] px-[16px] max-md:hidden"><svg width="7" height="14" viewBox="0 0 7 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M5.30243 2.82833H6.48669V0.765198C6.28238 0.737084 5.57971 0.673828 4.76138 0.673828C3.0539 0.673828 1.88423 1.7481 1.88423 3.72256V5.5397H0V7.84612H1.88423V13.6495H4.19438V7.84666H6.0024L6.28941 5.54024H4.19384V3.95126C4.19438 3.28464 4.37383 2.82833 5.30243 2.82833Z" fill="white" />
                    </svg></button>
                    <button className="duration-300 hover:scale-105 text-white border-[1px] border-white rounded-full py-[12px] px-[12px] max-md:hidden"><svg width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M10.5608 0.913083V0.911719H10.4608H4.51148C2.51997 0.911719 0.9 2.53214 0.9 4.52411V10.4751C0.9 12.4669 2.51997 14.0874 4.51148 14.0874H10.4609C12.4523 14.0874 14.0723 12.4669 14.0723 10.4751V4.52411C14.0723 2.56559 12.5063 0.966242 10.5608 0.913083ZM13.1118 10.4751C13.1118 11.9371 11.9225 13.1267 10.4608 13.1267H4.51148C3.04981 13.1267 1.86049 11.9371 1.86049 10.4751V4.52411C1.86049 3.062 3.04981 1.87241 4.51148 1.87241H10.4609C11.9225 1.87241 13.1118 3.06199 13.1118 4.52411V10.4751Z" fill="white" stroke="white" strokeWidth="0.2" />
                        <path d="M7.48645 3.85117C5.47535 3.85117 3.83945 5.48753 3.83945 7.4991C3.83945 9.51067 5.47535 11.147 7.48645 11.147C9.49755 11.147 11.1334 9.51067 11.1334 7.4991C11.1334 5.48753 9.49755 3.85117 7.48645 3.85117ZM7.48645 10.1863C6.00529 10.1863 4.79994 8.98081 4.79994 7.4991C4.79994 6.01749 6.00529 4.81186 7.48645 4.81186C8.96771 4.81186 10.173 6.01748 10.173 7.4991C10.173 8.98082 8.96771 10.1863 7.48645 10.1863Z" fill="white" stroke="white" strokeWidth="0.2" />
                        <path d="M11.1184 2.69141C10.5404 2.69141 10.0703 3.16161 10.0703 3.7395C10.0703 4.31749 10.5404 4.7877 11.1184 4.7877C11.6964 4.7877 12.1666 4.31749 12.1666 3.7395C12.1666 3.16152 11.6964 2.69141 11.1184 2.69141ZM11.1184 4.02711C10.9599 4.02711 10.8308 3.89805 10.8308 3.7395C10.8308 3.58085 10.9599 3.45189 11.1184 3.45189C11.2771 3.45189 11.4061 3.58085 11.4061 3.7395C11.4061 3.89805 11.2771 4.02711 11.1184 4.02711Z" fill="white" />
                    </svg></button>
                    <button className="hidden max-md:block"><svg width="30" height="18" viewBox="0 0 30 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <rect width="30" height="2" fill="white" />
                        <rect y="8" width="30" height="2" fill="white" />
                        <rect y="16" width="30" height="2" fill="white" />
                    </svg></button>
                    <select
                        onChange={handleChangeLanguage}
                        defaultValue={i18n.language}
                        className="bg-transparent text-white border border-white rounded-[10px] py-[6px] px-[10px] cursor-pointer focus:outline-none"
                    >
                        <option value="ru" className="text-black">
                            RU
                        </option>
                        <option value="en" className="text-black">
                            EN
                        </option>
                    </select>
                </div>
            </nav>
        </header>
    );
};

export default memo(Header);