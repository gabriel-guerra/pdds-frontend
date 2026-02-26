import XIcon from "@mui/icons-material/X";
import FacebookIcon from "@mui/icons-material/Facebook";
import InstagramIcon from "@mui/icons-material/Instagram";
import YouTubeIcon from "@mui/icons-material/YouTube";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import { useEffect, useState } from "react";
import BackToTop from "./BackToTop";

export default function Footer(props) {
  const [size, setSize] = useState(2);

  useEffect(() => {
    function handleResize() {
      const width = window.innerWidth;

      if (width < 768) {
        setSize(4);
      } else {
        setSize(2);
      }
    }
    handleResize();
    window.addEventListener("resize", handleResize);
  }, []);

  return (
    <div className="footerContainer">
      <BackToTop />
      <Box className="footerBox">
        <Grid container spacing={4} justifyContent="center">
          <Grid className="flexCenter" size={size}>
            <div>
              <div className="footerGridHeading">About us</div>
              <div className="hoverLink">Company</div>
              <div className="hoverLink">Careers</div>
              <div className="hoverLink">Community</div>
              <div className="hoverLink">Accessibility</div>
            </div>
          </Grid>
          <Grid className="flexCenter" size={size}>
            <div>
              <div className="footerGridHeading">Payment</div>
              <div className="hoverLink">Methods</div>
              <div className="hoverLink">Pdds points</div>
              <div className="hoverLink">Documents</div>
              <div className="hoverLink">Credit</div>
            </div>
          </Grid>
          <Grid className="flexCenter" size={size}>
            <div>
              <div className="footerGridHeading">Need Help?</div>
              <div className="hoverLink">FAQ</div>
              <div className="hoverLink">Help center</div>
              <div className="hoverLink">Contact us</div>
              <div className="hoverLink">Forums</div>
            </div>
          </Grid>
        </Grid>
      </Box>
      <div className="flexCenter footerInfoContainer marginAtBottom">
        <span style={{ marginRight: "2%" }}>Follow us on social media</span>
        <XIcon className="socials cursorPointer" />
        <FacebookIcon className="socials cursorPointer" />
        <InstagramIcon className="socials cursorPointer" />
        <YouTubeIcon className="socials cursorPointer" />
        <LinkedInIcon className="socials cursorPointer" />
      </div>
      <div style={{ border: "1px solid", borderColor: "gray" }}></div>
      <div className="flexCenter footerInfoContainer smallFont">
        <span className="hoverLink">Terms of Service</span>{" "}
        <span>&nbsp; | &nbsp;</span>
        <span className="hoverLink">Privacy Notice</span>
        <span>&nbsp; | &nbsp;</span>
        <span className="hoverLink">Conditions of Use</span>
      </div>
      <div
        className="flexCenter  smallFont marginAtBottom"
        style={{
          marginTop: "5px",
        }}
      >
        © 2025-{new Date().getFullYear()}, Pdds Imaginary Inc. All Rights Not
        Reserved.
      </div>
    </div>
  );
}
