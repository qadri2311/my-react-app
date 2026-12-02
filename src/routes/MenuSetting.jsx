import Paper from "@mui/material/Paper";
import Breadcrumb from "../Component/Breadcrumb";
import MyAccordion from "../Component/MyAccordion";
import MyDialog from "../Component/MyDialog";
import App from "../App";
import { useContext, useEffect, useState } from "react";
import { AuthContext } from "react-oauth2-code-pkce";

function MenuSetting() {
  const [listMenu, setListMenu] = useState([]);
  const [listRole, setListRole] = useState([]);
  const { token } = useContext(AuthContext);
  const [openDialog, setOpenDialog] = useState(false);
  const [selectedRoleData, setSelectedRoleData] = useState(null);
  const [selectedMenuData, setSelectedMenuData] = useState(null);
  const [dialogStatus, setDialogStatus] = useState();

  const fetchAllMenu = async () => {
    if (!token) return; // Don't fetch if token isn't ready yet

    try {
      const response = await fetch("http://localhost:8081/api/v1/menu/", {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });

      if (response.ok) {
        const data = await response.json();
        console.log("Fetched all menu data from API:", data); // Check the exact object keys here
        setListMenu(Array.isArray(data) ? data : []);
      } else {
        console.error("API failed with status:", response.status);
      }
    } catch (error) {
      console.warn("API ERROR : ", error);
      setListMenu([]);
    }
  };

  const fetchAllRole = async () => {
    if (!token) return; // Don't fetch if token isn't ready yet

    try {
      const response = await fetch(
        "http://localhost:8081/api/v1/keycloak/realm-role/names",
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        },
      );

      if (response.ok) {
        const data = await response.json();
        console.log("Fetched all Role data from API:", data); // Check the exact object keys here
        setListRole(Array.isArray(data) ? data : []);
      } else {
        console.error("API failed with status:", response.status);
      }
    } catch (error) {
      console.warn("API ERROR : ", error);
      setListRole([]);
    }
  };

  const updateMenuById = async (menuId, requestBody) => {
    if (!token) return; // Don't fetch if token isn't ready yet

    try {
      const response = await fetch(
        `http://localhost:8081/api/v1/menu/${menuId}`,
        {
          method: "PUT",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify(requestBody),
        },
      );

      if (response.ok) {
        const data = await response.json();
        console.log("bupdate menu by id from API:", data); // Check the exact object keys here
        fetchAllMenu();
      } else {
        console.error("API failed with status:", response.status);
      }
    } catch (error) {
      console.warn("API ERROR : ", error);
    }
  };

  useEffect(() => {
    fetchAllMenu();
    fetchAllRole();
  }, [token]);

  return (
    <Paper sx={{ flex: 1, p: 2, overflow: "auto" }}>
      <Breadcrumb firstWord="learning" secondWord="menu-setting" />
      <MyAccordion
        listMenu={listMenu}
        listRole={listRole}
        setOpenDialog={setOpenDialog}
        setDialogStatus={setDialogStatus}
        setSelectedMenuData={setSelectedMenuData}
        setSelectedRoleData={setSelectedRoleData}
      />
      <MyDialog
        open={openDialog}
        setOpen={setOpenDialog}
        listRole={listRole}
        menuData={selectedMenuData}
        roleData={selectedRoleData}
        method={updateMenuById}
        dialogStatus={dialogStatus}
      />
      <div className="menu-setting">test1</div>
    </Paper>
  );
}

export default MenuSetting;
