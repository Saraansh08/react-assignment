import React from "react";
import { Link } from "react-router-dom";

function Badge({ number, className = "" }) {
  return (
    <div
      className={
        "h-8 w-8 rounded-full bg-amber-400 shadow ring-4 ring-amber-100 grid place-items-center text-white text-sm font-bold " +
        className
      }
      aria-label={`step ${number}`}
    >
      {number}
    </div>
  );
}

export default function Welcome() {
  return (
    <main className="min-h-screen w-full grid place-items-center p-4">
      {/* Card */}
      <section className="relative w-full max-w-xs sm:max-w-sm md:max-w-md lg:max-w-md xl:max-w-lg bg-gray-50 border border-gray-200 rounded-xl shadow-sm overflow-hidden">
        {/* Floating numbered badges */}
        <div className="absolute left-12 top-24 flex flex-col gap-8">
          <Badge number={1} />
          <Badge number={2} className="ml-6" />
        </div>

        {/* Content: push CTAs to bottom */}
        <div className="flex min-h-[600px] sm:min-h-[680px] flex-col justify-end p-5 sm:p-7 lg:p-6">
          <div className="mb-4">
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Welcome to PopX
            </h1>
            <p className="mt-2 text-sm text-gray-500 leading-6">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit,
            </p>
          </div>

          {/* Buttons */}
          <div className="space-y-3">
            <Link
              to="/create-account"
              className="block text-center w-full rounded-lg bg-violet-600 hover:bg-violet-700 text-white font-semibold py-3 transition-colors"
            >
              Create Account
            </Link>

            <Link
              to="/login"
              className="block text-center w-full rounded-lg bg-violet-100 hover:bg-violet-200 text-violet-700 font-semibold py-3 transition-colors border border-violet-200"
            >
              Already Registered? Login
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
