function Sidebar() {
    return (
        <aside className="bg-gray-800 w-min h-screen text-white p-5">
            <h2 className="text-xl p-2 font-bold">Mairap</h2>
            <nav>
                <ul className="flex flex-col gap-2">
                    <li> DashBoard </li>
                    <li> Top Tracks </li>
                </ul>
            </nav>
        </aside>
    )
}

export default Sidebar