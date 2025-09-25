import { memo } from 'react';
import photo from "../assets/Rectangle 7.png"
import { useTranslation } from 'react-i18next';

const Product = () => {
    const { t } = useTranslation()

    return (
        <section className="mb-[150px]">
            <div className="container">
                <h2 className="text-[38px] leading-[110%] mt-[70px] mb-[15px]">{t("product.title")}</h2>
                <div className="flex gap-[30px] max-md:flex-col">
                    <div>
                        <img src={photo} alt=""/>
                    </div>
                    <div className="w-[50%] max-md:w-[100%]">
                        <p className="text-[18px] leading-[140%] mb-[20px]">{t("product.text")}</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default memo(Product);