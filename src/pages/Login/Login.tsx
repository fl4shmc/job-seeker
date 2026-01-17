const Login = () => {
  return (
    <section className="w-full h-screen flex flex-col items-center justify-center bg-gray-100">
      <div className="bg-white w-[432px] flex flex-col p-8 rounded-2xl shadow-lg gap-10">
        <div className="flex justify-center">
          <h1 className="text-black text-4xl font-bold">Login</h1>
        </div>
        <form className="flex flex-col space-y-4">
          <input type="text" placeholder="Email" className="w-full p-3 border-b-2 border-gray-300 outline-none focus:border-cyan-500 placeholder-gray-400"/>
          <input type="password" placeholder="Password" className="w-full p-3 border-b-2 border-gray-300 outline-none focus:border-cyan-500 placeholder-gray-400" />
          <div className="text-right">
            <p className="text-cyan-600 hover:underline cursor-pointer">Forgot password?</p>
          </div>
          <button className="w-full p-3 text-white text-lg font-medium hover:opacity-90 transition rounded-full bg-linear-to-r from-blue-700 via-cyan-600 to-cyan-200">Login</button>
        </form>
      </div>
    </section>
  );
};

export default Login;
