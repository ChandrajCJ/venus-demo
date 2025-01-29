import { fn } from '@storybook/test';

import { Navbar } from './Navbar';

export default {
    title: 'Navbar',
    component: Navbar,
    tags: ['autodocs'],
    parameters: {
        layout: 'fullscreen',
    },
    args: {
        label: "Contentstack",
        
        navlinks: [
            {
                value: "Home",
                links: '/home'
            },
            {
                value: "Contact",
                links: '/contact'
            },
            {
                value: "About",
                links: '/about'
            }
        ],
        logo: true,
        onLogin: fn(),
        onLogout: fn(),
    },
    argTypes: {
        backgroundColor: { control: 'color' },

    }
};





export const NavbarLight = {
    args: {
        label: "Contentstack",
        navlinks:[{
            "value": "Home",
            "links": "/home"
        }, {
            "value": "Contact",
            "links": "/contact"
        }, {
            "value": "About",
            "links": "/about"
        }],
        user:{
            "name": "CJ"
        },
        light:true
    }
};

export const NavbarDark = {
    args: {
        label: "Contentstack",
        navlinks:[{
            "value": "Home",
            "links": "/home"
        }, {
            "value": "Contact",
            "links": "/contact"
        }, {
            "value": "About",
            "links": "/about"
        }],
        user:{
            "name": "CJ"
        },
        light:false
    }
};

export const LoggedIn = {
    args: {
        user: {
            name: "CJ"
        }
    }
}

export const LoggedOut = {

};

export const NavbarWithoutLogo = {
    args: {
        label: "Contentstack",
        navlinks:[{
            "value": "Home",
            "links": "/home"
        }, {
            "value": "Contact",
            "links": "/contact"
        }, {
            "value": "About",
            "links": "/about"
        }],
        logo:false,
        user:{
            "name": "CJ"
        },
        light:false
    }
};

