import React, { useState } from 'react';
import PropTypes from 'prop-types';
import './navbar.css';
import { Button } from './Button';
import logos from './assets/logo.png';
import { FaRegSun } from "react-icons/fa";
import { FaRegMoon } from "react-icons/fa";


export const Navbar = ({
    user = null,
    backgroundColor = null,
    light = true,
    label,
    logo = true,
    navlinks,
    onLogin,
    onLogout,
    ...props
}) => {
    const mode = light ? 'navbar--light' : 'navbar--dark';

    return (
        <nav className={`navbar ${mode}`} style={{ ...(backgroundColor && { backgroundColor }) }} {...props}>
            <div className="navbar__left">
                {logo ?
                    <>
                    <img src={logos} alt="Logo" className="navbar__logo" /><h1 className="navbar__title">{label}</h1></>

                    :
                    <h1 className="navbar__title">{label}</h1>

                }
            </div>
            <div className="navbar__navlinks">
                {navlinks.map((value, index) => (
                    <a
                        href={value.links}
                        key={index}
                        className="navbar__link"
                    >
                        {value.value}
                    </a>
                ))}
            </div>
            <div className="navbar__right">
                {user ? (
                    <>
                        <span className="navbar__user"><b>{user.name}</b></span>
                        <Button primary={true} size='small' label="Logout" onClick={onLogout} />
                    </>
                ) : (
                    <Button primary={true} size='small' label="Login" onClick={onLogin} />
                )}
                <Button
                    size='small'
                    primary={false}
                    onClick={() => { }}
                    label={light ? <FaRegSun /> : <FaRegMoon />}
                />
            </div>
        </nav>
    );
};

Navbar.propTypes = {
    user: PropTypes.shape({
        name: PropTypes.string.isRequired,
    }),
    light: PropTypes.bool,
    label: PropTypes.string.isRequired,
    navlinks: PropTypes.arrayOf(PropTypes.shape({
        value: PropTypes.string.isRequired,
        links: PropTypes.string.isRequired
    })).isRequired,
    logo: PropTypes.bool,
    backgroundColor: PropTypes.string,
    onLogin: PropTypes.func.isRequired,
    onLogout: PropTypes.func.isRequired,
};