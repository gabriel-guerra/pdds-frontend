import Header from "../components/Header";

export default function SearchPage(props) {
  return (
    <div>
      <Header
        toggleLoginMenu={props.toggleLoginMenu}
        isLogin={props.isLogin}
        setIsLogin={props.setIsLogin}
      />
      {/* <FilterSection/> */}
      {/* <ProductList/> */}
      {/* <Footer/> */}
    </div>
  );
}
