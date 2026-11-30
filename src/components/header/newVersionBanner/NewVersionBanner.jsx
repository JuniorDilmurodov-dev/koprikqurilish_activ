import { useState } from "react";
import { useTranslation } from "react-i18next";
import styled from "styled-components";
import CloseIcon from "@mui/icons-material/Close";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

const NEW_VERSION_URL = "https://koprikqurilish-redesign.vercel.app/";
const STORAGE_KEY = "newVersionBannerClosed";

const NewVersionBanner = () => {
  const { t } = useTranslation();
  const [visible, setVisible] = useState(
    () => sessionStorage.getItem(STORAGE_KEY) !== "1"
  );

  if (!visible) return null;

  const close = () => {
    sessionStorage.setItem(STORAGE_KEY, "1");
    setVisible(false);
  };

  return (
    <Wrapper>
      <div className="banner__content">
        <span className="banner__text">{t("new_version_text")}</span>
        <a
          className="banner__link"
          href={NEW_VERSION_URL}
          target="_blank"
          rel="noopener noreferrer"
        >
          {t("new_version_btn")}
          <ArrowForwardIcon fontSize="small" />
        </a>
      </div>
      <button className="banner__close" onClick={close} aria-label="close">
        <CloseIcon fontSize="small" />
      </button>
    </Wrapper>
  );
};

const Wrapper = styled.div`
  position: relative;
  background: linear-gradient(90deg, #0b3d91, #1565c0);
  color: #fff;
  padding: 8px 48px;
  font-size: 15px;

  .banner__content {
    display: flex;
    align-items: center;
    justify-content: center;
    flex-wrap: wrap;
    gap: 8px 16px;
    text-align: center;
  }

  .banner__link {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 4px 14px;
    border-radius: 20px;
    background: #fff;
    color: #0b3d91;
    font-weight: 600;
    text-decoration: none;
    transition: transform 0.2s;
    &:hover {
      transform: translateX(3px);
    }
  }

  .banner__close {
    position: absolute;
    right: 12px;
    top: 50%;
    transform: translateY(-50%);
    background: transparent;
    border: none;
    color: #fff;
    cursor: pointer;
    display: flex;
    opacity: 0.8;
    &:hover {
      opacity: 1;
    }
  }

  @media (max-width: 576px) {
    font-size: 13px;
    padding: 8px 40px 8px 12px;
  }
`;

export default NewVersionBanner;
