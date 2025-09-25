import { memo } from "react";
import { useTranslation } from "react-i18next";
import bg from "../assets/hero.svg";
import Header from "./Header";

const Hero = () => {
    const { t } = useTranslation();

    return (
        <>
            <Header />
            <section
                style={{ backgroundImage: `url(${bg})` }}
                className="relative bg-cover bg-center min-h-screen flex items-center max-md:bg-[url('../assets/hero_media.svg')]"
            >
                <div className="container">
                    <div className="mt-[239px] w-full max-w-[560px] mb-[309px] max-lg:mb-[225px] max-sm:mb-[125px]">
                        <h2 className="text-[45px] mb-[30px] max-lg:text-[40px] text-white max-sm:text-[30px]">
                            {t("hero.title")}
                        </h2>
                        <p className="leading-[110%] text-[24px] mb-[65px] max-lg:text-[20px] text-white max-sm:text-[20px]">
                            {t("hero.subtitle")}
                        </p>
                        <div className="flex gap-[20px] max-lg:gap-[15px] max-md:flex-col">
                            <button className="duration-300 hover:scale-105 hover:bg-black hover:text-white text-[18px] leading-[140%] py-[23px] px-[47px] rounded-[40px] bg-white max-md:max-w-[300px]">
                                {t("hero.portfolioBtn")}
                            </button>
                            <button className="duration-300 hover:scale-105 hover:bg-black hover:text-white text-[18px] leading-[140%] py-[23px] px-[47px] rounded-[40px] bg-white max-md:max-w-[300px]">
                                {t("hero.requestBtn")}
                            </button>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
};

export default memo(Hero);
