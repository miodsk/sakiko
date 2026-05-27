import {NavLink, Outlet} from 'react-router'

export default function RootLayout() {
    return (
        <div className="min-h-screen bg-gray-50">
            <nav className="bg-white shadow-sm border-b border-gray-200">
                <div className="max-w-4xl mx-auto px-4 py-3 flex gap-6">
                    <NavLink to="/" end
                             className={({isActive}) => isActive ? 'text-blue-600 font-semibold' : 'text-gray-600 hover:text-gray-900'}>
                        Home
                    </NavLink>
                    <NavLink to="/about"
                             className={({isActive}) => isActive ? 'text-blue-600 font-semibold' : 'text-gray-600 hover:text-gray-900'}>
                        About
                    </NavLink>
                </div>
            </nav>
            <main className="max-w-4xl mx-auto">
                <Outlet/>
            </main>
        </div>
    )
}
