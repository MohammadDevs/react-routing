import React from 'react';
const navLinks = [
  { id: 1, name: "Home", path: "/" },
  { id: 2, name: "About", path: "/about" },
  { id: 3, name: "Services", path: "/services" },
  { id: 4, name: "Blog", path: "/blog" },
  { id: 5, name: "Contact", path: "/contact" },
];
const Navbar = () => {
    return (
        <nav>
            <ul className='flex'>
                {
                    navLinks.map(link => <li className='mr-10'><a href={link.path}>{link.name}</a></li>)
                }
            </ul>
        </nav>
    );
};

export default Navbar;