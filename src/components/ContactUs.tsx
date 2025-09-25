import { memo } from "react";
import { useTranslation } from "react-i18next";
import photo from "../assets/Rectangle 20.png";

const ContactUs = () => {
    const { t } = useTranslation();

    return (
        <section className="mb-[150px]">
            <div className="container">
                <h2 className="text-[38px] leading-[110%] mb-[15px] flex justify-end mx-xl: text-center">
                    {t("contact.title")}
                </h2>
                <div className="flex gap-[82px] items-center max-xl:flex-col-reverse">
                    <div className="w-[40%] max-xl:w-full">
                        <p className="leading-[140%] text-[18px] mb-[20px]">
                            {t("contact.text1")}
                        </p>
                        <p className="leading-[140%] text-[18px] mb-[20px]">
                            {t("contact.text2")}
                        </p>
                        <div className="bg-indigo-500 p-[10px] rounded-lg">
                            <p className="text-white leading-[140%] text-[18px]">
                                {t("contact.bonus")}
                            </p>
                        </div>
                    </div>
                    <div>
                        <img src={photo} alt="contact" />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default memo(ContactUs);
