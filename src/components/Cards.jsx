function Cards(props) {
    return (
        <div className="flex flex-col m-8 bg-gray-200 p-4 rounded-lg shadow-lg">
            <h2 className="text-xs mb-0">{props.company}</h2>
            <h1 className="text-xl font-bold mb-1">{props.title}</h1>
            <p className="text-md mb-2 ">{props.content}</p>
            <h3 className="text-xs mb-0 text-purple-600">{props.salary}</h3>
            <h3 className="text-xs">{props.location}</h3>
        </div>
    )
}
export default Cards;

