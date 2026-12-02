import { Breadcrumbs, Link, Typography } from "@mui/material";

function Breadcrumb(props) {
  const firstWord = props.firstWord;
  const secondWord = props.secondWord;
  return (
    <Breadcrumbs aria-label="breadcrumb">
      <Link underline="hover" color="inherit" href="/">
        {firstWord}
      </Link>
      <Typography sx={{ color: "text.primary" }}>{secondWord}</Typography>
    </Breadcrumbs>
  );
}

export default Breadcrumb;
