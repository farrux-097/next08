import { memo } from "react";
import { useTranslation } from "react-i18next";

const AboutUs = () => {
    const { t } = useTranslation();

    return (
        <section className="mb-[140px]">
            <div className="container">
                <h2 className="text-[45px] leading-[100%] mb-[60px] max-md:text-[30px]">
                    {t("about.title")}
                </h2>
                <div className="flex justify-between gap-3 max-md:flex-col max-md:gap-[40px]">
                    <div className="flex">
                        <p className="text-[45px] leading-[100%] mt-[-30px]">1</p>
                        <p>{t("about.items.1")}</p>
                    </div>
                    <div className="flex">
                        <p className="text-[45px] leading-[100%] mt-[-30px]">2</p>
                        <p>{t("about.items.2")}</p>
                    </div>
                    <div className="flex">
                        <p className="text-[45px] leading-[100%] mt-[-30px]">3</p>
                        <p>{t("about.items.3")}</p>
                    </div>
                    <div className="flex">
                        <p className="text-[45px] leading-[100%] mt-[-30px]">4</p>
                        <p>{t("about.items.4")}</p>
                    </div>
                    <div className="flex">
                        <p className="text-[45px] leading-[100%] mt-[-30px]">5</p>
                        <p>{t("about.items.5")}</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default memo(AboutUs);
