import React from "react";
import Link from "next/link";
import { User, AtSign, Key, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function SignUpPage() {
  return (
    <div className="min-h-screen w-full flex bg-[#020817] overflow-hidden relative">
      {/* Wave Background - Full Width and Height */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <img
          src="/stacked-waves-haikei.svg"
          alt="Wave Background"
          className="w-full h-full object-cover"
        />
      </div>

      {/* --- LEFT SIDE (White Form) --- */}
      <div className="w-full lg:w-1/2 bg-white lg:rounded-r-[60px] flex flex-col justify-center items-center px-8 lg:px-24 py-12 relative z-10">
        <div className="w-full max-w-md flex flex-col gap-6">
          {/* Header */}
          <div className="text-center mb-4">
            <h1 className="text-4xl font-bold text-black mb-8">
              Create an account
            </h1>
            <Link
              href="/"
              className="flex items-center gap-2 text-black text-sm font-medium hover:underline w-fit"
            >
              <ArrowLeft className="w-4 h-4" strokeWidth={3} />
              Go back
            </Link>
          </div>

          {/* Form Fields */}
          <div className="flex flex-col gap-4 font-normal">
            {/* Username */}
            <div className="relative">
              <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">
                <User className="w-5 h-5" />
              </div>
              <input
                type="text"
                placeholder="Username"
                className="w-full h-12 pl-12 pr-4 border border-gray-300 rounded-md text-gray-700 placeholder:text-gray-400 focus:outline-none focus:border-[#A82FFC]"
              />
            </div>

            {/* Email */}
            <div className="relative">
              <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">
                <AtSign className="w-5 h-5" />
              </div>
              <input
                type="email"
                placeholder="123456@gmail.com"
                className="w-full h-12 pl-12 pr-4 border border-gray-300 rounded-md text-gray-700 placeholder:text-gray-400 focus:outline-none focus:border-[#A82FFC]"
              />
            </div>

            {/* Password */}
            <div className="relative">
              <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">
                <Key className="w-5 h-5" />
              </div>
              <input
                type="password"
                placeholder="Password"
                className="w-full h-12 pl-12 pr-4 border border-gray-300 rounded-md text-gray-700 placeholder:text-gray-400 focus:outline-none focus:border-[#A82FFC]"
              />
            </div>
          </div>

          {/* Sign Up Button */}
          <Button
            asChild
            size="lg"
            variant="fill"
            className="w-full min-w-52 h-14 rounded-md sm:w-auto"
          >
            <Link href="/" className="text-white">
              Sign up
            </Link>
          </Button>

          {/* Divider */}
          <div className="relative flex items-center justify-center my-4">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-gray-300"></span>
            </div>
            <span className="relative bg-white px-4 text-sm text-gray-500 font-light">
              Or
            </span>
          </div>

          {/* Social Icons */}
          <div className="flex justify-center gap-6">
            {/* Google */}
            <button className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-50">
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_%22G%22_logo.svg"
                alt="Google"
                className="w-5 h-5"
              />
            </button>
            {/* Facebook */}
            <button className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-50">
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/0/05/Facebook_Logo_%282019%29.png"
                alt="Facebook"
                className="w-5 h-5"
              />
            </button>
            {/* Apple */}
            <button className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-50">
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg"
                alt="Apple"
                className="w-5 h-5"
              />
            </button>
          </div>

          {/* Footer Text */}
          <p className="text-center text-xs text-black mt-8 font-light">
            By signing up you agree to our{" "}
            <span className="font-bold">Terms of Services</span> and{" "}
            <span className="font-bold">Privacy policy.</span>
          </p>
        </div>

        {/* Tix Logo Bottom Left */}
        <div className="absolute bottom-8 left-8 z-30">
          <img src="/TixLogo.png" alt="tixlogo" />
        </div>
      </div>

      {/* --- RIGHT SIDE (Dark) --- */}
      <div className="hidden lg:flex w-1/2 flex-col justify-center items-center relative z-30">
        {/* Content */}
        <div className="flex flex-col items-center gap-6 mb-40">
          <h1 className="text-white text-4xl font-bold">
            Already have an account?
          </h1>
          <Button
            asChild
            size="lg"
            variant="fill"
            className="w-full min-w-52 h-14 rounded-md sm:w-auto"
          >
            <Link href="/login" className="text-white">
              Log in
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
