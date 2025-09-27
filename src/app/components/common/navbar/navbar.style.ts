"use client";
import styled from "styled-components";

export const NavbarStyled = styled.nav`
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 20px 40px;
  background-color: #ffffff;
  min-height: 80px;
`;

export const NavbarContainer = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  background-color: #1a1a1a;
  border-radius: 50px;
  padding: 12px 20px;
  max-width: 800px;
  width: 100%;
`;

export const LogoStyled = styled.div`
  background-color: white;
  color: #1a1a1a;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
  font-size: 18px;
`;

export const MenuStyled = styled.ul`
  list-style: none;
  display: flex;
  gap: 30px;
  margin: 0;
  padding: 0;
  align-items: center;

  li {
    cursor: pointer;
    transition: 0.3s ease;

    a {
      text-decoration: none;
      color: #ffffff;
      font-weight: 400;
      font-size: 14px;
      transition: all 0.3s ease;

      }
    }
    }
  }
`;

export const ButtonStyled = styled.button`
  background-color: transparent;
  color: white;
  border: 1px solid #333;
  padding: 10px 20px;
  border-radius: 25px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 8px;

  &:hover {
    background-color: rgba(255, 255, 255, 0.1);
    border-color: #7ee3f2;
    color: #7ee3f2;
  }

  }
`;