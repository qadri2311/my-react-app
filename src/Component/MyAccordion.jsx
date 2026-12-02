import {
  AccordionDetails,
  AccordionSummary,
  Accordion,
  Typography,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import MyList from "./MyList";
import { useState } from "react";

function MyAccordion(props) {
  const listMenu = props.listMenu;
  const setOpenDialog = props.setOpenDialog;
  const setSelectedMenuData = props.setSelectedMenuData;
  const setSelectedRoleData = props.setSelectedRoleData;
  const setDialogStatus = props.setDialogStatus;

  function handleOpenDialog(menu, dialogStatus) {
    setSelectedMenuData(menu);
    setOpenDialog(true);
    setDialogStatus(dialogStatus);
  }

  function handleOpenDialogUpdate(menu, role, dialogStatus) {
    setSelectedMenuData(menu);
    setSelectedRoleData(role);
    setOpenDialog(true);
    setDialogStatus(dialogStatus);
  }

  function handleOpenDialogDelete(menu, role, dialogStatus) {
    setSelectedMenuData(menu);
    setSelectedRoleData(role);
    setOpenDialog(true);
    setDialogStatus(dialogStatus);
  }

  return (
    <div>
      {listMenu.map((value, key) => (
        <Accordion key={key}>
          <AccordionSummary
            expandIcon={<ExpandMoreIcon />}
            aria-controls={`${key}-panel1-content`}
            id={`${key}-panel1-header`}
          >
            <Typography component="span">{value.name}</Typography>
          </AccordionSummary>
          <AccordionDetails>
            <Typography>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              Suspendisse malesuada lacus ex, sit amet blandit leo lobortis
              eget.
            </Typography>
            <MyList
              values={value.menuRoles}
              menuData={value}
              setOpen={handleOpenDialog}
              setOpenUpdate={handleOpenDialogUpdate}
              setOpenDelete={handleOpenDialogDelete}
            />
          </AccordionDetails>
        </Accordion>
      ))}
    </div>
  );
}

export default MyAccordion;
