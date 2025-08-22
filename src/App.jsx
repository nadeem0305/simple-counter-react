import { useState } from "react";

const App = () => {
    const [count, setCount] = useState(0);

    return (
        <div className="flex flex-col justify-center items-center h-screen gap-8 bg-slate-500">
            <h1 className="text-8xl">{count}</h1>
            <div className="flex gap-3">
                <button className="bg-lime-300 px-4 py-4 hover:bg-lime-800 hover:text-lime-300 rounded-md cursor-pointer text-lime-800 text-2xl font-semibold w-[100px]" onClick={() => setCount(count + 1)}>+</button>
                <button className="bg-lime-300 px-4 py-4 hover:bg-lime-800 hover:text-lime-300 rounded-md cursor-pointer text-lime-800 text-2xl font-semibold w-[100px]" onClick={() => setCount(0)}>Reset</button>
                <button className="bg-lime-300 px-4 py-4 hover:bg-lime-800 hover:text-lime-300 rounded-md cursor-pointer text-lime-800 text-2xl font-semibold w-[100px]" onClick={() => setCount(count - 1)}>-</button>
            </div>
        </div>
    );
};

export default App