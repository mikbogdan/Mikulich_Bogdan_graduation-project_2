import { Button } from "@mui/material";
import styles from "./style.module.scss";
import { useSelector } from "react-redux";
import { isAuthSelector } from "../../app/isAuthSlice";
import { useState } from "react";
import { initialTab } from "../../services/TabsStorage";

const TabsButtons = ({
  onTabChange,
}: {
  onTabChange: (tab: "all" | "favorites") => void;
}) => {
  const isAuth = useSelector(isAuthSelector);
  const initialTabValue = initialTab.load();

  const [activeTab, setActiveTab] = useState<"all" | "favorites">(
    initialTabValue === "favorites" ? "favorites" : "all",
  );

  const handleTabClick = (tab: "all" | "favorites") => {
    setActiveTab(tab);
    onTabChange(tab);
  };

  return (
    <>
      {isAuth && (
        <div className={styles.container}>
          <Button
            sx={{
              ...(activeTab === "all" && {
                backgroundColor: "var(--primary-light)",
                color: "var(--primary-contrast)",
                "&:hover": {
                  backgroundColor: "var(--primary)",
                  color: "var(--primary-contrast)",
                },
              }),

              ...(activeTab !== "all" && {
                color: "var(--text)",
                "&:hover": {
                  color: "var(--primary-contrast)",
                  backgroundColor: "var(--text-secondary)",
                },
              }),
              mr: 1,
            }}
            variant={activeTab === "all" ? "contained" : "text"}
            onClick={() => handleTabClick("all")}
          >
            Все
          </Button>
          <Button
            sx={{
              ...(activeTab === "favorites" && {
                backgroundColor: "var(--primary-light)",
                color: "var(--primary-contrast)",
                "&:hover": {
                  backgroundColor: "var(--primary)",
                  color: "var(--primary-contrast)",
                },
              }),

              ...(activeTab !== "favorites" && {
                color: "var(--text)",
                "&:hover": {
                  color: "var(--primary-contrast)",
                  backgroundColor: "var(--text-secondary)",
                },
              }),
            }}
            variant={activeTab === "favorites" ? "contained" : "text"}
            onClick={() => handleTabClick("favorites")}
          >
            Любимые
          </Button>
        </div>
      )}
    </>
  );
};

export default TabsButtons;
