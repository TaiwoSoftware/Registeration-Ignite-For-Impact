import { supabase } from "@/lib/supabase";

export default async function AdminPage() {
  const { data } = await supabase
    .from("participants")
    .select("*")
    .order("created_at", { ascending: false });

  return (
    <div className="min-h-screen bg-gray-100 p-4 md:p-8">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 md:text-4xl">
              Ignite For Impact
            </h1>
            <p className="mt-1 text-gray-500">
              Participants Dashboard
            </p>
          </div>

          <div className="rounded-2xl bg-gradient-to-r from-orange-500 to-red-600 px-6 py-4 text-white shadow-lg">
            <p className="text-sm opacity-90">
              Total Registrations
            </p>
            <h2 className="text-3xl font-bold">
              {data?.length ?? 0}
            </h2>
          </div>
        </div>

        {/* Desktop Table */}
        <div className="hidden overflow-hidden rounded-2xl bg-white shadow-xl md:block">
          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead className="bg-gradient-to-r from-orange-500 to-red-600 text-white">
                <tr>
                  <th className="px-6 py-4 text-left">#</th>
                  <th className="px-6 py-4 text-left">Name</th>
                  <th className="px-6 py-4 text-left">Age</th>
                  <th className="px-6 py-4 text-left">Gender</th>
                  <th className="px-6 py-4 text-left">Parish</th>
                  <th className="px-6 py-4 text-left">Phone</th>
                  <th className="px-6 py-4 text-left">Registered</th>
                </tr>
              </thead>

              <tbody>
                {data?.map((participant, index) => (
                  <tr
                    key={participant.id}
                    className="border-b transition hover:bg-orange-50"
                  >
                    <td className="px-6 py-4">
                      {index + 1}
                    </td>

                    <td className="px-6 py-4 font-semibold">
                      {participant.full_name}
                    </td>

                    <td className="px-6 py-4">
                      {participant.age}
                    </td>

                    <td className="px-6 py-4">
                      <span
                        className={`rounded-full px-3 py-1 text-sm font-medium ${
                          participant.gender === "Male"
                            ? "bg-blue-100 text-blue-700"
                            : "bg-pink-100 text-pink-700"
                        }`}
                      >
                        {participant.gender}
                      </span>
                    </td>

                    <td className="px-6 py-4">
                      {participant.parish}
                    </td>

                    <td className="px-6 py-4">
                      {participant.phone}
                    </td>

                    <td className="px-6 py-4 text-sm text-gray-500">
                      {new Date(
                        participant.created_at
                      ).toLocaleString("en-NG", {
                        dateStyle: "medium",
                        timeStyle: "short",
                      })}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Mobile Cards */}
        <div className="space-y-4 md:hidden">
          {data?.map((participant, index) => (
            <div
              key={participant.id}
              className="rounded-2xl bg-white p-5 shadow-lg"
            >
              <div className="mb-4 flex items-center justify-between">
                <h3 className="text-lg font-bold">
                  {participant.full_name}
                </h3>

                <span className="rounded-full bg-orange-100 px-3 py-1 text-sm font-semibold text-orange-600">
                  #{index + 1}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-gray-500">Age</p>
                  <p className="font-medium">
                    {participant.age}
                  </p>
                </div>

                <div>
                  <p className="text-gray-500">Gender</p>

                  <span
                    className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${
                      participant.gender === "Male"
                        ? "bg-blue-100 text-blue-700"
                        : "bg-pink-100 text-pink-700"
                    }`}
                  >
                    {participant.gender}
                  </span>
                </div>

                <div className="col-span-2">
                  <p className="text-gray-500">Parish</p>
                  <p className="font-medium">
                    {participant.parish}
                  </p>
                </div>

                <div className="col-span-2">
                  <p className="text-gray-500">Phone</p>
                  <p className="font-medium">
                    {participant.phone}
                  </p>
                </div>

                <div className="col-span-2 border-t pt-3">
                  <p className="text-gray-500">
                    Registered
                  </p>
                  <p className="font-medium">
                    {new Date(
                      participant.created_at
                    ).toLocaleString("en-NG", {
                      dateStyle: "medium",
                      timeStyle: "short",
                    })}
                  </p>
                </div>
              </div>
            </div>
          ))}

          {data?.length === 0 && (
            <div className="rounded-2xl bg-white p-8 text-center text-gray-500 shadow-lg">
              No participants have registered yet.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}