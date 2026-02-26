import { styled } from "@mui/material/styles";
import Box from "@mui/material/Box";
import Paper from "@mui/material/Paper";
import Grid from "@mui/material/Grid";
import ProductsGridItem from "./ProductsGridItem";

const Item = styled(Paper)(({ theme }) => ({
  backgroundColor: "#fff",
  ...theme.typography.body2,
  padding: theme.spacing(2),
  textAlign: "center",
  color: (theme.vars ?? theme).palette.text.secondary,
  ...theme.applyStyles("dark", {
    backgroundColor: "#1A2027",
  }),
}));

export default function ProductsGrid(props) {
  const MAX_ITEMS = 16;
  const products = props.elements.filter((item, index) => index < MAX_ITEMS);

  return (
    <Box className="productsGridContainer">
      <Grid
        container
        spacing={{ xs: 2, sm: 2, md: 4 }}
        columns={{ xs: 1, sm: 8, md: 16 }}
        justifyContent="center"
      >
        {products.map((element) => {
          return (
            <Grid key={element.id} size={{ xs: 2, sm: 4, md: 4 }}>
              <Item>
                <ProductsGridItem element={element} />
              </Item>
            </Grid>
          );
        })}
      </Grid>
    </Box>
  );
}
