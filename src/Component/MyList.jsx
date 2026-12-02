import { IconButton, List, ListItem, ListItemText } from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import AddIcon from "@mui/icons-material/Add";

function MyList(props) {
  const values = props.values;
  const setOpen = props.setOpen;
  const setOpenUpdate = props.setOpenUpdate;
  const setOpenDelete = props.setOpenDelete;
  const menuData = props.menuData;

  return (
    <List sx={{ width: "100%", maxWidth: 360, bgcolor: "background.paper" }}>
      {values.map((value, key) => (
        <ListItem
          key={key}
          secondaryAction={
            <div>
              <IconButton
                onClick={() => setOpenUpdate(menuData, value, "Update")}
                aria-label="edit"
              >
                <EditIcon />
              </IconButton>
              <IconButton
                onClick={() => setOpenDelete(menuData, value, "Delete")}
                aria-label="delete"
              >
                <DeleteIcon />
              </IconButton>
            </div>
          }
        >
          <ListItemText primary={value.roleName} />
        </ListItem>
      ))}

      <IconButton onClick={() => setOpen(menuData, "Add")} aria-label="delete">
        <AddIcon />
      </IconButton>
    </List>
  );
}

export default MyList;
