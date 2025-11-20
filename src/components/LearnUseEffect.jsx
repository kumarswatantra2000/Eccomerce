import axios from "axios";
import { useEffect, useState } from "react";

const LearnUseEffect = () => {

    const [count, setCount] = useState(0);
    const [name, setName] = useState('');
    const [clock, setClock] = useState(new Date());

    // useEffect(() => {
    //     console.log("component mounted!");
    // }, []); // will run only 1 time

    // useEffect(() => {
    //     console.log("count=" + count);
    // }, [count]); // will run when count is updated

    // useEffect(() => {
    //     console.log("count=" + count+"  Name="+name);
    // }, [count,name]); // will run when count,name is updated

    // useEffect(() => {
    // console.log("component re-rendered");
    // }); // will run on every change in state or props

    // useEffect(() => {
    //     const clockId = setInterval(() => {
    //         const now = new Date();
    //         console.log(now);
    //         setClock(now);
    //     }, 1000);

    //     return () => { // clean-up function
    //         console.log("component unmounted!");
    //         clearInterval(clockId);
    //     }
    // }, []);

    const getAllProducts = async () => {
        try {
            const response = await axios.get(import.meta.env.VITE_API_URL);
            console.log(response);
            const products = await response.data;
            console.log(products);

        } catch (error) {
            console.log(error);
        }
    }
    useEffect(() => {
        getAllProducts();
    }, []);


    return (
        <div className='my-12 mx-52'>
            <h1 className="text-3xl">{clock.toString()}</h1>

            {/* <h1 className="text-3xl">Count : {count}   Name : {name}</h1>
            Enter ur name : <input type="text" className="border-2 border-amber-600"
                onChange={(e) => setName(e.target.value)} /> <br />
            <button className="btn btn-primary" onClick={() => setCount(count + 1)}>increment</button> */}
        </div>
    )
}

export default LearnUseEffect