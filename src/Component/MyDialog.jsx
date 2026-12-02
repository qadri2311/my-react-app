import { useEffect, useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  Box,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  FormControlLabel,
  Switch,
  Button,
} from "@mui/material";

function MyDialog(props) {
  const open = props.open;
  const setOpen = props.setOpen;
  const listRole = props.listRole;
  const menuData = props.menuData;
  const roleData = props.roleData;
  const method = props.method;
  const dialogStatus = props.dialogStatus;

  const [selectedRole, setSelectedRole] = useState();

  const handleClose = () => {
    setOpen(false);
  };

  function handleAdd() {
    if (!selectedRole || !menuData) return;

    const newRole = { roleName: selectedRole };

    const updateMenu = {
      ...menuData,
      menuRoles: [...(menuData.menuRoles || []), newRole],
    };

    console.log("add menu role", updateMenu);
    method(menuData.id, updateMenu);
    handleClose();
  }

  function handleUpdate() {
    if (!selectedRole || !menuData || !roleData) return;
    const updateRole = menuData.menuRoles.map((role, _) =>
      role.id === roleData.id ? { ...role, roleName: selectedRole } : role,
    );

    console.log("test", updateRole);

    const updateMenu = {
      ...menuData,
      menuRoles: updateRole,
    };
    console.log("update menu role", updateMenu);
    method(menuData.id, updateMenu);
    handleClose();
  }

  function handleDelete() {
    if (!menuData || !roleData) return;
    const deleteRoles = menuData.menuRoles.filter(
      (role) => role.id !== roleData.id,
    );

    const updateMenu = {
      ...menuData,
      menuRoles: deleteRoles,
    };
    console.log("delete menu role", updateMenu);
    method(menuData.id, updateMenu);
    handleClose();
  }

  function handleSelectRole(event) {
    setSelectedRole(event.target.value);
  }

  return (
    <div>
      <Dialog fullWidth="true" maxWidth="sm" open={open} onClose={handleClose}>
        <DialogTitle>Role</DialogTitle>
        <DialogContent>
          <DialogContentText>add new user u want to add</DialogContentText>
          <Box
            noValidate
            component="form"
            sx={{
              display: "flex",
              flexDirection: "column",
              m: "auto",
              width: "fit-content",
            }}
          >
            {dialogStatus !== "Delete" && (
              <FormControl sx={{ mt: 2, minWidth: 120 }}>
                <InputLabel htmlFor="max-width">role</InputLabel>
                <Select
                  autoFocus
                  value={selectedRole ? selectedRole : "false"}
                  onChange={handleSelectRole}
                  label="role"
                  inputProps={{
                    name: "max-width",
                    id: "max-width",
                  }}
                >
                  <MenuItem value={false}>false</MenuItem>
                  {listRole.map((value, key) => (
                    <MenuItem key={key} value={value}>
                      {value}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            )}
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>Close</Button>
        </DialogActions>
        <DialogActions>
          {dialogStatus === "Add" && (
            <Button onClick={handleAdd}>{dialogStatus}</Button>
          )}
          {dialogStatus === "Update" && (
            <Button onClick={handleUpdate}>{dialogStatus}</Button>
          )}
          {dialogStatus === "Delete" && (
            <Button onClick={handleDelete}>{dialogStatus}</Button>
          )}
        </DialogActions>
      </Dialog>
    </div>
  );
}

export default MyDialog;
