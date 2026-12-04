function Header({title, description}) {
    return (
        <header className="flex flex-col gap-2 items-center ">
            <h1 className="text-4xl font-medium text-sky-500">{title}</h1>
            <p className = "text-2xl font-medium text-blue-600 "> {description} </p>
        </header>
    )
}

export default Header;