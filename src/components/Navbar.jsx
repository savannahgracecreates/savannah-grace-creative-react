import { useState } from "react";
import { Container, Navbar as BootstrapNavbar, Nav, NavDropdown } from "react-bootstrap";
import { NavLink, useLocation } from "react-router-dom";

export default function Navbar() {
  const [expanded, setExpanded] = useState(false);
  const { pathname } = useLocation();
  const closeMenu = () => setExpanded(false);

  return (
    <BootstrapNavbar expand="lg" bg="light" fixed="top" expanded={expanded}
      onToggle={setExpanded} collapseOnSelect>
      <Container>
        <BootstrapNavbar.Brand as={NavLink} to="/" onClick={closeMenu} title="Homepage">
          <img src="/images/savannah-grace-creative-logo-orange.svg"
            className="nav-bar-logo logo" alt="Savannah Grace Creative" />
        </BootstrapNavbar.Brand>
        <BootstrapNavbar.Toggle aria-controls="navbarNav" aria-expanded={expanded} />
        <BootstrapNavbar.Collapse id="navbarNav">
          <Nav as="ul">
            <Nav.Item as="li"><Nav.Link as={NavLink} to="/" end onClick={closeMenu}>Home</Nav.Link></Nav.Item>
            <Nav.Item as="li"><Nav.Link as={NavLink} to="/about" onClick={closeMenu}>About</Nav.Link></Nav.Item>
            <Nav.Item as="li"><Nav.Link as={NavLink} to="/content" onClick={closeMenu}>Content</Nav.Link></Nav.Item>
            <NavDropdown as="li" title="Design" id="design-dropdown"
              active={pathname === "/design" || pathname.startsWith("/design/")}>
              <NavDropdown.Item as={NavLink} to="/design" end onClick={closeMenu}>
                Design Portfolio
              </NavDropdown.Item>
              <NavDropdown.Divider />
              <NavDropdown.Item as={NavLink} to="/design/clover-cat-cafe" onClick={closeMenu}>
                Clover Cat Cafe
              </NavDropdown.Item>
              <NavDropdown.Divider />
              <NavDropdown.Item as={NavLink} to="/design/cooper-river-design" onClick={closeMenu}>
                50th CRBR Design
              </NavDropdown.Item>
            </NavDropdown>
            <Nav.Item as="li"><Nav.Link as={NavLink} to="/development" onClick={closeMenu}>Development</Nav.Link></Nav.Item>
            <Nav.Item as="li"><Nav.Link as={NavLink} to="/art" onClick={closeMenu}>Fine Art</Nav.Link></Nav.Item>
            <Nav.Item as="li"><Nav.Link as={NavLink} to="/contact" onClick={closeMenu}>Contact</Nav.Link></Nav.Item>
          </Nav>
        </BootstrapNavbar.Collapse>
      </Container>
    </BootstrapNavbar>
  );
}
