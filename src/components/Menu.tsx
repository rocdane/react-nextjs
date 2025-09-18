import {
    Home,
    User,
    Cog,
    HelpCircle,
} from 'lucide-react';

import Link from 'next/link';

const menuItems = [
    {
        title: 'Menu',
        items: [
            { name: 'Home', link: '/', icon: <Home /> },
            { name: 'User', link: '/users', icon: <User /> },
        ]
    },
    {
        title:'Others',
        items: [
            { name: 'Settings', link: '/settings', icon: <Cog /> },
            { name: 'Help', link: '/help', icon: <HelpCircle /> },
        ]
    }
]

const Menu = () => {
    return ( 
        <div className="mt-4 text-sm">
            {menuItems.map((i) => (
                <div key={i.title} className="flex flex-col gap-2 mb-4">
                    <span className="hidden lg:block text-gray-400 font-light my-4">{i.title}</span>
                    {i.items.map((item) => (
                        <Link href={item.link} key={item.name} className="flex items-center justify-center lg:justify-start gap-4 text-gray-500 py-2 hover:bg-amber-100">
                            {item.icon}
                            <span className="hidden lg:block text-gray-400 font-light my-4">{item.name}</span>
                        </Link>
                    ))} 
                </div>
            ))}
        </div>
    )
}

export default Menu