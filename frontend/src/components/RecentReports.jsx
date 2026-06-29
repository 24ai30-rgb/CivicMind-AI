import {
  FaRoad,
  FaLightbulb,
  FaTrash,
  FaClock,
  FaCheckCircle,
  FaExclamationTriangle,
} from "react-icons/fa";

export default function RecentReports() {
  const reports = [
    {
      title: "Road Damage",
      location: "Andheri East",
      status: "Pending",
      time: "2 hours ago",
      icon: <FaRoad />,
      color: "bg-yellow-500",
      statusIcon: <FaClock />,
    },
    {
      title: "Street Light Not Working",
      location: "Bandra West",
      status: "Resolved",
      time: "Yesterday",
      icon: <FaLightbulb />,
      color: "bg-green-500",
      statusIcon: <FaCheckCircle />,
    },
    {
      title: "Garbage Overflow",
      location: "Kurla",
      status: "Urgent",
      time: "30 min ago",
      icon: <FaTrash />,
      color: "bg-red-500",
      statusIcon: <FaExclamationTriangle />,
    },
  ];

  return (
    <div className="bg-[#1E293B] rounded-2xl shadow-xl p-6">

      <h2 className="text-3xl font-bold mb-6">
        📋 Recent Reports
      </h2>

      <div className="space-y-4">

        {reports.map((report, index) => (

          <div
            key={index}
            className="bg-[#334155] rounded-xl p-4 hover:bg-[#3b4b63] transition duration-300 cursor-pointer"
          >

            <div className="flex justify-between items-start">

              <div className="flex gap-4">

                <div className="text-3xl">
                  {report.icon}
                </div>

                <div>

                  <h3 className="font-semibold text-lg">
                    {report.title}
                  </h3>

                  <p className="text-gray-400 text-sm">
                    📍 {report.location}
                  </p>

                  <p className="text-gray-500 text-xs mt-1">
                    🕒 {report.time}
                  </p>

                </div>

              </div>

              <div
                className={`${report.color} px-3 py-2 rounded-full flex items-center gap-2 text-sm font-semibold`}
              >
                {report.statusIcon}
                {report.status}
              </div>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}