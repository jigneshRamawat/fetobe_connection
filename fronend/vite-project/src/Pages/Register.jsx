import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";


function Register() {

    const navigate = useNavigate();

    const [registerData, setRegisterData] = useState({
        name: "",
        email: "",
        password: ""
    });

    const [showPassword, setShowPassword] = useState(false);

    const handleChange = (e) => {
      
        setRegisterData({
            ...registerData,
            [e.target.name]: e.target.value, 
        });
    }

    const handleRegistersubmit = async(e)=>{
        e.preventDefault();
        try{
            const res = await axios.post("http://localhost:3000/api/auth/register", registerData);
            console.log("register response:", res);

            localStorage.setItem('token', res.data.token);
            console.log("token",res.data.token);

            if(res.status === 201){
                alert("User registered successfully");
                navigate("/login");
                console.log("token",localStorage.getItem('token'));
                console.log("user",localStorage.getItem('user'));
            }
        }
        catch(error){
            console.log(error.response.data.message);
            alert(error.response.data.message);
        }
    }




    return (
        <div className="text-center absolute top-30  w-full h-full  ">
            <div className="flex flex-col  justify-center items-center">
                <div className="flex">
                    <h1 className="text-4xl pb-2 uppercase font-bold w-[100%] ">register</h1>
                </div>
                <div className=" w-100  border-2 border-gray-600  bg-white  rounded-3xl  shadow-2xl p-10">
                    <form onSubmit={handleRegistersubmit} className="w-full h-full flex flex-col justify-center items-center">
                        <div className="flex flex-col ">
                            <div className="flex flex-col items-start ">
                                <label htmlFor="name" className="pl-4"> UserName</label>
                                <input onChange={handleChange} className="text-green-500  w-80 border border-gray-800 h-12 rounded-3xl m-2 pl-5" type="text" name="name" placeholder="Enter UserName" />
                            </div>
                            <div className="flex flex-col items-start ">
                                <label htmlFor="email" className="pl-4">Email:</label>
                                <input onChange={handleChange} className="text-green-500 w-80 border border border-gray-800 h-12 rounded-3xl m-2 pl-5" type="email" name="email" placeholder="Enter email" />
                            </div>
                            <div className="flex flex-col items-start">
                                <label htmlFor="password" className="pl-4 ">Password:</label>
                                <div className="relative">
                                    <input
                                        onChange={handleChange}
                                        className="text-green-500 w-80 border border-gray-800 h-12 rounded-3xl m-2 pl-5 pr-12"
                                        type={showPassword ? "text" : "password"}
                                        name="password"
                                        placeholder="Enter Password"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-green-500 text-xl cursor-pointer"
                                    >
                                        {showPassword ? (
                                            <i className="ri-eye-off-line"></i>
                                        ) : (
                                            <i className="ri-eye-line"></i>
                                        )}
                                    </button>
                                </div>
                            </div>
                            <button className="bg-green-400 hover:bg-green-500 hover:scale-105 cursor-pointer text-white p-2 w-85 mt-5 rounded-xl h-10" type="submit">Register</button>
                        </div>
                    </form>
                </div>
            </div>

        </div>
    );
}
export default Register;   