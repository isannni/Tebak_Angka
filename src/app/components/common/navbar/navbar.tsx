import Link from "next/link";
import { 
  NavbarStyled, 
  NavbarContainer, 
  LogoStyled, 
  MenuStyled, 
  ButtonStyled 
} from "./navbar.style";

export default function Navbar(){
    return(
        <NavbarStyled>
            <NavbarContainer>
                <LogoStyled>
                    D
                </LogoStyled>
                
                <MenuStyled>
                    <li>
                        <Link href="/about">About Me</Link>
                    </li>
                    <li>
                        <Link href="/services">Services</Link>
                    </li>
                    <li>
                        <Link href="/support">Support</Link>
                    </li>
                    <li>
                        <Link href="/learning">Learning</Link>
                    </li>
                </MenuStyled>
                
                <ButtonStyled>
                    Let's Connect
                </ButtonStyled>
            </NavbarContainer>
        </NavbarStyled>
    )
}