"use client"
import { supabase } from "@/lib/supabase";
import { useState } from "react";

export default function Home() {
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    full_name: "",
    age: "",
    gender: "",
    parish: "",
    phone: "",
  });
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    setLoading(true);

    const { error } = await supabase
      .from("participants")
      .insert([
        {
          full_name: form.full_name,
          age: Number(form.age),
          gender: form.gender,
          parish: form.parish,
          phone: form.phone,
        },
      ]);

    setLoading(false);

    if (error) {
      alert(error.message);
      return;
    }

    alert("Registration Successful!");

    setForm({
      full_name: "",
      age: "",
      gender: "",
      parish: "",
      phone: "",
    });
  };
 return (
  <main className="relative min-h-screen overflow-hidden bg-zinc-950">
    {/* Background Glow */}
    <div className="absolute -left-40 -top-40 h-96 w-96 rounded-full bg-orange-500/20 blur-[150px]" />
    <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-red-600/20 blur-[150px]" />

    <div className="relative mx-auto flex min-h-screen max-w-7xl flex-col lg:flex-row">
      {/* LEFT SIDE */}
      <div className="flex w-full flex-col justify-center px-8 py-16 text-white lg:w-1/2 lg:px-16">
        <span className="mb-6 w-fit rounded-full border border-orange-500/40 bg-orange-500/10 px-4 py-2 text-sm font-medium text-orange-300">
          🔥 Teens Ablaze 2026
        </span>

        <h1 className="text-5xl font-black leading-tight md:text-7xl">
          Ignite
          <br />
          <span className="bg-gradient-to-r from-orange-400 to-red-500 bg-clip-text text-transparent">
            For Impact
          </span>
        </h1>

        <p className="mt-8 max-w-lg text-lg leading-8 text-zinc-300">
          Join believers passionate about purpose, leadership, and making
          lasting impact in their generation.
        </p>

        <div className="mt-12 grid gap-5">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl">
            <p className="text-sm text-zinc-400">📅 Date</p>
            <h3 className="mt-1 text-xl font-semibold">
              22,  August 2026
            </h3>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl">
            <p className="text-sm text-zinc-400">🕒 Time</p>
            <h3 className="mt-1 text-xl font-semibold">
              9:AM
            </h3>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl">
            <p className="text-sm text-zinc-400">📍 Venue</p>
            <h3 className="mt-1 text-xl font-semibold">
              RCCG The Shepherds Place 
            </h3>
            <p className="text-sm text-zinc-400">2, Titilayo Street, off Niyi Ogunbameru Street, Balogun Lagos 100263, Lagos</p>
          </div>
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="flex w-full items-center justify-center px-6 py-12 lg:w-1/2">
        <div className="w-full max-w-xl rounded-[30px] bg-white p-8 shadow-2xl md:p-10">
          <h2 className="text-4xl font-bold text-zinc-900">
            Register Now
          </h2>

          <p className="mt-2 text-zinc-500">
            Kindly complete the form below to reserve your seat.
          </p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            <div>
              <label className="mb-2 block text-sm font-semibold text-zinc-700">
                Full Name
              </label>

              <input
                type="text"
                name="full_name"
                value={form.full_name}
                onChange={handleChange}
                required
                placeholder="John Doe"
                className="w-full rounded-xl border-2 border-zinc-200 bg-zinc-50 px-5 py-4 outline-none transition focus:border-orange-500 focus:bg-white"
              />
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-semibold text-zinc-700">
                  Age
                </label>

                <input
                  type="number"
                  name="age"
                  value={form.age}
                  onChange={handleChange}
                  required
                  placeholder="18"
                  className="w-full rounded-xl border-2 border-zinc-200 bg-zinc-50 px-5 py-4 outline-none transition focus:border-orange-500 focus:bg-white"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-zinc-700">
                  Gender
                </label>

                <select
                  name="gender"
                  value={form.gender}
                  onChange={handleChange}
                  required
                  className="w-full rounded-xl border-2 border-zinc-200 bg-zinc-50 px-5 py-4 outline-none transition focus:border-orange-500 focus:bg-white"
                >
                  <option value="">Select Gender</option>
                  <option>Male</option>
                  <option>Female</option>
                </select>
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-zinc-700">
                Parish
              </label>

              <input
                type="text"
                name="parish"
                value={form.parish}
                onChange={handleChange}
                required
                placeholder="RCCG City of David"
                className="w-full rounded-xl border-2 border-zinc-200 bg-zinc-50 px-5 py-4 outline-none transition focus:border-orange-500 focus:bg-white"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-zinc-700">
                Phone Number
              </label>

              <input
                type="tel"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                required
                placeholder="08012345678"
                className="w-full rounded-xl border-2 border-zinc-200 bg-zinc-50 px-5 py-4 outline-none transition focus:border-orange-500 focus:bg-white"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="mt-3 w-full rounded-xl bg-gradient-to-r from-orange-500 to-red-600 py-4 text-lg font-bold text-white shadow-lg transition duration-300 hover:scale-[1.02] hover:shadow-orange-500/30 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Registering..." : "Register Now"}
            </button>
          </form>
        </div>
      </div>
    </div>
  </main>
);
}