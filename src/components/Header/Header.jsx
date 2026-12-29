import { useState } from "react";
import { Container } from "../Common/Common.styled";
import {
  StyledHeader,
  HeaderBlock,
  Logo,
  LogoDark,
  Nav,
  Button,
  Link,
  User,
  PopUserSet,
  PopupName,
  PopupMail,
  PopupTheme,
  Checkbox,
  ExitButton,
} from "./Header.styled";

function Header() {
  const [isOpen, setIsOpen] = useState(false);

  function togglePopup() {
    if (isOpen === false) {
      setIsOpen(true); // было закрыто → открываем
    } else {
      setIsOpen(false); // было открыто → закрываем
    }
  }

  return (
    <StyledHeader>
      <Container>
        <HeaderBlock>
          <Logo>
            <a href="" target="_self">
              <img src="/images/logo.png" alt="logo" />
            </a>
          </Logo>
          <LogoDark>
            <a href="" target="_self">
              <img src="/images/logo_dark.png" alt="logo" />
            </a>
          </LogoDark>
          <Nav>
            <Button id="btnMainNew">
              <Link href="#popNewCard">Создать новую задачу</Link>
            </Button>
            <User onClick={togglePopup}>Ivan Ivanov</User>
            {isOpen && (
              <PopUserSet>
                <PopupName>Ivan Ivanov</PopupName>
                <PopupMail>ivan.ivanov@gmail.com</PopupMail>
                <PopupTheme>
                  <p>Темная тема</p>
                  <Checkbox type="checkbox" name="checkbox" />
                </PopupTheme>
                <ExitButton type="button">
                  <a href="#popExit">Выйти</a>
                </ExitButton>
              </PopUserSet>
            )}
          </Nav>
        </HeaderBlock>
      </Container>
    </StyledHeader>
  );
}

export default Header;